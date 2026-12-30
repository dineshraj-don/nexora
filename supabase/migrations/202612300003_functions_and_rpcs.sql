-- ============================================================================
-- NEXORA E-Commerce Database Functions & Transactional RPCs
-- Migration 0003: Auth Trigger, Rating Sync, Coupon Validation, Checkout,
--                 Simulated Payment & Guest Cart Merge
-- ============================================================================

-- 1. Automatically create profile, default 'customer' role, and cart on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'customer')
  ON CONFLICT (user_id, role) DO NOTHING;

  INSERT INTO public.carts (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO public.notifications (user_id, title, message, type)
  VALUES (
    NEW.id,
    'Welcome to NEXORA!',
    'Your account is ready. Explore 12 categories and enjoy code NEXORA10 on your first demo order.',
    'system'
  );

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Keep product rating & review_count synchronized from approved reviews
CREATE OR REPLACE FUNCTION public.refresh_product_rating()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_product UUID := COALESCE(NEW.product_id, OLD.product_id);
BEGIN
  UPDATE public.products
  SET
    rating = COALESCE((
      SELECT ROUND(AVG(rating)::numeric, 1)
      FROM public.reviews
      WHERE product_id = target_product AND status = 'approved'
    ), 0),
    review_count = (
      SELECT COUNT(*)::int
      FROM public.reviews
      WHERE product_id = target_product AND status = 'approved'
    )
  WHERE id = target_product;

  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_reviews_refresh_rating ON public.reviews;
CREATE TRIGGER trg_reviews_refresh_rating
  AFTER INSERT OR UPDATE OR DELETE ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION public.refresh_product_rating();

-- 3. Validate coupon server-side (returns discount amount in integer paise)
CREATE OR REPLACE FUNCTION public.validate_coupon(
  p_code TEXT,
  p_subtotal_paise BIGINT
)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_coupon public.coupons%ROWTYPE;
  v_discount BIGINT := 0;
BEGIN
  SELECT * INTO v_coupon
  FROM public.coupons
  WHERE UPPER(code) = UPPER(TRIM(p_code))
    AND is_active = TRUE
    AND (starts_at IS NULL OR starts_at <= NOW())
    AND (expires_at IS NULL OR expires_at >= NOW());

  IF NOT FOUND THEN
    RETURN jsonb_build_object('valid', FALSE, 'message', 'Coupon not found or expired.');
  END IF;

  IF v_coupon.usage_limit IS NOT NULL AND v_coupon.used_count >= v_coupon.usage_limit THEN
    RETURN jsonb_build_object('valid', FALSE, 'message', 'Coupon usage limit reached.');
  END IF;

  IF p_subtotal_paise < v_coupon.min_order_paise THEN
    RETURN jsonb_build_object(
      'valid', FALSE,
      'message', format('Minimum order value is ₹%s.', ROUND(v_coupon.min_order_paise / 100.0, 2))
    );
  END IF;

  IF v_coupon.discount_type = 'percent' THEN
    v_discount := FLOOR((p_subtotal_paise * v_coupon.discount_value) / 100.0);
  ELSE
    v_discount := v_coupon.discount_value;
  END IF;

  IF v_coupon.max_discount_paise IS NOT NULL AND v_discount > v_coupon.max_discount_paise THEN
    v_discount := v_coupon.max_discount_paise;
  END IF;

  IF v_discount > p_subtotal_paise THEN
    v_discount := p_subtotal_paise;
  END IF;

  RETURN jsonb_build_object(
    'valid', TRUE,
    'code', v_coupon.code,
    'discount_type', v_coupon.discount_type,
    'discount_value', v_coupon.discount_value,
    'discount_paise', v_discount,
    'message', format('%s applied successfully!', v_coupon.code)
  );
END;
$$;

-- 4. Atomic Transactional Checkout RPC (NEVER trusts frontend prices or totals)
CREATE OR REPLACE FUNCTION public.create_order_from_cart(
  p_address_id UUID,
  p_coupon_code TEXT DEFAULT NULL,
  p_idempotency_key TEXT DEFAULT NULL,
  p_notes TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_cart_id UUID;
  v_address public.addresses%ROWTYPE;
  v_existing_order public.orders%ROWTYPE;
  v_item RECORD;
  v_inv public.inventory%ROWTYPE;
  v_unit_price BIGINT;
  v_subtotal BIGINT := 0;
  v_discount BIGINT := 0;
  v_shipping BIGINT := 0;
  v_tax BIGINT := 0;
  v_total BIGINT := 0;
  v_coupon_res JSONB;
  v_applied_code TEXT := NULL;
  v_order_id UUID;
  v_order_number TEXT;
  v_payment_id UUID;
  v_primary_img TEXT;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  -- Prevent duplicate orders via idempotency key
  IF p_idempotency_key IS NOT NULL AND TRIM(p_idempotency_key) <> '' THEN
    SELECT * INTO v_existing_order
    FROM public.orders
    WHERE idempotency_key = p_idempotency_key AND user_id = v_user_id;

    IF FOUND THEN
      RETURN jsonb_build_object(
        'order_id', v_existing_order.id,
        'order_number', v_existing_order.order_number,
        'total_paise', v_existing_order.total_paise,
        'duplicate', TRUE
      );
    END IF;
  END IF;

  -- Verify shipping address belongs to user
  SELECT * INTO v_address
  FROM public.addresses
  WHERE id = p_address_id AND user_id = v_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Selected shipping address not found';
  END IF;

  SELECT id INTO v_cart_id FROM public.carts WHERE user_id = v_user_id;
  IF v_cart_id IS NULL THEN
    RAISE EXCEPTION 'Cart is empty';
  END IF;

  -- Ensure cart has items
  IF NOT EXISTS (SELECT 1 FROM public.cart_items WHERE cart_id = v_cart_id) THEN
    RAISE EXCEPTION 'Cart is empty';
  END IF;

  -- First pass: lock inventory rows and compute authoritative subtotal in paise
  FOR v_item IN
    SELECT ci.*, p.name AS product_name, p.sku AS product_sku, p.price_paise,
           p.status AS product_status, p.is_archived,
           pv.price_override_paise
    FROM public.cart_items ci
    JOIN public.products p ON p.id = ci.product_id
    LEFT JOIN public.product_variants pv ON pv.id = ci.variant_id
    WHERE ci.cart_id = v_cart_id
    ORDER BY ci.product_id
  LOOP
    IF v_item.product_status <> 'active' OR v_item.is_archived THEN
      RAISE EXCEPTION 'Product "%" is no longer available', v_item.product_name;
    END IF;

    -- Lock inventory row for update to prevent race-condition overselling
    SELECT * INTO v_inv
    FROM public.inventory
    WHERE product_id = v_item.product_id
      AND (
        (v_item.variant_id IS NOT NULL AND variant_id = v_item.variant_id)
        OR (v_item.variant_id IS NULL AND variant_id IS NULL)
      )
    FOR UPDATE;

    IF NOT FOUND OR v_inv.quantity_available < v_item.quantity THEN
      RAISE EXCEPTION 'Insufficient stock for "%"', v_item.product_name;
    END IF;

    v_unit_price := COALESCE(v_item.price_override_paise, v_item.price_paise);
    v_subtotal := v_subtotal + (v_unit_price * v_item.quantity);
  END LOOP;

  -- Server-side coupon validation
  IF p_coupon_code IS NOT NULL AND TRIM(p_coupon_code) <> '' THEN
    v_coupon_res := public.validate_coupon(p_coupon_code, v_subtotal);
    IF (v_coupon_res->>'valid')::boolean THEN
      v_discount := (v_coupon_res->>'discount_paise')::bigint;
      v_applied_code := v_coupon_res->>'code';
      UPDATE public.coupons SET used_count = used_count + 1 WHERE code = v_applied_code;
    END IF;
  END IF;

  -- Free shipping over ₹4,999 (499900 paise), otherwise ₹99 (9900 paise)
  IF (v_subtotal - v_discount) >= 499900 THEN
    v_shipping := 0;
  ELSE
    v_shipping := 9900;
  END IF;

  v_total := GREATEST(0, v_subtotal - v_discount + v_shipping + v_tax);
  v_order_number := 'NX-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || UPPER(SUBSTRING(gen_random_uuid()::text, 1, 6));

  -- Create order row
  INSERT INTO public.orders (
    order_number, user_id, address_id, shipping_address_snapshot,
    status, payment_status, coupon_code,
    subtotal_paise, discount_paise, shipping_paise, tax_paise, total_paise,
    currency, idempotency_key, notes
  )
  VALUES (
    v_order_number, v_user_id, v_address.id,
    jsonb_build_object(
      'label', v_address.label,
      'recipient_name', v_address.recipient_name,
      'phone', v_address.phone,
      'line1', v_address.line1,
      'line2', v_address.line2,
      'city', v_address.city,
      'state', v_address.state,
      'postal_code', v_address.postal_code,
      'country', v_address.country
    ),
    'pending', 'pending', v_applied_code,
    v_subtotal, v_discount, v_shipping, v_tax, v_total,
    'INR', NULLIF(TRIM(p_idempotency_key), ''), p_notes
  )
  RETURNING id INTO v_order_id;

  -- Second pass: create immutable order_items snapshots, decrement inventory, record movements
  FOR v_item IN
    SELECT ci.*, p.name AS product_name, p.sku AS product_sku, p.price_paise,
           pv.price_override_paise
    FROM public.cart_items ci
    JOIN public.products p ON p.id = ci.product_id
    LEFT JOIN public.product_variants pv ON pv.id = ci.variant_id
    WHERE ci.cart_id = v_cart_id
  LOOP
    v_unit_price := COALESCE(v_item.price_override_paise, v_item.price_paise);

    SELECT image_url INTO v_primary_img
    FROM public.product_images
    WHERE product_id = v_item.product_id
    ORDER BY is_primary DESC, sort_order ASC
    LIMIT 1;

    INSERT INTO public.order_items (
      order_id, product_id, variant_id,
      product_name_snapshot, product_sku_snapshot, product_image_snapshot,
      selected_color, selected_size,
      unit_price_paise, quantity, line_total_paise
    )
    VALUES (
      v_order_id, v_item.product_id, v_item.variant_id,
      v_item.product_name, v_item.product_sku, v_primary_img,
      v_item.selected_color, v_item.selected_size,
      v_unit_price, v_item.quantity, v_unit_price * v_item.quantity
    );

    -- Decrement inventory safely
    UPDATE public.inventory
    SET quantity_available = quantity_available - v_item.quantity
    WHERE product_id = v_item.product_id
      AND (
        (v_item.variant_id IS NOT NULL AND variant_id = v_item.variant_id)
        OR (v_item.variant_id IS NULL AND variant_id IS NULL)
      )
    RETURNING * INTO v_inv;

    INSERT INTO public.inventory_movements (
      product_id, variant_id, change_quantity,
      previous_quantity, new_quantity, reason,
      reference_order_id, performed_by, note
    )
    VALUES (
      v_item.product_id, v_item.variant_id, -v_item.quantity,
      v_inv.quantity_available + v_item.quantity, v_inv.quantity_available, 'order_sale',
      v_order_id, v_user_id, 'Order ' || v_order_number
    );
  END LOOP;

  -- Create initial pending payment record (educational simulation)
  INSERT INTO public.payments (order_id, user_id, provider, is_simulation, amount_paise, currency, status)
  VALUES (v_order_id, v_user_id, 'simulated', TRUE, v_total, 'INR', 'pending')
  RETURNING id INTO v_payment_id;

  -- Create shipment placeholder
  INSERT INTO public.shipments (order_id, status, estimated_delivery_at)
  VALUES (v_order_id, 'preparing', NOW() + INTERVAL '5 days');

  -- Clear user's cart
  DELETE FROM public.cart_items WHERE cart_id = v_cart_id;

  -- Notify customer
  INSERT INTO public.notifications (user_id, title, message, type, action_url)
  VALUES (
    v_user_id,
    'Order Created: ' || v_order_number,
    'Complete the simulated payment to confirm your order.',
    'order',
    '/account'
  );

  RETURN jsonb_build_object(
    'order_id', v_order_id,
    'order_number', v_order_number,
    'payment_id', v_payment_id,
    'subtotal_paise', v_subtotal,
    'discount_paise', v_discount,
    'shipping_paise', v_shipping,
    'total_paise', v_total,
    'duplicate', FALSE
  );
END;
$$;

-- 5. Educational Simulated Payment Processor RPC
CREATE OR REPLACE FUNCTION public.process_simulated_payment(
  p_order_id UUID,
  p_outcome TEXT, -- 'success' or 'failure'
  p_failure_reason TEXT DEFAULT 'Simulated card decline (educational test)'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_order public.orders%ROWTYPE;
  v_payment public.payments%ROWTYPE;
  v_event_id TEXT := 'sim_evt_' || gen_random_uuid()::text;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF p_outcome NOT IN ('success', 'failure') THEN
    RAISE EXCEPTION 'Outcome must be success or failure';
  END IF;

  SELECT * INTO v_order FROM public.orders WHERE id = p_order_id AND user_id = v_user_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order not found';
  END IF;

  SELECT * INTO v_payment
  FROM public.payments
  WHERE order_id = p_order_id AND user_id = v_user_id
  ORDER BY created_at DESC
  LIMIT 1
  FOR UPDATE;

  IF p_outcome = 'success' THEN
    UPDATE public.payments
    SET
      status = 'succeeded',
      provider_payment_id = 'sim_pay_' || UPPER(SUBSTRING(gen_random_uuid()::text, 1, 10)),
      metadata = metadata || jsonb_build_object('simulated_at', NOW(), 'note', 'Educational simulated success')
    WHERE id = v_payment.id;

    UPDATE public.orders
    SET status = 'confirmed', payment_status = 'paid'
    WHERE id = v_order.id;

    INSERT INTO public.payment_webhook_events (provider, event_id, event_type, payment_id, payload, processed, processed_at)
    VALUES (
      'simulated', v_event_id, 'payment.succeeded', v_payment.id,
      jsonb_build_object('order_number', v_order.order_number, 'amount_paise', v_order.total_paise, 'simulated', TRUE),
      TRUE, NOW()
    );

    INSERT INTO public.notifications (user_id, title, message, type, action_url)
    VALUES (
      v_user_id,
      'Payment Simulated: Confirmed',
      'Simulated payment succeeded for order ' || v_order.order_number || '. No real money was charged.',
      'payment',
      '/account'
    );

    RETURN jsonb_build_object('status', 'succeeded', 'order_status', 'confirmed', 'order_number', v_order.order_number);
  ELSE
    UPDATE public.payments
    SET
      status = 'failed',
      failure_reason = p_failure_reason,
      metadata = metadata || jsonb_build_object('simulated_at', NOW(), 'note', 'Educational simulated failure')
    WHERE id = v_payment.id;

    UPDATE public.orders
    SET status = 'pending', payment_status = 'failed'
    WHERE id = v_order.id;

    INSERT INTO public.payment_webhook_events (provider, event_id, event_type, payment_id, payload, processed, processed_at)
    VALUES (
      'simulated', v_event_id, 'payment.failed', v_payment.id,
      jsonb_build_object('order_number', v_order.order_number, 'reason', p_failure_reason, 'simulated', TRUE),
      TRUE, NOW()
    );

    INSERT INTO public.notifications (user_id, title, message, type, action_url)
    VALUES (
      v_user_id,
      'Payment Failed (Simulated)',
      'Simulated payment failed for order ' || v_order.order_number || '. You can retry anytime.',
      'payment',
      '/account'
    );

    RETURN jsonb_build_object('status', 'failed', 'order_status', 'pending', 'order_number', v_order.order_number);
  END IF;
END;
$$;

-- 6. Merge guest cart items (from localStorage) into authenticated DB cart
CREATE OR REPLACE FUNCTION public.merge_guest_cart(p_items JSONB)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_cart_id UUID;
  v_item JSONB;
  v_product_id UUID;
  v_qty INTEGER;
  v_color TEXT;
  v_size TEXT;
BEGIN
  IF v_user_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.carts (user_id)
  VALUES (v_user_id)
  ON CONFLICT (user_id) DO NOTHING;

  SELECT id INTO v_cart_id FROM public.carts WHERE user_id = v_user_id;

  FOR v_item IN SELECT * FROM jsonb_array_elements(COALESCE(p_items, '[]'::jsonb))
  LOOP
    -- Resolve product by UUID id or slug
    SELECT id INTO v_product_id
    FROM public.products
    WHERE (id::text = v_item->>'product_id' OR slug = v_item->>'product_slug')
      AND status = 'active' AND is_archived = FALSE
    LIMIT 1;

    IF v_product_id IS NULL THEN
      CONTINUE;
    END IF;

    v_qty := LEAST(20, GREATEST(1, COALESCE((v_item->>'quantity')::int, 1)));
    v_color := NULLIF(TRIM(v_item->>'selected_color'), '');
    v_size := NULLIF(TRIM(v_item->>'selected_size'), '');

    INSERT INTO public.cart_items (cart_id, product_id, selected_color, selected_size, quantity)
    VALUES (v_cart_id, v_product_id, v_color, v_size, v_qty)
    ON CONFLICT (cart_id, product_id, COALESCE(selected_color, ''), COALESCE(selected_size, ''))
    DO UPDATE SET quantity = LEAST(20, public.cart_items.quantity + EXCLUDED.quantity);
  END LOOP;
END;
$$;

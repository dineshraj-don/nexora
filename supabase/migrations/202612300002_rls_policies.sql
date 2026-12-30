-- ============================================================================
-- NEXORA E-Commerce Security & Row Level Security (RLS)
-- Migration 0002: Enable RLS on ALL 23 tables + Admin & Customer Policies
-- ============================================================================

-- Server-side admin check (SECURITY DEFINER prevents recursive RLS lookup)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role = 'admin'
  );
$$;

-- Helper: Check if the caller owns the parent cart
CREATE OR REPLACE FUNCTION public.owns_cart(p_cart_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.carts
    WHERE id = p_cart_id
      AND user_id = auth.uid()
  );
$$;

-- Helper: Check if the caller owns the parent order
CREATE OR REPLACE FUNCTION public.owns_order(p_order_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.orders
    WHERE id = p_order_id
      AND user_id = auth.uid()
  );
$$;

-- Enable RLS on EVERY single exposed table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recently_viewed ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.returns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_webhook_events ENABLE ROW LEVEL SECURITY;

-- 1. PROFILES
CREATE POLICY "profiles_select_own_or_admin" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. USER_ROLES (STRICT: users can NEVER insert/update/delete roles)
CREATE POLICY "user_roles_select_own_or_admin" ON public.user_roles
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "user_roles_admin_manage" ON public.user_roles
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 3. ADDRESSES
CREATE POLICY "addresses_own_all" ON public.addresses
  FOR ALL USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- 4. CATEGORIES (public read active, admin full write)
CREATE POLICY "categories_public_read" ON public.categories
  FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "categories_admin_write" ON public.categories
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 5. BRANDS
CREATE POLICY "brands_public_read" ON public.brands
  FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "brands_admin_write" ON public.brands
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 6. PRODUCTS
CREATE POLICY "products_public_read" ON public.products
  FOR SELECT USING ((status = 'active' AND is_archived = FALSE) OR public.is_admin());
CREATE POLICY "products_admin_write" ON public.products
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 7. PRODUCT IMAGES
CREATE POLICY "product_images_public_read" ON public.product_images
  FOR SELECT USING (TRUE);
CREATE POLICY "product_images_admin_write" ON public.product_images
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 8. PRODUCT VARIANTS
CREATE POLICY "product_variants_public_read" ON public.product_variants
  FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "product_variants_admin_write" ON public.product_variants
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 9. INVENTORY (public read stock availability, admin write only — checkout uses SECURITY DEFINER RPC)
CREATE POLICY "inventory_public_read" ON public.inventory
  FOR SELECT USING (TRUE);
CREATE POLICY "inventory_admin_write" ON public.inventory
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 10. CARTS
CREATE POLICY "carts_own_all" ON public.carts
  FOR ALL USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- 11. CART ITEMS
CREATE POLICY "cart_items_own_all" ON public.cart_items
  FOR ALL USING (public.owns_cart(cart_id) OR public.is_admin())
  WITH CHECK (public.owns_cart(cart_id) OR public.is_admin());

-- 12. WISHLISTS
CREATE POLICY "wishlists_own_all" ON public.wishlists
  FOR ALL USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- 13. RECENTLY VIEWED
CREATE POLICY "recently_viewed_own_all" ON public.recently_viewed
  FOR ALL USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- 14. ORDERS (read own; created via RPC; admin manages statuses)
CREATE POLICY "orders_select_own_or_admin" ON public.orders
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "orders_admin_update" ON public.orders
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 15. ORDER ITEMS (read own; immutable snapshot)
CREATE POLICY "order_items_select_own_or_admin" ON public.order_items
  FOR SELECT USING (public.owns_order(order_id) OR public.is_admin());

-- 16. PAYMENTS (read own; mutations via RPC/Edge Function; admin full read)
CREATE POLICY "payments_select_own_or_admin" ON public.payments
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

-- 17. REVIEWS (public read approved; user creates/updates/deletes own; admin moderates all)
CREATE POLICY "reviews_public_read_approved" ON public.reviews
  FOR SELECT USING (status = 'approved' OR auth.uid() = user_id OR public.is_admin());
CREATE POLICY "reviews_insert_own" ON public.reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "reviews_update_own_or_admin" ON public.reviews
  FOR UPDATE USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "reviews_delete_own_or_admin" ON public.reviews
  FOR DELETE USING (auth.uid() = user_id OR public.is_admin());

-- 18. COUPONS (public read active codes via validation RPC or admin full management)
CREATE POLICY "coupons_read_active_or_admin" ON public.coupons
  FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "coupons_admin_write" ON public.coupons
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 19. SHIPMENTS
CREATE POLICY "shipments_select_own_or_admin" ON public.shipments
  FOR SELECT USING (public.owns_order(order_id) OR public.is_admin());
CREATE POLICY "shipments_admin_write" ON public.shipments
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 20. RETURNS
CREATE POLICY "returns_select_own_or_admin" ON public.returns
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "returns_insert_own" ON public.returns
  FOR INSERT WITH CHECK (auth.uid() = user_id AND public.owns_order(order_id));
CREATE POLICY "returns_admin_update" ON public.returns
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 21. NOTIFICATIONS
CREATE POLICY "notifications_select_own" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "notifications_update_own" ON public.notifications
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "notifications_admin_insert" ON public.notifications
  FOR INSERT WITH CHECK (public.is_admin());

-- 22. INVENTORY MOVEMENTS (admin audit log only)
CREATE POLICY "inventory_movements_admin_read" ON public.inventory_movements
  FOR SELECT USING (public.is_admin());
CREATE POLICY "inventory_movements_admin_insert" ON public.inventory_movements
  FOR INSERT WITH CHECK (public.is_admin());

-- 23. PAYMENT WEBHOOK EVENTS (admin audit only; written by Edge Functions / RPC)
CREATE POLICY "webhook_events_admin_read" ON public.payment_webhook_events
  FOR SELECT USING (public.is_admin());

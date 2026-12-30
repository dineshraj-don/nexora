# NEXORA Database Architecture

All tables live in the `public` schema, use **UUID primary keys** (`gen_random_uuid()`), include **`created_at` and `updated_at`** triggers, and store all monetary values in **integer paise** (`BIGINT`, `1 INR = 100 paise`).

## Tables (23)

| # | Table | Purpose | RLS Policy Summary |
|---|-------|---------|--------------------|
| 1 | `profiles` | User profile metadata (`auth.users` 1:1) | Select/update own; admin selects all |
| 2 | `user_roles` | Role assignment (`customer` / `admin`) | Select own/admin; write admin only |
| 3 | `addresses` | Customer shipping addresses | Full CRUD own; admin reads all |
| 4 | `categories` | Product categories (12 seeded) | Public read active; admin write |
| 5 | `brands` | Product brands (32 seeded) | Public read active; admin write |
| 6 | `products` | Core catalog (prices in paise, specs JSONB) | Public read active/non-archived; admin write |
| 7 | `product_images` | Product gallery & primary image metadata | Public read; admin write |
| 8 | `product_variants` | Color/size variations + optional price override | Public read active; admin write |
| 9 | `inventory` | Authoritative stock counts per product/variant | Public read; admin write; checkout RPC locks `FOR UPDATE` |
| 10 | `carts` | Persistent user shopping cart | Full CRUD own |
| 11 | `cart_items` | Line items inside cart (qty 1..20) | Full CRUD own cart |
| 12 | `wishlists` | Saved wishlist items + collection label | Full CRUD own |
| 13 | `recently_viewed` | Recently viewed product history | Full CRUD own |
| 14 | `orders` | Order header, totals in paise, idempotency key | Select own/admin; created via RPC; admin update |
| 15 | `order_items` | Immutable historical product & price snapshot | Select own/admin |
| 16 | `payments` | Simulated or Razorpay test payment records | Select own/admin; written via RPC/Edge Function |
| 17 | `reviews` | Product reviews & ratings (auto-sync trigger) | Public read approved; CRUD own; admin moderate |
| 18 | `coupons` | Percent/fixed discount rules & limits | Public read active; admin write |
| 19 | `shipments` | Simulated shipping & tracking status | Select own/admin; admin write |
| 20 | `returns` | Customer return requests & refund status | Select own/admin; insert own order; admin update |
| 21 | `notifications` | User in-app notifications | Select/update own; admin insert |
| 22 | `inventory_movements` | Immutable audit trail of every stock change | Admin read/insert; RPC inserts on order sale |
| 23 | `payment_webhook_events` | Idempotent log for simulated / Razorpay webhooks | Admin read; written via RPC / Edge Function |

## Key Database Functions & RPCs

1. `handle_new_user()` — Trigger on `auth.users` insert; creates `profiles`, `user_roles` (`customer`), `carts`, and welcome notification.
2. `is_admin()` — `SECURITY DEFINER` helper checking `public.user_roles` without recursive RLS.
3. `refresh_product_rating()` — Trigger on `reviews`; recalculates `products.rating` and `products.review_count`.
4. `validate_coupon(p_code, p_subtotal_paise)` — Server-side coupon check returning discount in integer paise.
5. `create_order_from_cart(p_address_id, p_coupon_code, p_idempotency_key, p_notes)` — Atomic transactional checkout with `FOR UPDATE` inventory locks, server-side pricing, coupon validation, snapshot creation, stock deduction, movement logging, payment pending row, shipment row, and cart clearing.
6. `process_simulated_payment(p_order_id, p_outcome, p_failure_reason)` — Educational simulated payment handler recording `payments`, `orders`, `payment_webhook_events`, and `notifications`.
7. `merge_guest_cart(p_items)` — Safely merges guest `localStorage` cart into the authenticated user's DB cart.

## Storage Buckets (4)

| Bucket | Public | Size Limit | Allowed MIME Types | Write Policy |
|--------|--------|------------|--------------------|--------------|
| `product-images` | Yes | 5 MB | JPEG, PNG, WebP, AVIF | Admin only |
| `category-images` | Yes | 5 MB | JPEG, PNG, WebP, AVIF | Admin only |
| `brand-images` | Yes | 5 MB | JPEG, PNG, WebP, AVIF | Admin only |
| `profile-pictures` | Yes | 2 MB | JPEG, PNG, WebP | Owner (`<uid>/*`) |

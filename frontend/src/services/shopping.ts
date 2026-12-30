import { requireSupabase } from '../lib/supabase';
import type { CouponRow, ReviewRow } from '../types/database';

export async function fetchDbCartItems(userId: string) {
  const client = requireSupabase();
  const { data: cart } = await client
    .from('carts')
    .select('id')
    .eq('user_id', userId)
    .maybeSingle();

  if (!cart) return [];

  const { data, error } = await client
    .from('cart_items')
    .select('*, products(id, slug, name, price_paise, original_price_paise, product_images(image_url, is_primary))')
    .eq('cart_id', cart.id);

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function mergeGuestCartIntoDb(
  items: { product_id: string; product_slug?: string; quantity: number; selected_color?: string; selected_size?: string }[]
): Promise<void> {
  if (items.length === 0) return;
  const client = requireSupabase();
  const { error } = await client.rpc('merge_guest_cart', { p_items: items });
  if (error) throw new Error(error.message);
}

export async function fetchProductReviews(productId: string): Promise<ReviewRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('reviews')
    .select('*, profiles(full_name, email)')
    .eq('product_id', productId)
    .eq('status', 'approved')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as ReviewRow[];
}

export async function submitProductReview(payload: {
  product_id: string;
  user_id: string;
  rating: number;
  title: string;
  comment: string;
}): Promise<ReviewRow> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('reviews')
    .upsert(payload, { onConflict: 'product_id,user_id' })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data as ReviewRow;
}

export async function fetchAllReviewsAdmin(): Promise<ReviewRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('reviews')
    .select('*, profiles(full_name, email), products(name)')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as ReviewRow[];
}

export async function moderateReview(
  reviewId: string,
  status: 'approved' | 'rejected' | 'pending'
): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('reviews').update({ status }).eq('id', reviewId);
  if (error) throw new Error(error.message);
}

export async function validateCouponServer(
  code: string,
  subtotalPaise: number
): Promise<{
  valid: boolean;
  code?: string;
  discount_paise?: number;
  message: string;
}> {
  const client = requireSupabase();
  const { data, error } = await client.rpc('validate_coupon', {
    p_code: code,
    p_subtotal_paise: Math.max(0, Math.round(subtotalPaise)),
  });
  if (error) throw new Error(error.message);
  return data;
}

export async function fetchCouponsAdmin(): Promise<CouponRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('coupons')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as CouponRow[];
}

export async function createCoupon(payload: {
  code: string;
  description: string;
  discount_type: 'percent' | 'fixed';
  discount_value: number;
  min_order_paise: number;
  max_discount_paise?: number | null;
}): Promise<CouponRow> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('coupons')
    .insert({ ...payload, code: payload.code.trim().toUpperCase(), is_active: true })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data as CouponRow;
}

export async function toggleCouponActive(id: string, is_active: boolean): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('coupons').update({ is_active }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function recordDbRecentlyViewed(userId: string, productId: string): Promise<void> {
  const client = requireSupabase();
  await client.from('recently_viewed').upsert(
    { user_id: userId, product_id: productId, viewed_at: new Date().toISOString() },
    { onConflict: 'user_id,product_id' }
  );
}

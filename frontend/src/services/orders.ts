import { requireSupabase } from '../lib/supabase';
import type { NotificationRow, OrderRow, ReturnRow } from '../types/database';

export interface CreateOrderResult {
  order_id: string;
  order_number: string;
  payment_id: string;
  subtotal_paise: number;
  discount_paise: number;
  shipping_paise: number;
  total_paise: number;
  duplicate: boolean;
}

export async function createOrderFromCart(params: {
  addressId: string;
  couponCode?: string | null;
  idempotencyKey?: string;
  notes?: string;
}): Promise<CreateOrderResult> {
  const client = requireSupabase();
  const { data, error } = await client.rpc('create_order_from_cart', {
    p_address_id: params.addressId,
    p_coupon_code: params.couponCode || null,
    p_idempotency_key: params.idempotencyKey || crypto.randomUUID(),
    p_notes: params.notes || null,
  });
  if (error) throw new Error(error.message);
  return data as CreateOrderResult;
}

export async function processSimulatedPayment(params: {
  orderId: string;
  outcome: 'success' | 'failure';
  failureReason?: string;
}): Promise<{ status: string; order_status: string; order_number: string }> {
  const client = requireSupabase();
  const { data, error } = await client.rpc('process_simulated_payment', {
    p_order_id: params.orderId,
    p_outcome: params.outcome,
    p_failure_reason: params.failureReason ?? 'Simulated card decline (educational test)',
  });
  if (error) throw new Error(error.message);
  return data;
}

export async function fetchMyOrders(userId: string): Promise<OrderRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('orders')
    .select('*, order_items(*), payments(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as OrderRow[];
}

export async function fetchAllOrdersAdmin(): Promise<OrderRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('orders')
    .select('*, order_items(*), payments(*), profiles(full_name, email)')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as OrderRow[];
}

export async function updateOrderStatusAdmin(
  orderId: string,
  status: OrderRow['status']
): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('orders').update({ status }).eq('id', orderId);
  if (error) throw new Error(error.message);
}

export async function fetchMyNotifications(userId: string): Promise<NotificationRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20);
  if (error) throw new Error(error.message);
  return (data ?? []) as NotificationRow[];
}

export async function markNotificationRead(id: string): Promise<void> {
  const client = requireSupabase();
  await client.from('notifications').update({ is_read: true }).eq('id', id);
}

export async function createReturnRequest(payload: {
  order_id: string;
  user_id: string;
  reason: string;
  details?: string;
}): Promise<ReturnRow> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('returns')
    .insert({ ...payload, status: 'requested' })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data as ReturnRow;
}

export async function fetchAllReturnsAdmin(): Promise<ReturnRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('returns')
    .select('*, orders(order_number), profiles(full_name, email)')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as ReturnRow[];
}

export async function updateReturnStatusAdmin(
  id: string,
  status: ReturnRow['status'],
  adminNote?: string
): Promise<void> {
  const client = requireSupabase();
  const { error } = await client
    .from('returns')
    .update({ status, admin_note: adminNote ?? null })
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function fetchDashboardStats() {
  const client = requireSupabase();
  const [productsRes, ordersRes, customersRes, reviewsRes, lowStockRes] = await Promise.all([
    client.from('products').select('id', { count: 'exact', head: true }).eq('is_archived', false),
    client.from('orders').select('total_paise, payment_status'),
    client.from('profiles').select('id', { count: 'exact', head: true }),
    client.from('reviews').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    client.from('inventory').select('id', { count: 'exact', head: true }).lte('quantity_available', 5),
  ]);

  const paidOrders = (ordersRes.data ?? []).filter((o) => o.payment_status === 'paid');
  const revenuePaise = paidOrders.reduce((sum, o) => sum + Number(o.total_paise ?? 0), 0);

  return {
    totalProducts: productsRes.count ?? 0,
    totalOrders: ordersRes.data?.length ?? 0,
    revenuePaise,
    totalCustomers: customersRes.count ?? 0,
    pendingReviews: reviewsRes.count ?? 0,
    lowStockItems: lowStockRes.count ?? 0,
  };
}

export async function fetchAllCustomersAdmin() {
  const client = requireSupabase();
  const { data, error } = await client
    .from('profiles')
    .select('id, email, full_name, phone, created_at')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

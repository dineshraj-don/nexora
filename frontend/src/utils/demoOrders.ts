import type { NotificationRow, OrderRow } from '../types/database';
import { safeReadStorage, safeWriteStorage } from './format';

const DEMO_ORDERS_KEY = 'nexora-demo-orders';
const DEMO_NOTIFS_KEY = 'nexora-demo-notifications';

export function getDemoOrders(userId?: string): OrderRow[] {
  const all = safeReadStorage<OrderRow[]>(DEMO_ORDERS_KEY, []);
  if (!userId) return all;
  return all.filter((o) => !o.user_id || o.user_id === userId);
}

export function saveDemoOrder(order: OrderRow): void {
  const existing = safeReadStorage<OrderRow[]>(DEMO_ORDERS_KEY, []);
  const next = [order, ...existing.filter((o) => o.order_number !== order.order_number)];
  safeWriteStorage(DEMO_ORDERS_KEY, next);
}

export function updateDemoOrderStatus(orderId: string, status: OrderRow['status']): boolean {
  const existing = safeReadStorage<OrderRow[]>(DEMO_ORDERS_KEY, []);
  let found = false;
  const next = existing.map((o) => {
    if (o.id === orderId) {
      found = true;
      return { ...o, status };
    }
    return o;
  });
  if (found) safeWriteStorage(DEMO_ORDERS_KEY, next);
  return found;
}

export function getDemoNotifications(userId?: string): NotificationRow[] {
  const all = safeReadStorage<NotificationRow[]>(DEMO_NOTIFS_KEY, []);
  if (!userId) return all;
  return all.filter((n) => !n.user_id || n.user_id === userId);
}

export function saveDemoNotification(notif: NotificationRow): void {
  const existing = safeReadStorage<NotificationRow[]>(DEMO_NOTIFS_KEY, []);
  safeWriteStorage(DEMO_NOTIFS_KEY, [notif, ...existing].slice(0, 30));
}

export function markDemoNotificationRead(id: string): boolean {
  const existing = safeReadStorage<NotificationRow[]>(DEMO_NOTIFS_KEY, []);
  let found = false;
  const next = existing.map((n) => {
    if (n.id === id) {
      found = true;
      return { ...n, is_read: true };
    }
    return n;
  });
  if (found) safeWriteStorage(DEMO_NOTIFS_KEY, next);
  return found;
}

import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  Camera,
  Loader2,
  LogOut,
  MapPin,
  Package,
  Plus,
  Shield,
  Trash2,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  createAddress,
  deleteAddress,
  fetchAddresses,
  updateProfile,
} from '../services/auth';
import {
  createReturnRequest,
  fetchMyNotifications,
  fetchMyOrders,
  markNotificationRead,
} from '../services/orders';
import { uploadImage } from '../services/storage';
import type { AddressRow, NotificationRow, OrderRow } from '../types/database';
import { formatPaise } from '../utils/format';
import {
  getDemoNotifications,
  getDemoOrders,
  markDemoNotificationRead,
} from '../utils/demoOrders';

export const Account: React.FC = () => {
  const { user, profile, isAdmin, signOut, refreshProfile } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState<'profile' | 'addresses' | 'orders' | 'notifications'>('profile');
  const [loading, setLoading] = useState(true);

  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [addresses, setAddresses] = useState<AddressRow[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [notifications, setNotifications] = useState<NotificationRow[]>([]);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    recipient_name: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'India',
    is_default: true,
  });

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [addrs, ords, notifs] = await Promise.all([
        fetchAddresses(user.id),
        fetchMyOrders(user.id),
        fetchMyNotifications(user.id),
      ]);
      const demoOrds = getDemoOrders(user.id);
      const demoNotifs = getDemoNotifications(user.id);
      const mergedOrders = [...demoOrds, ...ords].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      const mergedNotifs = [...demoNotifs, ...notifs].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      setAddresses(addrs);
      setOrders(mergedOrders);
      setNotifications(mergedNotifs);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load account data', 'warning');
    } finally {
      setLoading(false);
    }
  }, [user, showToast]);

  useEffect(() => {
    setFullName(profile?.full_name ?? '');
    setPhone(profile?.phone ?? '');
  }, [profile]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await updateProfile(user.id, { full_name: fullName.trim(), phone: phone.trim() || null });
      await refreshProfile();
      showToast('Profile updated!', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not update profile', 'warning');
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    setUploadingAvatar(true);
    try {
      const { publicUrl } = await uploadImage('profile-pictures', file, user.id);
      await updateProfile(user.id, { avatar_url: publicUrl });
      await refreshProfile();
      showToast('Profile picture updated!', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Avatar upload failed', 'warning');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await createAddress(user.id, {
        ...newAddr,
        line2: newAddr.line2 || null,
      });
      setShowAddrForm(false);
      setNewAddr({
        label: 'Home',
        recipient_name: '',
        phone: '',
        line1: '',
        line2: '',
        city: '',
        state: '',
        postal_code: '',
        country: 'India',
        is_default: false,
      });
      showToast('Address saved!', 'success');
      loadData();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not save address', 'warning');
    }
  };

  const handleRequestReturn = async (orderId: string) => {
    if (!user) return;
    const reason = window.prompt('Reason for return request (demo):', 'Changed my mind');
    if (!reason) return;
    try {
      await createReturnRequest({ order_id: orderId, user_id: user.id, reason });
      showToast('Return request submitted.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not request return', 'warning');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 rounded-2xl bg-[#7357FF]/15 flex items-center justify-center overflow-hidden border border-line shrink-0">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt={profile.full_name} className="h-full w-full object-cover" />
            ) : (
              <User className="h-7 w-7 text-[#7357FF]" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                {profile?.full_name || user?.email}
              </h1>
              {isAdmin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD84D] px-2.5 py-0.5 text-[10px] font-extrabold text-[#22223B]">
                  <Shield className="h-3 w-3" />
                  ADMIN
                </span>
              )}
            </div>
            <p className="text-sm text-ink-secondary">{user?.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-5 py-2.5 text-xs font-bold text-white"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={() => signOut()}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-xs font-bold text-ink hover:border-[#FF7043] hover:text-[#FF7043] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'addresses', label: `Addresses (${addresses.length})`, icon: MapPin },
          { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
          {
            id: 'notifications',
            label: `Notifications (${notifications.filter((n) => !n.is_read).length})`,
            icon: Bell,
          },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-[#7357FF] text-white'
                  : 'bg-surface border border-line text-ink hover:border-[#7357FF]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#7357FF]" />
        </div>
      ) : tab === 'profile' ? (
        <form onSubmit={handleSaveProfile} className="max-w-xl rounded-3xl border border-line bg-surface p-6 space-y-5">
          <div>
            <label className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-muted px-4 py-2 text-xs font-bold text-ink hover:border-[#7357FF] cursor-pointer">
              <Camera className="h-3.5 w-3.5" />
              {uploadingAvatar ? 'Uploading...' : 'Upload Profile Picture'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </label>
            <p className="mt-1.5 text-[11px] text-ink-secondary">JPEG, PNG, or WebP · Max 2 MB</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-ink mb-1.5">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-2xl border border-line bg-surface-muted/50 px-4 py-3 text-sm outline-none focus:border-[#7357FF]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-ink mb-1.5">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-2xl border border-line bg-surface-muted/50 px-4 py-3 text-sm outline-none focus:border-[#7357FF]"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-[#7357FF] px-6 py-3 text-sm font-bold text-white cursor-pointer"
          >
            Save Profile
          </button>
        </form>
      ) : tab === 'addresses' ? (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setShowAddrForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add New Address
          </button>

          {showAddrForm && (
            <form onSubmit={handleAddAddress} className="rounded-3xl border border-line bg-surface p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required placeholder="Label (Home / Work)" value={newAddr.label} onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input required placeholder="Recipient Name" value={newAddr.recipient_name} onChange={(e) => setNewAddr({ ...newAddr, recipient_name: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input required placeholder="Phone" value={newAddr.phone} onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input required placeholder="Address Line 1" value={newAddr.line1} onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input placeholder="Address Line 2 (optional)" value={newAddr.line2} onChange={(e) => setNewAddr({ ...newAddr, line2: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input required placeholder="City" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input required placeholder="State" value={newAddr.state} onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input required placeholder="Postal Code" value={newAddr.postal_code} onChange={(e) => setNewAddr({ ...newAddr, postal_code: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <button type="submit" className="sm:col-span-2 rounded-full bg-[#7357FF] py-3 text-sm font-bold text-white cursor-pointer">
                Save Address
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div key={addr.id} className="rounded-3xl border border-line bg-surface p-5 flex justify-between gap-4">
                <div className="text-sm space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-ink">{addr.label}</span>
                    {addr.is_default && (
                      <span className="rounded-full bg-[#78DCC2]/30 px-2 py-0.5 text-[10px] font-bold text-[#147A63]">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-ink">{addr.recipient_name}</p>
                  <p className="text-ink-secondary">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}</p>
                  <p className="text-ink-secondary">{addr.city}, {addr.state} {addr.postal_code}</p>
                  <p className="text-xs text-ink-secondary">{addr.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteAddress(addr.id);
                    showToast('Address deleted.', 'info');
                    loadData();
                  }}
                  className="text-ink-secondary hover:text-[#FF7043] self-start cursor-pointer"
                  aria-label="Delete address"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : tab === 'orders' ? (
        orders.length === 0 ? (
          <div className="rounded-3xl border border-line bg-surface p-12 text-center">
            <p className="font-display text-xl font-bold text-ink">No orders yet</p>
            <Link to="/shop" className="mt-4 inline-flex rounded-full bg-[#7357FF] px-6 py-2.5 text-sm font-bold text-white">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-3xl border border-line bg-surface p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
                  <div>
                    <p className="font-display text-lg font-extrabold text-ink">{order.order_number}</p>
                    <p className="text-xs text-ink-secondary">{new Date(order.created_at).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#7357FF]/12 px-3 py-1 text-xs font-bold text-[#7357FF] uppercase">
                      {order.status}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${order.payment_status === 'paid' ? 'bg-[#78DCC2]/30 text-[#147A63]' : 'bg-[#FFD84D]/40 text-[#22223B]'}`}>
                      {order.payment_status}
                    </span>
                    <span className="font-display text-lg font-extrabold text-ink">
                      {formatPaise(order.total_paise)}
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5 text-sm">
                  {(order.order_items ?? []).map((item) => (
                    <div key={item.id} className="flex justify-between text-ink-secondary">
                      <span>{item.product_name_snapshot} × {item.quantity}</span>
                      <span className="font-semibold text-ink">{formatPaise(item.line_total_paise)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => handleRequestReturn(order.id)}
                    className="text-xs font-bold text-[#FF7043] hover:underline cursor-pointer"
                  >
                    Request Return
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <p className="text-sm text-ink-secondary">No notifications yet.</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={async () => {
                  if (!n.is_read) {
                    if (!markDemoNotificationRead(n.id)) {
                      await markNotificationRead(n.id);
                    }
                    loadData();
                  }
                }}
                className={`rounded-2xl border p-4 cursor-pointer transition-colors ${
                  n.is_read ? 'border-line bg-surface' : 'border-[#7357FF] bg-[#7357FF]/8'
                }`}
              >
                <p className="font-display text-sm font-bold text-ink">{n.title}</p>
                <p className="text-xs text-ink-secondary mt-0.5">{n.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

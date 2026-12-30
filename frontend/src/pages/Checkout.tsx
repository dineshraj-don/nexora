import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { createAddress, fetchAddresses } from '../services/auth';
import {
  createOrderFromCart,
  processSimulatedPayment,
  type CreateOrderResult,
} from '../services/orders';
import type { AddressRow } from '../types/database';
import { formatPaise } from '../utils/format';

export const Checkout: React.FC = () => {
  const { user } = useAuth();
  const { clearCart } = useCart();
  const { showToast } = useToast();

  const [addresses, setAddresses] = useState<AddressRow[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [createdOrder, setCreatedOrder] = useState<CreateOrderResult | null>(null);
  const [paymentState, setPaymentState] = useState<'idle' | 'succeeded' | 'failed'>('idle');
  const [error, setError] = useState<string | null>(null);

  const [quickAddr, setQuickAddr] = useState({
    recipient_name: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    postal_code: '',
  });

  useEffect(() => {
    if (!user) return;
    fetchAddresses(user.id)
      .then((list) => {
        setAddresses(list);
        const def = list.find((a) => a.is_default) ?? list[0];
        if (def) setSelectedAddressId(def.id);
      })
      .finally(() => setLoading(false));
  }, [user]);

  const handleSaveQuickAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      const created = await createAddress(user.id, {
        label: 'Home',
        recipient_name: quickAddr.recipient_name,
        phone: quickAddr.phone,
        line1: quickAddr.line1,
        line2: null,
        city: quickAddr.city,
        state: quickAddr.state,
        postal_code: quickAddr.postal_code,
        country: 'India',
        is_default: true,
      });
      setAddresses((prev) => [created, ...prev]);
      setSelectedAddressId(created.id);
      showToast('Shipping address saved.', 'success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save address.');
    }
  };

  const handleCreateOrder = async () => {
    if (!selectedAddressId) {
      setError('Please select or add a shipping address first.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const order = await createOrderFromCart({
        addressId: selectedAddressId,
        couponCode: couponCode.trim() || null,
        idempotencyKey: crypto.randomUUID(),
        notes,
      });
      setCreatedOrder(order);
      showToast(`Order ${order.order_number} created! Complete simulated payment.`, 'success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create order.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSimulatePayment = async (outcome: 'success' | 'failure') => {
    if (!createdOrder) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await processSimulatedPayment({
        orderId: createdOrder.order_id,
        outcome,
      });
      setPaymentState(res.status === 'succeeded' ? 'succeeded' : 'failed');
      if (res.status === 'succeeded') {
        clearCart();
        showToast('Simulated payment succeeded!', 'success');
      } else {
        showToast('Simulated payment failed (educational test).', 'warning');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Simulation failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#7357FF]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D]/40 px-3 py-1 text-xs font-bold text-[#22223B] mb-2">
          <ShieldCheck className="h-3.5 w-3.5" />
          Backend-Verified Transactional Checkout
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Secure Checkout
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Prices, stock, and coupons are verified server-side in PostgreSQL using integer paise. Payments are an educational simulation — no real money is ever charged.
        </p>
      </div>

      {error && (
        <div className="mb-6 flex items-start gap-2.5 rounded-2xl bg-[#FF789A]/18 px-4 py-3 text-sm font-semibold text-[#C93A62]">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!createdOrder ? (
        <div className="space-y-6">
          <div className="rounded-3xl border border-line bg-surface p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#7357FF]" />
              1. Shipping Address
            </h2>

            {addresses.length === 0 ? (
              <form onSubmit={handleSaveQuickAddress} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input required placeholder="Recipient Name" value={quickAddr.recipient_name} onChange={(e) => setQuickAddr({ ...quickAddr, recipient_name: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
                <input required placeholder="Phone" value={quickAddr.phone} onChange={(e) => setQuickAddr({ ...quickAddr, phone: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
                <input required placeholder="Street Address" value={quickAddr.line1} onChange={(e) => setQuickAddr({ ...quickAddr, line1: e.target.value })} className="sm:col-span-2 rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
                <input required placeholder="City" value={quickAddr.city} onChange={(e) => setQuickAddr({ ...quickAddr, city: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
                <input required placeholder="State" value={quickAddr.state} onChange={(e) => setQuickAddr({ ...quickAddr, state: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
                <input required placeholder="Postal Code" value={quickAddr.postal_code} onChange={(e) => setQuickAddr({ ...quickAddr, postal_code: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
                <button type="submit" className="rounded-full bg-[#22223B] dark:bg-[#7357FF] py-2.5 text-sm font-bold text-white cursor-pointer">
                  Save & Use Address
                </button>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`rounded-2xl border p-4 cursor-pointer transition-colors ${
                      selectedAddressId === addr.id
                        ? 'border-[#7357FF] bg-[#7357FF]/8'
                        : 'border-line bg-surface-muted/35'
                    }`}
                  >
                    <input
                      type="radio"
                      name="shipping_address"
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="sr-only"
                    />
                    <p className="font-display font-bold text-ink">{addr.label} · {addr.recipient_name}</p>
                    <p className="text-xs text-ink-secondary mt-1">{addr.line1}, {addr.city}, {addr.state} {addr.postal_code}</p>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">2. Coupon & Order Notes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon code (e.g. NEXORA10, WELCOME15)"
                className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-3 text-sm"
              />
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Delivery instructions (optional)"
                className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-3 text-sm"
              />
            </div>

            <button
              type="button"
              disabled={submitting || !selectedAddressId}
              onClick={handleCreateOrder}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#7357FF] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7357FF]/25 hover:bg-[#5E42F3] disabled:opacity-50 cursor-pointer"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Place Order (Server-Verified Transaction)
            </button>
          </div>
        </div>
      ) : paymentState === 'succeeded' ? (
        <div className="rounded-[2.25rem] border border-line bg-surface p-10 text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#78DCC2] text-[#143931]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="font-display text-3xl font-extrabold text-ink">
            Order Confirmed (Simulated Payment)
          </h2>
          <p className="text-sm text-ink-secondary">
            Order <strong>{createdOrder.order_number}</strong> · Total paid:{' '}
            <strong>{formatPaise(createdOrder.total_paise)}</strong> (educational simulation — zero real charge).
          </p>
          <Link to="/account" className="inline-flex rounded-full bg-[#7357FF] px-7 py-3 text-sm font-bold text-white">
            View Order History
          </Link>
        </div>
      ) : (
        <div className="rounded-[2.25rem] border border-line bg-surface p-7 sm:p-9 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD84D] text-[#22223B]">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-ink">
                Educational Simulated Payment
              </h2>
              <p className="text-xs text-ink-secondary">
                Order {createdOrder.order_number} · Never charges real money
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-surface-muted/60 p-4 space-y-1.5 text-sm">
            <div className="flex justify-between text-ink-secondary">
              <span>Server-Calculated Subtotal</span>
              <span className="font-semibold text-ink">{formatPaise(createdOrder.subtotal_paise)}</span>
            </div>
            <div className="flex justify-between text-[#147A63]">
              <span>Coupon Discount</span>
              <span className="font-semibold">-{formatPaise(createdOrder.discount_paise)}</span>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <span>Shipping</span>
              <span className="font-semibold text-ink">
                {createdOrder.shipping_paise === 0 ? 'FREE' : formatPaise(createdOrder.shipping_paise)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-line text-lg font-extrabold text-ink">
              <span>Total Due</span>
              <span>{formatPaise(createdOrder.total_paise)}</span>
            </div>
          </div>

          {paymentState === 'failed' && (
            <div className="flex items-center gap-2 rounded-2xl bg-[#FF789A]/18 px-4 py-3 text-sm font-semibold text-[#C93A62]">
              <XCircle className="h-5 w-5" />
              Simulated payment failed. You can retry below.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSimulatePayment('success')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25B897] py-3.5 text-sm font-bold text-white hover:opacity-90 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Simulate Payment Success
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSimulatePayment('failure')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7043] py-3.5 text-sm font-bold text-white hover:opacity-90 cursor-pointer"
            >
              <XCircle className="h-4 w-4" />
              Simulate Payment Failure
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

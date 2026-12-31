import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { getProductById } from '../data/products';
import { createAddress, fetchAddresses } from '../services/auth';
import { mergeGuestCartIntoDb } from '../services/shopping';
import {
  createOrderFromCart,
  processSimulatedPayment,
  type CreateOrderResult,
} from '../services/orders';
import type { AddressRow, OrderRow } from '../types/database';
import { formatCurrency, formatPaise } from '../utils/format';
import { saveDemoNotification, saveDemoOrder } from '../utils/demoOrders';

type SimPaymentMethod = 'upi' | 'card' | 'cod';

export const Checkout: React.FC = () => {
  const { user } = useAuth();
  const {
    items: cartItems,
    subtotal,
    shippingFee,
    promoDiscountAmount,
    estimatedTotal,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  const [addresses, setAddresses] = useState<AddressRow[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<SimPaymentMethod>('upi');
  const [simUpiId, setSimUpiId] = useState('student@nexora-demo');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [createdOrder, setCreatedOrder] = useState<CreateOrderResult | null>(null);
  const [isLocalLearningOrder, setIsLocalLearningOrder] = useState(false);
  const [paymentState, setPaymentState] = useState<'idle' | 'succeeded' | 'failed'>('idle');
  const [simTxnId, setSimTxnId] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [quickAddr, setQuickAddr] = useState({
    recipient_name: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    postal_code: '',
  });

  const resolvedCartItems = useMemo(
    () =>
      cartItems
        .map((item) => ({ item, product: getProductById(item.productId) }))
        .filter((x): x is { item: typeof x.item; product: NonNullable<typeof x.product> } =>
          Boolean(x.product)
        ),
    [cartItems]
  );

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

  const startLocalLearningPayment = () => {
    const subtotalPaise = Math.round(subtotal * 80) * 100;
    const discountPaise = Math.round(promoDiscountAmount * 80) * 100;
    const shippingPaise = Math.round(shippingFee * 80) * 100;
    const totalPaise = Math.max(0, subtotalPaise - discountPaise + shippingPaise);
    const orderNumber = `NX-DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    setIsLocalLearningOrder(true);
    setCreatedOrder({
      order_id: `demo-${Date.now()}`,
      order_number: orderNumber,
      payment_id: `demo-pay-${Date.now()}`,
      subtotal_paise: subtotalPaise,
      discount_paise: discountPaise,
      shipping_paise: shippingPaise,
      total_paise: totalPaise,
      duplicate: false,
    });
    setError(null);
    showToast('Experimental payment ready — learning mode only!', 'info');
  };

  const handleCreateOrder = async () => {
    if (resolvedCartItems.length === 0) {
      setError('Your bag is empty. Please add a product first.');
      return;
    }
    if (!selectedAddressId) {
      setError('Please select or add a shipping address first.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      // 1. Sync current local cart items into Supabase carts/cart_items first
      const syncPayload = resolvedCartItems.map(({ item, product }) => ({
        product_id: item.productId,
        product_slug: product.slug,
        quantity: item.quantity,
        selected_color: item.selectedColor,
        selected_size: item.selectedSize,
      }));
      await mergeGuestCartIntoDb(syncPayload);

      // 2. Call atomic PostgreSQL RPC to create the order & reserve inventory
      const order = await createOrderFromCart({
        addressId: selectedAddressId,
        couponCode: couponCode.trim() || null,
        idempotencyKey: crypto.randomUUID(),
        notes: `${notes ? notes + ' | ' : ''}Payment method (simulated): ${paymentMethod.toUpperCase()}`,
      });
      setIsLocalLearningOrder(false);
      setCreatedOrder(order);
      showToast(`Order ${order.order_number} created! Complete experimental payment below.`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not create order.';
      if (msg.toLowerCase().includes('cart is empty')) {
        // Products table may not be seeded in Supabase yet — guide user and allow learning flow
        setError(
          'Your Supabase products table is empty (run supabase/seed.sql in Supabase SQL Editor to enable full DB orders). You can still test the experimental payment flow below!'
        );
      } else {
        setError(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSimulatePayment = async (outcome: 'success' | 'failure') => {
    if (!createdOrder) return;
    setSubmitting(true);
    setError(null);
    const txn = `SIM_${paymentMethod.toUpperCase()}_${Math.random().toString(36).slice(2, 10).toUpperCase()}`;

    try {
      if (isLocalLearningOrder) {
        // Pure client-side learning simulation — persist to localStorage so Order History & Admin update
        await new Promise((r) => setTimeout(r, 450));
        setSimTxnId(txn);
        const nowIso = new Date().toISOString();
        const selectedAddr = addresses.find((a) => a.id === selectedAddressId);
        const demoOrder: OrderRow = {
          id: createdOrder.order_id,
          order_number: createdOrder.order_number,
          user_id: user?.id ?? 'guest',
          shipping_address_snapshot: selectedAddr
            ? {
                label: selectedAddr.label,
                recipient_name: selectedAddr.recipient_name,
                phone: selectedAddr.phone,
                line1: selectedAddr.line1,
                line2: selectedAddr.line2,
                city: selectedAddr.city,
                state: selectedAddr.state,
                postal_code: selectedAddr.postal_code,
                country: selectedAddr.country,
              }
            : {},
          status: outcome === 'success' ? 'confirmed' : 'pending',
          payment_status: outcome === 'success' ? 'paid' : 'failed',
          coupon_code: couponCode.trim() || null,
          subtotal_paise: createdOrder.subtotal_paise,
          discount_paise: createdOrder.discount_paise,
          shipping_paise: createdOrder.shipping_paise,
          tax_paise: 0,
          total_paise: createdOrder.total_paise,
          currency: 'INR',
          created_at: nowIso,
          profiles: user ? { full_name: selectedAddr?.recipient_name ?? '', email: user.email ?? '' } : null,
          order_items: resolvedCartItems.map(({ item, product }, idx) => {
            const unitPaise = Math.round(product.price * 80) * 100;
            return {
              id: `${createdOrder.order_id}-item-${idx}`,
              order_id: createdOrder.order_id,
              product_id: product.id,
              product_name_snapshot: product.name,
              product_sku_snapshot: `NX-${product.id.toUpperCase()}`,
              product_image_snapshot: product.image,
              selected_color: item.selectedColor ?? null,
              selected_size: item.selectedSize ?? null,
              unit_price_paise: unitPaise,
              quantity: item.quantity,
              line_total_paise: unitPaise * item.quantity,
            };
          }),
          payments: [
            {
              id: createdOrder.payment_id,
              order_id: createdOrder.order_id,
              provider: 'simulated',
              is_simulation: true,
              amount_paise: createdOrder.total_paise,
              currency: 'INR',
              status: outcome === 'success' ? 'succeeded' : 'failed',
              provider_payment_id: txn,
              failure_reason: outcome === 'failure' ? 'Simulated payment failure (learning test)' : null,
              created_at: nowIso,
            },
          ],
        };

        saveDemoOrder(demoOrder);
        saveDemoNotification({
          id: `demo-notif-${Date.now()}`,
          user_id: user?.id ?? 'guest',
          title:
            outcome === 'success'
              ? `Order Placed: ${createdOrder.order_number} (Demo)`
              : `Payment Failed: ${createdOrder.order_number} (Demo)`,
          message:
            outcome === 'success'
              ? `Simulated ${paymentMethod.toUpperCase()} payment succeeded (${txn}). Learning purpose only — no real money charged.`
              : 'Simulated payment failed. You can retry checkout anytime.',
          type: 'order',
          is_read: false,
          action_url: '/account',
          created_at: nowIso,
        });

        setPaymentState(outcome === 'success' ? 'succeeded' : 'failed');
        if (outcome === 'success') {
          clearCart();
          showToast('Order placed successfully (learning purpose only)!', 'success');
        } else {
          showToast('Simulated payment failed (learning test).', 'warning');
        }
        return;
      }

      const res = await processSimulatedPayment({
        orderId: createdOrder.order_id,
        outcome,
      });
      setSimTxnId(txn);
      setPaymentState(res.status === 'succeeded' ? 'succeeded' : 'failed');
      if (res.status === 'succeeded') {
        clearCart();
        showToast('Order placed successfully (learning purpose only)!', 'success');
      } else {
        showToast('Simulated payment failed (learning test).', 'warning');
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D]/45 px-3.5 py-1 text-xs font-extrabold text-[#22223B] mb-2">
          <Sparkles className="h-3.5 w-3.5" />
          Experimental / Learning Purpose Only — No Real Money Charged
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Secure Checkout
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Complete your demo order using our simulated payment flow built strictly for learning.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-[#FF789A]/40 bg-[#FF789A]/15 px-4 py-3.5 text-sm font-semibold text-[#C93A62] space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
          {resolvedCartItems.length > 0 && !createdOrder && (
            <button
              type="button"
              onClick={startLocalLearningPayment}
              className="rounded-full bg-[#22223B] px-4 py-2 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
            >
              Continue with Experimental Payment (Learning Mode) →
            </button>
          )}
        </div>
      )}

      {!createdOrder ? (
        resolvedCartItems.length === 0 ? (
          <div className="rounded-[2.25rem] border border-line bg-surface p-12 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#7357FF]/12 text-[#7357FF]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-ink">Your cart is empty</h2>
            <p className="text-sm text-ink-secondary max-w-md mx-auto">
              Add a product to your bag first, then come back to test the experimental payment checkout!
            </p>
            <Link to="/shop" className="inline-flex rounded-full bg-[#7357FF] px-7 py-3 text-sm font-bold text-white">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Address */}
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

              {/* 2. Experimental Payment Method */}
              <div className="rounded-3xl border border-line bg-surface p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-ink flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-[#7357FF]" />
                    2. Payment Method (Experimental)
                  </h2>
                  <span className="rounded-full bg-[#78DCC2]/30 px-2.5 py-0.5 text-[10px] font-extrabold text-[#147A63] dark:text-[#78DCC2]">
                    LEARNING MODE
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'upi', label: 'Simulated UPI', icon: Smartphone },
                    { id: 'card', label: 'Test Card', icon: CreditCard },
                    { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id as SimPaymentMethod)}
                        className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#7357FF] bg-[#7357FF] text-white'
                            : 'border-line bg-surface-muted/40 text-ink hover:border-[#7357FF]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'upi' && (
                  <input
                    type="text"
                    value={simUpiId}
                    onChange={(e) => setSimUpiId(e.target.value)}
                    placeholder="Demo UPI ID (not real)"
                    className="w-full rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm"
                  />
                )}
                {paymentMethod === 'card' && (
                  <div className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-3 text-xs text-ink-secondary">
                    Test Card: <strong className="text-ink">4242 •••• •••• 4242</strong> · Expiry <strong>12/30</strong> · CVV <strong>123</strong> (simulated — never enter a real card!)
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon (NEXORA10 / WELCOME15)"
                    className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Delivery note (optional)"
                    className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5 sticky top-24 rounded-3xl border border-line bg-surface p-6 space-y-4 shadow-sm">
              <h2 className="font-display text-xl font-bold text-ink">
                Your Bag ({resolvedCartItems.length})
              </h2>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {resolvedCartItems.map(({ item, product }) => (
                  <div key={item.key} className="flex items-center gap-3 text-sm">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 rounded-xl object-cover shrink-0 bg-surface-muted"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-ink truncate">{product.name}</p>
                      <p className="text-xs text-ink-secondary">Qty {item.quantity}</p>
                    </div>
                    <span className="font-bold text-ink shrink-0">
                      {formatCurrency(product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-line text-sm">
                <div className="flex justify-between text-ink-secondary">
                  <span>Subtotal</span>
                  <span className="font-semibold text-ink">{formatCurrency(subtotal)}</span>
                </div>
                {promoDiscountAmount > 0 && (
                  <div className="flex justify-between text-[#7357FF]">
                    <span>Discount</span>
                    <span className="font-semibold">-{formatCurrency(promoDiscountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-ink-secondary">
                  <span>Shipping</span>
                  <span className="font-semibold text-ink">
                    {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-line text-lg font-extrabold text-ink">
                  <span>Estimated Total</span>
                  <span>{formatCurrency(estimatedTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={submitting || !selectedAddressId}
                onClick={handleCreateOrder}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#7357FF] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7357FF]/25 hover:bg-[#5E42F3] disabled:opacity-50 cursor-pointer"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Place Order & Proceed to Payment
              </button>

              <p className="text-center text-[11px] text-ink-secondary flex items-center justify-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#25B897]" />
                100% Experimental — No real money charged.
              </p>
            </aside>
          </div>
        )
      ) : paymentState === 'succeeded' ? (
        <div className="mx-auto max-w-xl rounded-[2.25rem] border border-line bg-surface p-10 text-center space-y-5 shadow-lg">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#78DCC2] text-[#143931] shadow-md">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <span className="inline-block rounded-full bg-[#FFD84D]/45 px-3.5 py-1 text-xs font-extrabold text-[#22223B]">
            Experimental / Learning Purpose Only
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Order Placed Successfully!
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            This payment was simulated strictly for <strong>learning purposes</strong>. No real money was charged and no physical shipment will be sent.
          </p>
          <div className="rounded-2xl bg-surface-muted/60 p-4 text-left text-sm space-y-1.5">
            <div className="flex justify-between"><span className="text-ink-secondary">Order Number</span><strong className="text-ink">{createdOrder.order_number}</strong></div>
            <div className="flex justify-between"><span className="text-ink-secondary">Payment Method</span><strong className="text-ink uppercase">{paymentMethod} (Simulated)</strong></div>
            <div className="flex justify-between"><span className="text-ink-secondary">Transaction ID</span><strong className="text-ink">{simTxnId}</strong></div>
            <div className="flex justify-between"><span className="text-ink-secondary">Total Simulated</span><strong className="text-[#147A63] dark:text-[#78DCC2]">{formatPaise(createdOrder.total_paise)}</strong></div>
            <div className="flex justify-between"><span className="text-ink-secondary">Saved To</span><strong className="text-ink">{isLocalLearningOrder ? 'Browser Demo Mode' : 'Supabase PostgreSQL'}</strong></div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/account" className="inline-flex rounded-full bg-[#7357FF] px-7 py-3 text-sm font-bold text-white">
              View Order History
            </Link>
            <Link to="/shop" className="inline-flex rounded-full border border-line bg-surface px-7 py-3 text-sm font-bold text-ink">
              Continue Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl rounded-[2.25rem] border border-line bg-surface p-7 sm:p-9 space-y-6 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD84D] text-[#22223B]">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-ink">
                Complete Experimental Payment
              </h2>
              <p className="text-xs text-ink-secondary">
                Order {createdOrder.order_number} · Learning Purpose Only · Zero real charge
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-surface-muted/60 p-4 space-y-1.5 text-sm">
            <div className="flex justify-between text-ink-secondary">
              <span>Method Selected</span>
              <span className="font-bold text-ink uppercase">{paymentMethod} (Simulated)</span>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <span>Subtotal</span>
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
              <span>Total Due (Simulated)</span>
              <span>{formatPaise(createdOrder.total_paise)}</span>
            </div>
          </div>

          {paymentState === 'failed' && (
            <div className="flex items-center gap-2 rounded-2xl bg-[#FF789A]/18 px-4 py-3 text-sm font-semibold text-[#C93A62]">
              <XCircle className="h-5 w-5" />
              Simulated payment failed. You can retry below!
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSimulatePayment('success')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25B897] py-3.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
              Pay Now (Simulate Success)
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSimulatePayment('failure')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7043] py-3.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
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

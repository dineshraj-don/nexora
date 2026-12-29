import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, useCart } from '../context/CartContext';
import { getProductById, products } from '../data/products';
import { getCategory } from '../data/categories';
import { formatCurrency } from '../utils/format';
import { ProductImage } from '../components/common/ProductImage';
import { ProductCard } from '../components/products/ProductCard';

export const Cart: React.FC = () => {
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    productSavings,
    promoCode,
    promoDiscountAmount,
    shippingFee,
    estimatedTotal,
    amountToFreeShipping,
    freeShippingProgress,
    itemCount,
    applyPromoCode,
    clearPromoCode,
  } = useCart();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(
    null
  );
  const [orderDone, setOrderDone] = useState(false);

  const recommended = useMemo(() => {
    const inCart = new Set(items.map((i) => i.productId));
    return products.filter((p) => !inCart.has(p.id) && p.inStock && p.rating >= 4.8).slice(0, 4);
  }, [items]);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.success) setCodeInput('');
  };

  const handleDemoCheckout = () => {
    setOrderDone(true);
    clearCart();
  };

  if (orderDone) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#78DCC2] text-[#143931] shadow-lg">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="mt-6 font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Demo Order Confirmed!
        </h1>
        <p className="mt-3 text-base text-ink-secondary">
          Thank you for exploring the NEXORA shopping flow. Because this is a frontend-only prototype, no payment was charged and no order was sent.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#7357FF] px-7 py-3.5 text-sm font-bold text-white"
          >
            Keep Exploring
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-7 py-3.5 text-sm font-bold text-ink"
          >
            Back Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#7357FF]/12 px-3 py-1 text-xs font-bold text-[#7357FF] mb-2">
            Shopping Bag
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Your Cart ({itemCount})
          </h1>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7357FF] hover:underline"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[2.25rem] border border-line bg-surface p-12 sm:p-16 text-center shadow-xs">
          <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-3xl bg-[#7357FF]/12 text-[#7357FF]">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">
            Your shopping bag is currently empty
          </h2>
          <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
            Browse 60 curated products across tech, fashion, home, kitchen, fitness, and more.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#7357FF] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#5E42F3] transition-colors"
          >
            Start Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart items */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free shipping bar */}
            <div className="rounded-3xl border border-line bg-surface p-5">
              <div className="flex items-center gap-2.5 text-sm font-bold text-ink">
                <Truck className="h-5 w-5 text-[#25B897]" />
                {amountToFreeShipping > 0 ? (
                  <span>
                    Add <span className="text-[#7357FF]">{formatCurrency(amountToFreeShipping)}</span> more to unlock free express shipping!
                  </span>
                ) : (
                  <span className="text-[#147A63] dark:text-[#78DCC2]">
                    You unlocked free express shipping (orders over {formatCurrency(FREE_SHIPPING_THRESHOLD)})!
                  </span>
                )}
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-[#78DCC2] transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {items.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const category = getCategory(product.category);
              return (
                <div
                  key={item.key}
                  className="nx-card flex flex-col sm:flex-row gap-4 rounded-3xl p-4 sm:p-5"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="h-28 w-full sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-surface-muted"
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      accentColor={category.accentColor}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span
                          className="text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: category.accentColor }}
                        >
                          {category.shortName} · {product.brand}
                        </span>
                        <Link
                          to={`/product/${product.id}`}
                          className="mt-0.5 block font-display text-lg font-bold text-ink hover:text-[#7357FF] truncate"
                        >
                          {product.name}
                        </Link>
                        {(item.selectedColor || item.selectedSize) && (
                          <p className="mt-1 text-xs text-ink-secondary">
                            {[item.selectedColor, item.selectedSize].filter(Boolean).join(' • ')}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label="Remove item"
                        className="rounded-full p-2 text-ink-secondary hover:bg-[#FF7043]/12 hover:text-[#FF7043] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line">
                      <div className="inline-flex items-center rounded-full border border-line bg-surface-muted/60 p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-display text-xl font-extrabold text-ink">
                          {formatCurrency(product.price * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <p className="text-[11px] text-ink-secondary">
                            {formatCurrency(product.price)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary sidebar */}
          <aside className="lg:col-span-4 sticky top-24 rounded-[2rem] border border-line bg-surface p-6 shadow-sm space-y-5">
            <h2 className="font-display text-xl font-extrabold text-ink">Order Summary</h2>

            {/* Promo code */}
            <form onSubmit={handlePromo} className="space-y-2">
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-secondary">
                <Tag className="h-3.5 w-3.5 text-[#7357FF]" />
                Promo Code (Try NEXORA10 or WELCOME15)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 rounded-full border border-line bg-surface-muted/50 px-4 py-2 text-sm font-medium outline-none focus:border-[#7357FF]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#22223B] dark:bg-[#7357FF] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`text-xs font-semibold ${
                    promoFeedback.success ? 'text-[#147A63] dark:text-[#78DCC2]' : 'text-[#FF7043]'
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
              {promoCode && (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#7357FF]/12 px-3 py-1 text-xs font-bold text-[#7357FF]">
                  Applied: {promoCode}
                  <button
                    type="button"
                    onClick={clearPromoCode}
                    className="cursor-pointer"
                    aria-label="Remove promo code"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-2.5 pt-4 border-t border-line text-sm">
              <div className="flex justify-between text-ink-secondary">
                <span>Subtotal ({itemCount} items)</span>
                <span className="font-semibold text-ink">{formatCurrency(subtotal)}</span>
              </div>
              {productSavings > 0 && (
                <div className="flex justify-between text-[#147A63] dark:text-[#78DCC2]">
                  <span>Catalog savings</span>
                  <span className="font-semibold">-{formatCurrency(productSavings)}</span>
                </div>
              )}
              {promoDiscountAmount > 0 && (
                <div className="flex justify-between text-[#7357FF]">
                  <span>Promo ({promoCode})</span>
                  <span className="font-semibold">-{formatCurrency(promoDiscountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-secondary">
                <span>Estimated shipping</span>
                <span className="font-semibold text-ink">
                  {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-line text-lg">
                <span className="font-display font-bold text-ink">Estimated Total</span>
                <span className="font-display font-extrabold text-ink">
                  {formatCurrency(estimatedTotal)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDemoCheckout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#7357FF] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7357FF]/25 hover:bg-[#5E42F3] transition-colors cursor-pointer"
            >
              Complete Demo Order
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="text-center text-[11px] text-ink-secondary leading-relaxed">
              Frontend-only demo checkout. No payment gateway or real transactions are included.
            </p>
          </aside>
        </div>
      )}

      {/* Recommended */}
      <section className="mt-16">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
          You Might Also Love
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

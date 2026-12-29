import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, useCart } from '../../context/CartContext';
import { getProductById } from '../../data/products';
import { formatCurrency } from '../../utils/format';
import { ProductImage } from '../common/ProductImage';
import { getCategory } from '../../data/categories';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    subtotal,
    productSavings,
    promoDiscountAmount,
    estimatedTotal,
    amountToFreeShipping,
    freeShippingProgress,
    itemCount,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-[95] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-[#16162A]/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-surface border-l border-line shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#7357FF]" />
                <h2 className="font-display text-xl font-bold text-ink">Your Bag</h2>
                <span className="rounded-full bg-[#7357FF]/12 px-2.5 py-0.5 text-xs font-bold text-[#7357FF]">
                  {itemCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-muted transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping indicator */}
            <div className="px-5 py-3 bg-surface-muted/60 border-b border-line">
              <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                <Truck className="h-4 w-4 text-[#25B897] shrink-0" />
                {amountToFreeShipping > 0 ? (
                  <span>
                    Add <span className="text-[#7357FF]">{formatCurrency(amountToFreeShipping)}</span> more for free shipping!
                  </span>
                ) : (
                  <span className="text-[#169A7C] dark:text-[#78DCC2]">
                    Unlocked free express shipping (orders over {formatCurrency(FREE_SHIPPING_THRESHOLD)})
                  </span>
                )}
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-line/70">
                <motion.div
                  initial={false}
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full rounded-full bg-[#78DCC2]"
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#7357FF]/12 text-[#7357FF]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">Your bag is empty</h3>
                  <p className="mt-1.5 text-sm text-ink-secondary max-w-xs">
                    Explore trending picks, everyday essentials, and curated finds across 12 categories.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7357FF] px-6 py-3 text-sm font-bold text-white hover:bg-[#5E42F3] transition-colors"
                  >
                    Start Shopping
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  const category = getCategory(product.category);
                  return (
                    <div
                      key={item.key}
                      className="flex gap-3.5 rounded-2xl border border-line bg-bg/60 p-3"
                    >
                      <Link
                        to={`/product/${product.id}`}
                        onClick={closeDrawer}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-muted"
                      >
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          accentColor={category.accentColor}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${product.id}`}
                            onClick={closeDrawer}
                            className="font-display text-sm font-bold text-ink line-clamp-1 hover:text-[#7357FF]"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${product.name}`}
                            className="text-ink-secondary hover:text-[#FF7043] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {(item.selectedColor || item.selectedSize) && (
                          <p className="mt-0.5 text-[11px] text-ink-secondary">
                            {[item.selectedColor, item.selectedSize].filter(Boolean).join(' • ')}
                          </p>
                        )}

                        <div className="mt-auto pt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-line bg-surface p-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-surface-muted cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-surface-muted cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-display text-sm font-extrabold text-ink">
                            {formatCurrency(product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-line px-5 py-4 space-y-3 bg-surface">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-ink-secondary">
                    <span>Subtotal</span>
                    <span className="font-semibold text-ink">{formatCurrency(subtotal)}</span>
                  </div>
                  {productSavings > 0 && (
                    <div className="flex justify-between text-[#169A7C] dark:text-[#78DCC2]">
                      <span>Item savings</span>
                      <span className="font-semibold">-{formatCurrency(productSavings)}</span>
                    </div>
                  )}
                  {promoDiscountAmount > 0 && (
                    <div className="flex justify-between text-[#7357FF]">
                      <span>Promo discount</span>
                      <span className="font-semibold">-{formatCurrency(promoDiscountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t border-line text-base">
                    <span className="font-bold text-ink">Estimated Total</span>
                    <span className="font-display font-extrabold text-ink">
                      {formatCurrency(estimatedTotal)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="inline-flex items-center justify-center rounded-full border border-line bg-surface-muted px-4 py-3 text-sm font-bold text-ink hover:border-[#7357FF] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/cart?checkout=demo"
                    onClick={closeDrawer}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-4 py-3 text-sm font-bold text-white hover:opacity-90 transition-opacity"
                  >
                    Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <p className="text-center text-[11px] text-ink-secondary">
                  Demo storefront — no real charges are processed.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

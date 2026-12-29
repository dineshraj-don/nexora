import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product } from '../types';
import { getProductById } from '../data/products';
import { makeCartKey, safeReadStorage, safeWriteStorage } from '../utils/format';
import { useToast } from './ToastContext';

const STORAGE_KEY = 'nexora-cart';
const PROMO_KEY = 'nexora-promo';
export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_FEE = 8;

const VALID_PROMOS: Record<string, number> = {
  NEXORA10: 0.1,
  WELCOME15: 0.15,
};

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (
    product: Product,
    quantity?: number,
    options?: { color?: string; size?: string; openCart?: boolean }
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  promoCode: string;
  promoDiscountRate: number;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  clearPromoCode: () => void;
  itemCount: number;
  subtotal: number;
  originalSubtotal: number;
  productSavings: number;
  promoDiscountAmount: number;
  shippingFee: number;
  estimatedTotal: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [items, setItems] = useState<CartItem[]>(() => safeReadStorage<CartItem[]>(STORAGE_KEY, []));
  const [promoCode, setPromoCode] = useState<string>(() => safeReadStorage<string>(PROMO_KEY, ''));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEY, items);
  }, [items]);

  useEffect(() => {
    safeWriteStorage(PROMO_KEY, promoCode);
  }, [promoCode]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (
      product: Product,
      quantity = 1,
      options?: { color?: string; size?: string; openCart?: boolean }
    ) => {
      if (!product.inStock) {
        showToast(`${product.name} is currently out of stock.`, 'warning');
        return;
      }
      const selectedColor = options?.color ?? product.colors?.[0]?.name;
      const selectedSize = options?.size ?? product.sizes?.[0];
      const key = makeCartKey(product.id, selectedColor, selectedSize);

      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(20, item.quantity + quantity) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            quantity: Math.min(20, Math.max(1, quantity)),
            selectedColor,
            selectedSize,
          },
        ];
      });

      showToast(`Added "${product.name}" to your bag.`, 'success');
      if (options?.openCart) {
        setIsDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setItems((prev) => prev.filter((item) => item.key !== key));
      showToast('Item removed from cart.', 'info');
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(20, quantity) } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode('');
  }, []);

  const applyPromoCode = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return { success: false, message: 'Enter a promo code.' };
    if (VALID_PROMOS[normalized]) {
      setPromoCode(normalized);
      return {
        success: true,
        message: `${normalized} applied — ${Math.round(VALID_PROMOS[normalized] * 100)}% off!`,
      };
    }
    return { success: false, message: 'Invalid code. Try NEXORA10 or WELCOME15.' };
  }, []);

  const clearPromoCode = useCallback(() => setPromoCode(''), []);

  const totals = useMemo(() => {
    let itemCount = 0;
    let subtotal = 0;
    let originalSubtotal = 0;

    for (const item of items) {
      const product = getProductById(item.productId);
      if (!product) continue;
      itemCount += item.quantity;
      subtotal += product.price * item.quantity;
      originalSubtotal += Math.max(product.originalPrice, product.price) * item.quantity;
    }

    const promoDiscountRate = VALID_PROMOS[promoCode] ?? 0;
    const promoDiscountAmount = Math.round(subtotal * promoDiscountRate * 100) / 100;
    const afterPromo = Math.max(0, subtotal - promoDiscountAmount);
    const shippingFee = itemCount === 0 || afterPromo >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const estimatedTotal = Math.round((afterPromo + shippingFee) * 100) / 100;
    const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterPromo);
    const freeShippingProgress = Math.min(100, (afterPromo / FREE_SHIPPING_THRESHOLD) * 100);
    const productSavings = Math.max(0, originalSubtotal - subtotal);

    return {
      itemCount,
      subtotal,
      originalSubtotal,
      productSavings,
      promoDiscountRate,
      promoDiscountAmount,
      shippingFee,
      estimatedTotal,
      amountToFreeShipping,
      freeShippingProgress,
    };
  }, [items, promoCode]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        promoCode,
        applyPromoCode,
        clearPromoCode,
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

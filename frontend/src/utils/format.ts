import type { Product, ProductBadge } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format integer paise (PostgreSQL storage unit) as INR currency.
 * Example: 149900 -> "₹1,499"
 */
export function formatPaise(paise: number): string {
  const rupees = paise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: rupees % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rupees);
}

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

export function paiseToRupees(paise: number): number {
  return Math.round(paise) / 100;
}

export function getDiscountPercent(price: number, originalPrice: number): number {
  if (originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function getDerivedBadge(product: Product): ProductBadge | null {
  if (product.badge) return product.badge;
  if (product.reviewCount >= 650 && product.rating >= 4.7) return 'Best Seller';
  if (product.trending) return 'Trending';
  if (getDiscountPercent(product.price, product.originalPrice) >= 25) return 'Great Value';
  if (product.newArrival) return 'New Arrival';
  if (product.rating >= 4.6) return 'Popular Choice';
  return null;
}

export function getBadgeStyle(badge: ProductBadge): string {
  switch (badge) {
    case 'Best Seller':
      return 'bg-[#FFD84D] text-[#22223B]';
    case 'Trending':
      return 'bg-[#FF7043] text-white';
    case 'Great Value':
      return 'bg-[#78DCC2] text-[#173A32]';
    case 'New Arrival':
      return 'bg-[#7357FF] text-white';
    case 'Popular Choice':
      return 'bg-[#FF789A] text-white';
  }
}

export function makeCartKey(
  productId: string,
  selectedColor?: string,
  selectedSize?: string
): string {
  return `${productId}__${selectedColor ?? 'default'}__${selectedSize ?? 'default'}`;
}

export function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

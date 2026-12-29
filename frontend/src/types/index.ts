export type CategorySlug =
  | 'electronics'
  | 'fashion'
  | 'home-living'
  | 'beauty'
  | 'sports-fitness'
  | 'gaming'
  | 'books-education'
  | 'toys-hobbies'
  | 'kitchen-appliances'
  | 'travel-accessories'
  | 'stationery'
  | 'health-lifestyle';

export type ProductBadge =
  | 'Best Seller'
  | 'Trending'
  | 'Great Value'
  | 'New Arrival'
  | 'Popular Choice';

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  accentColor: string;
  softBg: string;
  darkSoftBg: string;
  textColor: string;
  iconName: string;
  image: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  brand: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  tags: string[];
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  trending: boolean;
  newArrival: boolean;
  isDeal: boolean;
  badge?: ProductBadge;
  colors?: ProductColor[];
  sizes?: string[];
  specifications: Record<string, string>;
  features: string[];
  createdAt: string;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  softBg: string;
  darkSoftBg: string;
  image: string;
  tag: string;
  productIds: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface WishlistCollection {
  id: string;
  name: string;
  color: string;
  productIds: string[];
  createdAt: string;
}

export type SortOption =
  | 'featured'
  | 'popularity'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'newest';

export type ToastType = 'success' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

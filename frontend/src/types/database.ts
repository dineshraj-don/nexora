export type UserRole = 'customer' | 'admin';

export interface ProfileRow {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface AddressRow {
  id: string;
  user_id: string;
  label: string;
  recipient_name: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface CategoryRow {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  description: string;
  accent_color: string;
  soft_bg: string;
  dark_soft_bg: string;
  text_color: string;
  icon_name: string;
  image_url: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface BrandRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  logo_url: string | null;
  website_url: string | null;
  is_active: boolean;
}

export interface DbProductRow {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category_id: string;
  brand_id: string | null;
  description: string;
  price_paise: number;
  original_price_paise: number;
  rating: number;
  review_count: number;
  tags: string[];
  specifications: Record<string, string>;
  features: string[];
  badge: string | null;
  is_featured: boolean;
  is_trending: boolean;
  is_new_arrival: boolean;
  is_deal: boolean;
  is_archived: boolean;
  status: 'draft' | 'active' | 'archived';
  created_at: string;
  categories?: CategoryRow | null;
  brands?: BrandRow | null;
  product_images?: { image_url: string; is_primary: boolean; sort_order: number }[];
  product_variants?: {
    id: string;
    sku: string;
    color_name: string | null;
    color_hex: string | null;
    size: string | null;
    price_override_paise: number | null;
    is_active: boolean;
  }[];
  inventory?: { id: string; quantity_available: number; low_stock_threshold: number; variant_id: string | null }[];
}

export interface ReviewRow {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  title: string;
  comment: string;
  is_verified_purchase: boolean;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  profiles?: { full_name: string; email: string } | null;
  products?: { name: string } | null;
}

export interface CouponRow {
  id: string;
  code: string;
  description: string;
  discount_type: 'percent' | 'fixed';
  discount_value: number;
  min_order_paise: number;
  max_discount_paise: number | null;
  usage_limit: number | null;
  used_count: number;
  expires_at: string | null;
  is_active: boolean;
}

export interface OrderItemRow {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name_snapshot: string;
  product_sku_snapshot: string;
  product_image_snapshot: string | null;
  selected_color: string | null;
  selected_size: string | null;
  unit_price_paise: number;
  quantity: number;
  line_total_paise: number;
}

export interface PaymentRow {
  id: string;
  order_id: string;
  provider: 'simulated' | 'razorpay_test';
  is_simulation: boolean;
  amount_paise: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed' | 'refunded';
  provider_payment_id: string | null;
  failure_reason: string | null;
  created_at: string;
}

export interface OrderRow {
  id: string;
  order_number: string;
  user_id: string;
  shipping_address_snapshot: Record<string, string | null>;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  coupon_code: string | null;
  subtotal_paise: number;
  discount_paise: number;
  shipping_paise: number;
  tax_paise: number;
  total_paise: number;
  currency: string;
  created_at: string;
  order_items?: OrderItemRow[];
  payments?: PaymentRow[];
  profiles?: { full_name: string; email: string } | null;
}

export interface NotificationRow {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'order' | 'payment' | 'promo' | 'system';
  is_read: boolean;
  action_url: string | null;
  created_at: string;
}

export interface ReturnRow {
  id: string;
  order_id: string;
  user_id: string;
  reason: string;
  details: string | null;
  status: 'requested' | 'approved' | 'rejected' | 'received' | 'refunded';
  refund_amount_paise: number;
  admin_note: string | null;
  created_at: string;
  orders?: { order_number: string } | null;
  profiles?: { full_name: string; email: string } | null;
}

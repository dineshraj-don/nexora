import { isSupabaseConfigured, requireSupabase } from '../lib/supabase';
import type { BrandRow, CategoryRow, DbProductRow } from '../types/database';
import type { CategorySlug, Product, ProductBadge } from '../types';

export function mapDbProductToFrontend(row: DbProductRow): Product {
  const imgs = (row.product_images ?? [])
    .slice()
    .sort((a, b) => Number(b.is_primary) - Number(a.is_primary) || a.sort_order - b.sort_order);

  const primaryImage = imgs[0]?.image_url ?? '';
  const gallery = imgs.length > 0 ? imgs.map((i) => i.image_url) : primaryImage ? [primaryImage] : [];

  const colorsMap = new Map<string, string>();
  const sizesSet = new Set<string>();
  for (const v of row.product_variants ?? []) {
    if (v.color_name && v.color_hex) colorsMap.set(v.color_name, v.color_hex);
    if (v.size) sizesSet.add(v.size);
  }

  const baseInv = (row.inventory ?? []).find((inv) => inv.variant_id === null) ?? row.inventory?.[0];
  const stockCount = baseInv?.quantity_available ?? 0;

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: (row.categories?.slug ?? 'electronics') as CategorySlug,
    brand: row.brands?.name ?? 'NEXORA',
    description: row.description,
    price: row.price_paise / 100,
    originalPrice: row.original_price_paise / 100,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    image: primaryImage,
    gallery,
    tags: row.tags ?? [],
    inStock: stockCount > 0,
    stockCount,
    featured: row.is_featured,
    trending: row.is_trending,
    newArrival: row.is_new_arrival,
    isDeal: row.is_deal,
    badge: (row.badge ?? undefined) as ProductBadge | undefined,
    colors:
      colorsMap.size > 0
        ? Array.from(colorsMap.entries()).map(([name, hex]) => ({ name, hex }))
        : undefined,
    sizes: sizesSet.size > 0 ? Array.from(sizesSet) : undefined,
    specifications: row.specifications ?? {},
    features: row.features ?? [],
    createdAt: row.created_at,
  };
}

export async function fetchCategories(includeInactive = false): Promise<CategoryRow[]> {
  const client = requireSupabase();
  let q = client.from('categories').select('*').order('sort_order', { ascending: true });
  if (!includeInactive) q = q.eq('is_active', true);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function upsertCategory(payload: Partial<CategoryRow> & { slug: string; name: string; short_name: string }): Promise<CategoryRow> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('categories')
    .upsert(payload, { onConflict: 'slug' })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteCategory(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('categories').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function fetchBrands(includeInactive = false): Promise<BrandRow[]> {
  const client = requireSupabase();
  let q = client.from('brands').select('*').order('name', { ascending: true });
  if (!includeInactive) q = q.eq('is_active', true);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createBrand(payload: { slug: string; name: string; description?: string; logo_url?: string | null }): Promise<BrandRow> {
  const client = requireSupabase();
  const { data, error } = await client.from('brands').insert(payload).select('*').single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteBrand(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('brands').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function fetchDbProducts(includeArchived = false): Promise<DbProductRow[]> {
  if (!isSupabaseConfigured) return [];
  const client = requireSupabase();
  let q = client
    .from('products')
    .select(
      `*,
       categories (*),
       brands (*),
       product_images (image_url, is_primary, sort_order),
       product_variants (id, sku, color_name, color_hex, size, price_override_paise, is_active),
       inventory (id, quantity_available, low_stock_threshold, variant_id)`
    )
    .order('created_at', { ascending: false });

  if (!includeArchived) {
    q = q.eq('is_archived', false).eq('status', 'active');
  }

  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as DbProductRow[];
}

export interface CreateProductInput {
  name: string;
  slug: string;
  sku: string;
  category_id: string;
  brand_id?: string | null;
  description: string;
  price_paise: number;
  original_price_paise: number;
  stock: number;
  image_url?: string;
  is_featured?: boolean;
  is_trending?: boolean;
  is_new_arrival?: boolean;
  is_deal?: boolean;
}

export async function createDbProduct(input: CreateProductInput): Promise<DbProductRow> {
  const client = requireSupabase();
  const { data: product, error } = await client
    .from('products')
    .insert({
      name: input.name,
      slug: input.slug,
      sku: input.sku,
      category_id: input.category_id,
      brand_id: input.brand_id || null,
      description: input.description,
      price_paise: input.price_paise,
      original_price_paise: input.original_price_paise,
      is_featured: Boolean(input.is_featured),
      is_trending: Boolean(input.is_trending),
      is_new_arrival: Boolean(input.is_new_arrival),
      is_deal: Boolean(input.is_deal),
      status: 'active',
    })
    .select('*')
    .single();
  if (error) throw new Error(error.message);

  if (input.image_url) {
    await client.from('product_images').insert({
      product_id: product.id,
      image_url: input.image_url,
      alt_text: input.name,
      is_primary: true,
      sort_order: 0,
    });
  }

  await client.from('inventory').insert({
    product_id: product.id,
    variant_id: null,
    quantity_available: Math.max(0, input.stock),
    low_stock_threshold: 5,
  });

  await client.from('inventory_movements').insert({
    product_id: product.id,
    change_quantity: Math.max(0, input.stock),
    previous_quantity: 0,
    new_quantity: Math.max(0, input.stock),
    reason: 'restock',
    note: 'Initial stock on product creation',
  });

  return product as DbProductRow;
}

export async function updateDbProduct(
  id: string,
  updates: Partial<{
    name: string;
    description: string;
    price_paise: number;
    original_price_paise: number;
    status: 'draft' | 'active' | 'archived';
    is_archived: boolean;
    is_featured: boolean;
    is_trending: boolean;
    is_deal: boolean;
    is_new_arrival: boolean;
  }>
): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('products').update(updates).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function archiveDbProduct(id: string): Promise<void> {
  await updateDbProduct(id, { status: 'archived', is_archived: true });
}

export async function adjustInventoryStock(
  productId: string,
  newQuantity: number,
  reason: 'restock' | 'manual_adjustment',
  note?: string
): Promise<void> {
  const client = requireSupabase();
  const safeNew = Math.max(0, Math.floor(newQuantity));
  const { data: existing } = await client
    .from('inventory')
    .select('id, quantity_available')
    .eq('product_id', productId)
    .is('variant_id', null)
    .maybeSingle();

  const prevQty = existing?.quantity_available ?? 0;

  if (existing) {
    const { error } = await client
      .from('inventory')
      .update({ quantity_available: safeNew })
      .eq('id', existing.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await client.from('inventory').insert({
      product_id: productId,
      variant_id: null,
      quantity_available: safeNew,
    });
    if (error) throw new Error(error.message);
  }

  await client.from('inventory_movements').insert({
    product_id: productId,
    change_quantity: safeNew - prevQty,
    previous_quantity: prevQty,
    new_quantity: safeNew,
    reason,
    note: note ?? 'Admin inventory update',
  });
}

import React, { useCallback, useEffect, useState } from 'react';
import {
  Archive,
  BarChart3,
  CheckCircle2,
  FolderKanban,
  Loader2,
  MessageSquare,
  Package,
  Plus,
  RotateCcw,
  Shield,
  ShoppingCart,
  Tag,
  Upload,
  Users,
  XCircle,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import {
  adjustInventoryStock,
  archiveDbProduct,
  createBrand,
  createDbProduct,
  deleteBrand,
  deleteCategory,
  fetchBrands,
  fetchCategories,
  fetchDbProducts,
  upsertCategory,
} from '../services/catalog';
import {
  fetchAllCustomersAdmin,
  fetchAllOrdersAdmin,
  fetchAllReturnsAdmin,
  fetchDashboardStats,
  updateOrderStatusAdmin,
  updateReturnStatusAdmin,
} from '../services/orders';
import {
  createCoupon,
  fetchAllReviewsAdmin,
  fetchCouponsAdmin,
  moderateReview,
  toggleCouponActive,
} from '../services/shopping';
import { uploadImage } from '../services/storage';
import type {
  BrandRow,
  CategoryRow,
  CouponRow,
  DbProductRow,
  OrderRow,
  ReturnRow,
  ReviewRow,
} from '../types/database';
import { formatPaise, rupeesToPaise } from '../utils/format';
import { getDemoOrders, updateDemoOrderStatus } from '../utils/demoOrders';

type AdminTab =
  | 'overview'
  | 'products'
  | 'taxonomy'
  | 'orders'
  | 'coupons'
  | 'reviews'
  | 'returns'
  | 'customers';

export const Admin: React.FC = () => {
  const { showToast } = useToast();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    revenuePaise: 0,
    totalCustomers: 0,
    pendingReviews: 0,
    lowStockItems: 0,
  });
  const [products, setProducts] = useState<DbProductRow[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [brands, setBrands] = useState<BrandRow[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [coupons, setCoupons] = useState<CouponRow[]>([]);
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [returnsList, setReturnsList] = useState<ReturnRow[]>([]);
  const [customers, setCustomers] = useState<
    { id: string; email: string; full_name: string; phone: string | null; created_at: string }[]
  >([]);

  const [newProd, setNewProd] = useState({
    name: '',
    sku: '',
    category_id: '',
    brand_id: '',
    description: '',
    priceRupees: '',
    originalPriceRupees: '',
    stock: '10',
    image_url: '',
  });
  const [uploadingImg, setUploadingImg] = useState(false);

  const [newCatName, setNewCatName] = useState('');
  const [newBrandName, setNewBrandName] = useState('');
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    description: '',
    discount_type: 'percent' as 'percent' | 'fixed',
    discount_value: '10',
    min_order_rupees: '499',
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [s, p, c, b, o, cp, r, rt, cu] = await Promise.all([
        fetchDashboardStats(),
        fetchDbProducts(true),
        fetchCategories(true),
        fetchBrands(true),
        fetchAllOrdersAdmin(),
        fetchCouponsAdmin(),
        fetchAllReviewsAdmin(),
        fetchAllReturnsAdmin(),
        fetchAllCustomersAdmin(),
      ]);
      const demoOrds = getDemoOrders();
      const mergedOrders = [...demoOrds, ...o].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      const demoPaidRevenue = demoOrds
        .filter((d) => d.payment_status === 'paid')
        .reduce((sum, d) => sum + Number(d.total_paise ?? 0), 0);
      setStats({
        ...s,
        totalOrders: s.totalOrders + demoOrds.length,
        revenuePaise: s.revenuePaise + demoPaidRevenue,
      });
      setProducts(p);
      setCategories(c);
      setBrands(b);
      setOrders(mergedOrders);
      setCoupons(cp);
      setReviews(r);
      setReturnsList(rt);
      setCustomers(cu);
      if (c[0] && !newProd.category_id) {
        setNewProd((prev) => ({ ...prev, category_id: c[0].id }));
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load admin data', 'warning');
    } finally {
      setLoading(false);
    }
  }, [showToast, newProd.category_id]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const handleProductImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const { publicUrl } = await uploadImage('product-images', file, 'catalog');
      setNewProd((prev) => ({ ...prev, image_url: publicUrl }));
      showToast('Product image uploaded to Supabase Storage!', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed', 'warning');
    } finally {
      setUploadingImg(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createDbProduct({
        name: newProd.name,
        slug: `${slugify(newProd.name)}-${Date.now().toString(36)}`,
        sku: newProd.sku.toUpperCase() || `NX-${Date.now().toString(36).toUpperCase()}`,
        category_id: newProd.category_id,
        brand_id: newProd.brand_id || null,
        description: newProd.description,
        price_paise: rupeesToPaise(Number(newProd.priceRupees)),
        original_price_paise: rupeesToPaise(
          Number(newProd.originalPriceRupees || newProd.priceRupees)
        ),
        stock: Number(newProd.stock) || 0,
        image_url: newProd.image_url || undefined,
      });
      setNewProd((prev) => ({
        ...prev,
        name: '',
        sku: '',
        description: '',
        priceRupees: '',
        originalPriceRupees: '',
        stock: '10',
        image_url: '',
      }));
      showToast('Product created in database!', 'success');
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not create product', 'warning');
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'products', label: `Products (${products.length})`, icon: Package },
    { id: 'taxonomy', label: 'Categories & Brands', icon: FolderKanban },
    { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingCart },
    { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag },
    { id: 'reviews', label: `Reviews (${reviews.length})`, icon: MessageSquare },
    { id: 'returns', label: `Returns (${returnsList.length})`, icon: RotateCcw },
    { id: 'customers', label: `Customers (${customers.length})`, icon: Users },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D] px-3 py-1 text-xs font-extrabold text-[#22223B] mb-2">
            <Shield className="h-3.5 w-3.5" />
            Protected Admin Console
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            NEXORA Admin Dashboard
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-[#22223B] dark:bg-[#7357FF] text-white'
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
          <Loader2 className="h-8 w-8 animate-spin text-[#7357FF]" />
        </div>
      ) : tab === 'overview' ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: 'Paid Revenue', value: formatPaise(stats.revenuePaise), color: '#25B897' },
            { label: 'Total Orders', value: stats.totalOrders, color: '#7357FF' },
            { label: 'Active Products', value: stats.totalProducts, color: '#FF7043' },
            { label: 'Customers', value: stats.totalCustomers, color: '#3B82F6' },
            { label: 'Low Stock SKUs (≤5)', value: stats.lowStockItems, color: '#FF789A' },
            { label: 'Pending Reviews', value: stats.pendingReviews, color: '#E5AE00' },
          ].map((card) => (
            <div key={card.label} className="rounded-3xl border border-line bg-surface p-6">
              <span className="inline-block h-2.5 w-2.5 rounded-full mb-3" style={{ backgroundColor: card.color }} />
              <p className="text-xs font-bold uppercase tracking-wider text-ink-secondary">{card.label}</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-ink">{card.value}</p>
            </div>
          ))}
        </div>
      ) : tab === 'products' ? (
        <div className="space-y-8">
          <form onSubmit={handleCreateProduct} className="rounded-3xl border border-line bg-surface p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink flex items-center gap-2">
              <Plus className="h-5 w-5 text-[#7357FF]" />
              Add New Product
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <input required placeholder="Product Name" value={newProd.name} onChange={(e) => setNewProd({ ...newProd, name: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input placeholder="SKU (auto if empty)" value={newProd.sku} onChange={(e) => setNewProd({ ...newProd, sku: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <select required value={newProd.category_id} onChange={(e) => setNewProd({ ...newProd, category_id: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm">
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={newProd.brand_id} onChange={(e) => setNewProd({ ...newProd, brand_id: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm">
                <option value="">No Brand</option>
                {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
              <input required type="number" min="1" placeholder="Price (INR ₹)" value={newProd.priceRupees} onChange={(e) => setNewProd({ ...newProd, priceRupees: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input type="number" min="0" placeholder="Original Price (INR ₹)" value={newProd.originalPriceRupees} onChange={(e) => setNewProd({ ...newProd, originalPriceRupees: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <input type="number" min="0" placeholder="Initial Stock" value={newProd.stock} onChange={(e) => setNewProd({ ...newProd, stock: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
              <label className="inline-flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[#7357FF] px-4 py-2.5 text-xs font-bold text-[#7357FF] cursor-pointer">
                <Upload className="h-4 w-4" />
                {uploadingImg ? 'Uploading...' : newProd.image_url ? 'Image Ready ✓' : 'Upload Image'}
                <input type="file" accept="image/*" onChange={handleProductImageUpload} className="hidden" />
              </label>
              <input placeholder="Or paste Image URL" value={newProd.image_url} onChange={(e) => setNewProd({ ...newProd, image_url: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
            </div>
            <textarea rows={2} placeholder="Product description..." value={newProd.description} onChange={(e) => setNewProd({ ...newProd, description: e.target.value })} className="w-full rounded-2xl border border-line bg-surface-muted/50 px-4 py-2.5 text-sm" />
            <button type="submit" className="rounded-full bg-[#7357FF] px-6 py-2.5 text-sm font-bold text-white cursor-pointer">
              Create Product
            </button>
          </form>

          <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-line text-xs uppercase text-ink-secondary">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((p) => {
                  const inv = p.inventory?.find((i) => i.variant_id === null) ?? p.inventory?.[0];
                  const qty = inv?.quantity_available ?? 0;
                  return (
                    <tr key={p.id}>
                      <td className="p-4 font-bold text-ink">{p.name}</td>
                      <td className="p-4 font-semibold">{formatPaise(p.price_paise)}</td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={async () => {
                            const val = window.prompt(`New stock for "${p.name}":`, String(qty));
                            if (val === null) return;
                            await adjustInventoryStock(p.id, Number(val), 'manual_adjustment');
                            showToast('Stock updated!', 'success');
                            loadAll();
                          }}
                          className="rounded-full bg-surface-muted px-3 py-1 text-xs font-bold hover:bg-[#7357FF] hover:text-white cursor-pointer"
                        >
                          {qty} units ✎
                        </button>
                      </td>
                      <td className="p-4 uppercase text-xs font-bold text-ink-secondary">{p.status}</td>
                      <td className="p-4">
                        {!p.is_archived && (
                          <button
                            type="button"
                            onClick={async () => {
                              await archiveDbProduct(p.id);
                              showToast('Product archived.', 'info');
                              loadAll();
                            }}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#FF7043] hover:underline cursor-pointer"
                          >
                            <Archive className="h-3.5 w-3.5" />
                            Archive
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : tab === 'taxonomy' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-line bg-surface p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">Categories</h2>
            <div className="flex gap-2">
              <input placeholder="New category name" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} className="flex-1 rounded-full border border-line bg-surface-muted/50 px-4 py-2 text-sm" />
              <button
                type="button"
                onClick={async () => {
                  if (!newCatName.trim()) return;
                  await upsertCategory({ slug: slugify(newCatName), name: newCatName.trim(), short_name: newCatName.trim() });
                  setNewCatName('');
                  showToast('Category saved!', 'success');
                  loadAll();
                }}
                className="rounded-full bg-[#7357FF] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="space-y-1.5 max-h-80 overflow-y-auto">
              {categories.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-xl bg-surface-muted/50 px-3 py-2 text-sm">
                  <span className="font-semibold text-ink">{c.name}</span>
                  <button type="button" onClick={async () => { await deleteCategory(c.id); loadAll(); }} className="text-xs text-[#FF7043] cursor-pointer">Delete</button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">Brands</h2>
            <div className="flex gap-2">
              <input placeholder="New brand name" value={newBrandName} onChange={(e) => setNewBrandName(e.target.value)} className="flex-1 rounded-full border border-line bg-surface-muted/50 px-4 py-2 text-sm" />
              <button
                type="button"
                onClick={async () => {
                  if (!newBrandName.trim()) return;
                  await createBrand({ slug: slugify(newBrandName), name: newBrandName.trim() });
                  setNewBrandName('');
                  showToast('Brand added!', 'success');
                  loadAll();
                }}
                className="rounded-full bg-[#7357FF] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="space-y-1.5 max-h-80 overflow-y-auto">
              {brands.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-xl bg-surface-muted/50 px-3 py-2 text-sm">
                  <span className="font-semibold text-ink">{b.name}</span>
                  <button type="button" onClick={async () => { await deleteBrand(b.id); loadAll(); }} className="text-xs text-[#FF7043] cursor-pointer">Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : tab === 'orders' ? (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="rounded-3xl border border-line bg-surface p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-ink">{o.order_number}</p>
                <p className="text-xs text-ink-secondary">{o.profiles?.email ?? o.user_id} · {formatPaise(o.total_paise)} · Payment: {o.payment_status}</p>
              </div>
              <select
                value={o.status}
                onChange={async (e) => {
                  const nextStatus = e.target.value as OrderRow['status'];
                  if (!updateDemoOrderStatus(o.id, nextStatus)) {
                    await updateOrderStatusAdmin(o.id, nextStatus);
                  }
                  showToast('Order status updated.', 'success');
                  loadAll();
                }}
                className="rounded-full border border-line bg-surface-muted px-4 py-2 text-xs font-bold"
              >
                {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'].map((s) => (
                  <option key={s} value={s}>{s.toUpperCase()}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      ) : tab === 'coupons' ? (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await createCoupon({
                code: newCoupon.code,
                description: newCoupon.description,
                discount_type: newCoupon.discount_type,
                discount_value:
                  newCoupon.discount_type === 'percent'
                    ? Number(newCoupon.discount_value)
                    : rupeesToPaise(Number(newCoupon.discount_value)),
                min_order_paise: rupeesToPaise(Number(newCoupon.min_order_rupees)),
              });
              setNewCoupon({ code: '', description: '', discount_type: 'percent', discount_value: '10', min_order_rupees: '499' });
              showToast('Coupon created!', 'success');
              loadAll();
            }}
            className="rounded-3xl border border-line bg-surface p-5 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <input required placeholder="CODE" value={newCoupon.code} onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-3 py-2 text-sm uppercase" />
            <input placeholder="Description" value={newCoupon.description} onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-3 py-2 text-sm" />
            <select value={newCoupon.discount_type} onChange={(e) => setNewCoupon({ ...newCoupon, discount_type: e.target.value as 'percent' | 'fixed' })} className="rounded-2xl border border-line bg-surface-muted/50 px-3 py-2 text-sm">
              <option value="percent">Percent %</option>
              <option value="fixed">Fixed ₹</option>
            </select>
            <input required type="number" placeholder="Value" value={newCoupon.discount_value} onChange={(e) => setNewCoupon({ ...newCoupon, discount_value: e.target.value })} className="rounded-2xl border border-line bg-surface-muted/50 px-3 py-2 text-sm" />
            <button type="submit" className="rounded-full bg-[#7357FF] py-2 text-xs font-bold text-white cursor-pointer">Create</button>
          </form>

          <div className="space-y-2.5">
            {coupons.map((cp) => (
              <div key={cp.id} className="rounded-2xl border border-line bg-surface p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-ink">{cp.code}</p>
                  <p className="text-xs text-ink-secondary">{cp.description} · Used {cp.used_count}x</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await toggleCouponActive(cp.id, !cp.is_active);
                    loadAll();
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${cp.is_active ? 'bg-[#78DCC2]/30 text-[#147A63]' : 'bg-surface-muted text-ink-secondary'}`}
                >
                  {cp.is_active ? 'Active' : 'Disabled'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : tab === 'reviews' ? (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-3xl border border-line bg-surface p-5 flex flex-wrap justify-between gap-4">
              <div>
                <p className="font-display font-bold text-ink">{r.products?.name} · {r.rating}/5</p>
                <p className="text-sm text-ink-secondary">{r.title} — {r.comment}</p>
                <p className="text-xs text-ink-secondary mt-1">Status: {r.status}</p>
              </div>
              <div className="flex gap-2 items-start">
                <button type="button" onClick={async () => { await moderateReview(r.id, 'approved'); loadAll(); }} className="inline-flex items-center gap-1 rounded-full bg-[#78DCC2]/30 px-3 py-1.5 text-xs font-bold text-[#147A63] cursor-pointer"><CheckCircle2 className="h-3.5 w-3.5" />Approve</button>
                <button type="button" onClick={async () => { await moderateReview(r.id, 'rejected'); loadAll(); }} className="inline-flex items-center gap-1 rounded-full bg-[#FF789A]/20 px-3 py-1.5 text-xs font-bold text-[#C93A62] cursor-pointer"><XCircle className="h-3.5 w-3.5" />Reject</button>
              </div>
            </div>
          ))}
        </div>
      ) : tab === 'returns' ? (
        <div className="space-y-3">
          {returnsList.map((rt) => (
            <div key={rt.id} className="rounded-3xl border border-line bg-surface p-5 flex flex-wrap justify-between items-center gap-4">
              <div>
                <p className="font-display font-bold text-ink">Order {rt.orders?.order_number}</p>
                <p className="text-xs text-ink-secondary">{rt.reason} · {rt.profiles?.email}</p>
              </div>
              <select
                value={rt.status}
                onChange={async (e) => {
                  await updateReturnStatusAdmin(rt.id, e.target.value as ReturnRow['status']);
                  loadAll();
                }}
                className="rounded-full border border-line bg-surface-muted px-3 py-2 text-xs font-bold"
              >
                {['requested', 'approved', 'rejected', 'received', 'refunded'].map((s) => (
                  <option key={s} value={s}>{s.toUpperCase()}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase text-ink-secondary">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="p-4 font-bold text-ink">{c.full_name}</td>
                  <td className="p-4 text-ink-secondary">{c.email}</td>
                  <td className="p-4 text-ink-secondary">{c.phone ?? '—'}</td>
                  <td className="p-4 text-ink-secondary">{new Date(c.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { getProductById, products } from '../data/products';
import { getCategory } from '../data/categories';
import { useCart } from '../context/CartContext';
import { useShop } from '../context/ShopContext';
import { formatCurrency, getBadgeStyle, getDerivedBadge, getDiscountPercent } from '../utils/format';
import { ProductImage } from '../components/common/ProductImage';
import { RatingStars } from '../components/common/RatingStars';
import { WishlistButton } from '../components/shopping/WishlistButton';
import { ProductCard } from '../components/products/ProductCard';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const { addToCart } = useCart();
  const { recordView, recentlyViewedIds, toggleCompare, isCompared } = useShop();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'shipping'>('specs');

  useEffect(() => {
    if (product) {
      recordView(product.id);
      setSelectedImage(0);
      setSelectedColor(product.colors?.[0]?.name);
      setSelectedSize(product.sizes?.[0]);
      setQuantity(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product?.id, recordView]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCat = products.filter((p) => p.category === product.category && p.id !== product.id);
    return sameCat.slice(0, 4);
  }, [product]);

  const recentProducts = useMemo(() => {
    return recentlyViewedIds
      .filter((rid) => rid !== product?.id)
      .map((rid) => getProductById(rid))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 4);
  }, [recentlyViewedIds, product?.id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-ink">Product not found</h1>
        <p className="mt-2 text-sm text-ink-secondary">
          We couldn't find that item in our catalog.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center rounded-full bg-[#7357FF] px-6 py-3 text-sm font-bold text-white"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const category = getCategory(product.category);
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const badge = getDerivedBadge(product);
  const compared = isCompared(product.id);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary mb-6 flex-wrap">
        <Link to="/" className="hover:text-[#7357FF]">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/shop" className="hover:text-[#7357FF]">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/shop?category=${category.slug}`} className="hover:text-[#7357FF]">
          {category.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-ink truncate max-w-[200px] sm:max-w-none">{product.name}</span>
      </nav>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-surface-muted shadow-sm">
            <ProductImage
              src={gallery[selectedImage] ?? product.image}
              alt={product.name}
              accentColor={category.accentColor}
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {badge && (
                <span className={`rounded-full px-3 py-1 text-xs font-bold shadow-sm ${getBadgeStyle(badge)}`}>
                  {badge}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded-full bg-[#FF7043] px-3 py-1 text-xs font-bold text-white shadow-sm">
                  Save {discount}%
                </span>
              )}
            </div>
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {gallery.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedImage === i
                      ? 'border-[#7357FF] scale-102'
                      : 'border-line opacity-75 hover:opacity-100'
                  }`}
                >
                  <ProductImage
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    accentColor={category.accentColor}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info panel */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <Link
                to={`/shop?category=${category.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                style={{ backgroundColor: `${category.accentColor}1C`, color: category.accentColor }}
              >
                {category.name}
              </Link>
              <span className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                {product.brand}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold leading-tight text-ink">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  product.inStock
                    ? 'bg-[#78DCC2]/25 text-[#147A63] dark:text-[#78DCC2]'
                    : 'bg-[#FF789A]/20 text-[#C93A62]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    product.inStock ? 'bg-[#25B897]' : 'bg-[#FF789A]'
                  }`}
                />
                {product.inStock ? `In Stock (${product.stockCount} left)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 pt-2 pb-4 border-b border-line">
            <span className="font-display text-4xl font-extrabold text-ink">
              {formatCurrency(product.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-lg text-ink-secondary line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
                <span className="rounded-full bg-[#FF7043]/15 px-3 py-1 text-xs font-bold text-[#FF7043]">
                  Save {formatCurrency(product.originalPrice - product.price)}
                </span>
              </>
            )}
          </div>

          <p className="text-base leading-relaxed text-ink-secondary">{product.description}</p>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <span className="block text-sm font-bold text-ink mb-2.5">
                Color: <span className="font-medium text-ink-secondary">{selectedColor}</span>
              </span>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                      selectedColor === c.name ? 'border-[#7357FF] scale-110' : 'border-transparent hover:border-line'
                    }`}
                  >
                    <span
                      className="h-7 w-7 rounded-full border border-black/15 flex items-center justify-center"
                      style={{ backgroundColor: c.hex }}
                    >
                      {selectedColor === c.name && (
                        <Check className="h-4 w-4 text-white drop-shadow" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <span className="block text-sm font-bold text-ink mb-2.5">Select Size</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-2xl border px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'border-[#7357FF] bg-[#7357FF] text-white shadow-sm'
                        : 'border-line bg-surface text-ink hover:border-[#7357FF]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-full border border-line bg-surface p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-muted cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-display text-base font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-muted cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() =>
                addToCart(product, quantity, {
                  color: selectedColor,
                  size: selectedSize,
                  openCart: true,
                })
              }
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full bg-[#7357FF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7357FF]/25 hover:bg-[#5E42F3] active:scale-[0.98] transition-all disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>

            <WishlistButton productId={product.id} size="md" />

            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              aria-label={compared ? 'Remove from comparison' : 'Add to compare'}
              className={`h-11 w-11 inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                compared
                  ? 'bg-[#FFD84D] border-[#FFD84D] text-[#22223B]'
                  : 'bg-surface border-line text-ink hover:border-[#7357FF] hover:text-[#7357FF]'
              }`}
            >
              <Scale className="h-5 w-5" />
            </button>
          </div>

          {/* Delivery highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {[
              { icon: Truck, title: 'Free Shipping', sub: 'Orders over $75', color: '#25B897' },
              { icon: RotateCcw, title: '30-Day Returns', sub: 'Easy demo policy', color: '#7357FF' },
              { icon: ShieldCheck, title: '2-Yr Warranty', sub: 'Quality promise', color: '#FF7043' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-surface-muted/45 p-3.5"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-ink">{item.title}</p>
                    <p className="text-[11px] text-ink-secondary">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Details tabs */}
          <div className="rounded-3xl border border-line bg-surface p-5">
            <div className="flex gap-2 border-b border-line pb-3 mb-4">
              {[
                { id: 'specs', label: 'Specifications' },
                { id: 'features', label: 'Highlights' },
                { id: 'shipping', label: 'Delivery Info' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as 'specs' | 'features' | 'shipping')}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === t.id
                      ? 'bg-[#22223B] dark:bg-[#7357FF] text-white'
                      : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === 'specs' && (
              <dl className="divide-y divide-line text-sm">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4 py-2.5">
                    <dt className="font-semibold text-ink-secondary">{key}</dt>
                    <dd className="font-bold text-ink text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {activeTab === 'features' && (
              <ul className="space-y-2.5 text-sm text-ink">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#78DCC2]/30 text-[#147A63] dark:text-[#78DCC2]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                <p>
                  <strong className="text-ink">Simulated Standard Delivery:</strong> 3–5 business days. Free on orders over $75.
                </p>
                <p>
                  <strong className="text-ink">Returns:</strong> Unopened or gently tried items can be returned within 30 days under our demo policy.
                </p>
                <p className="text-xs pt-1">
                  Note: NEXORA is a frontend-only showcase. No orders or payments are actually processed.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-20">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
            More from {category.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently viewed */}
      {recentProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

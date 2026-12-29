import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Scale, ShoppingBag, Star, Trash2, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';
import { getProductById, products } from '../data/products';
import { getCategory } from '../data/categories';
import { formatCurrency, getDiscountPercent } from '../utils/format';
import { ProductImage } from '../components/common/ProductImage';

export const Compare: React.FC = () => {
  const { compareIds, removeFromCompare, clearCompare, toggleCompare } = useShop();
  const { addToCart } = useCart();

  const items = useMemo(
    () =>
      compareIds
        .map((id) => getProductById(id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [compareIds]
  );

  const specKeys = useMemo(() => {
    const keys = new Set<string>();
    items.forEach((p) => Object.keys(p.specifications).forEach((k) => keys.add(k)));
    return Array.from(keys);
  }, [items]);

  const suggestions = useMemo(
    () => products.filter((p) => !compareIds.includes(p.id) && p.featured).slice(0, 4),
    [compareIds]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D]/40 px-3 py-1 text-xs font-bold text-[#7A5B00] dark:text-[#FFD84D] mb-2">
            <Scale className="h-3.5 w-3.5" />
            Smart Comparison
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Compare Products ({items.length}/3)
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Put up to three products side-by-side to compare price, ratings, features, and specs.
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-ink-secondary hover:text-[#FF7043] hover:border-[#FF7043] cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear All
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-[2.25rem] border border-line bg-surface p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFD84D]/35 text-[#22223B]">
            <Scale className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-ink">
            Pick products to compare
          </h2>
          <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
            Click the scale icon on any product card, or quickly add a featured pick below.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7357FF] px-6 py-3 text-sm font-bold text-white"
          >
            Browse Shop
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[2rem] border border-line bg-surface shadow-sm">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="w-44 p-5 align-bottom text-xs font-bold uppercase tracking-wider text-ink-secondary">
                  Product
                </th>
                {items.map((p) => {
                  const cat = getCategory(p.category);
                  return (
                    <th key={p.id} className="p-5 align-top border-l border-line w-1/4">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => removeFromCompare(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-surface border border-line text-ink-secondary hover:text-[#FF7043] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          to={`/product/${p.id}`}
                          className="block aspect-[4/3] overflow-hidden rounded-2xl bg-surface-muted mb-3"
                        >
                          <ProductImage
                            src={p.image}
                            alt={p.name}
                            accentColor={cat.accentColor}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider"
                          style={{ color: cat.accentColor }}
                        >
                          {cat.shortName}
                        </span>
                        <Link
                          to={`/product/${p.id}`}
                          className="mt-1 block font-display text-base font-bold text-ink hover:text-[#7357FF] line-clamp-2"
                        >
                          {p.name}
                        </Link>
                      </div>
                    </th>
                  );
                })}
                {items.length < 3 && (
                  <th className="p-5 align-middle border-l border-line text-center">
                    <Link
                      to="/shop"
                      className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line py-10 px-4 text-xs font-bold text-ink-secondary hover:border-[#7357FF] hover:text-[#7357FF] transition-colors"
                    >
                      <Plus className="h-6 w-6" />
                      Add product to compare
                    </Link>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-sm">
              <tr>
                <td className="p-4 font-bold text-ink-secondary bg-surface-muted/35">Price</td>
                {items.map((p) => {
                  const disc = getDiscountPercent(p.price, p.originalPrice);
                  return (
                    <td key={p.id} className="p-4 border-l border-line">
                      <span className="font-display text-xl font-extrabold text-ink">
                        {formatCurrency(p.price)}
                      </span>
                      {disc > 0 && (
                        <span className="ml-2 rounded-full bg-[#FF7043]/15 px-2 py-0.5 text-[10px] font-bold text-[#FF7043]">
                          -{disc}%
                        </span>
                      )}
                    </td>
                  );
                })}
                {items.length < 3 && <td className="p-4 border-l border-line" />}
              </tr>
              <tr>
                <td className="p-4 font-bold text-ink-secondary bg-surface-muted/35">Rating</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 border-l border-line">
                    <span className="inline-flex items-center gap-1 font-bold text-ink">
                      <Star className="h-4 w-4 fill-[#FFB800] text-[#FFB800]" />
                      {p.rating}
                    </span>
                    <span className="ml-1.5 text-xs text-ink-secondary">({p.reviewCount} reviews)</span>
                  </td>
                ))}
                {items.length < 3 && <td className="p-4 border-l border-line" />}
              </tr>
              <tr>
                <td className="p-4 font-bold text-ink-secondary bg-surface-muted/35">Brand</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 border-l border-line font-semibold text-ink">
                    {p.brand}
                  </td>
                ))}
                {items.length < 3 && <td className="p-4 border-l border-line" />}
              </tr>
              <tr>
                <td className="p-4 font-bold text-ink-secondary bg-surface-muted/35">Availability</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 border-l border-line">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        p.inStock
                          ? 'bg-[#78DCC2]/25 text-[#147A63] dark:text-[#78DCC2]'
                          : 'bg-[#FF789A]/20 text-[#C93A62]'
                      }`}
                    >
                      {p.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                ))}
                {items.length < 3 && <td className="p-4 border-l border-line" />}
              </tr>
              <tr>
                <td className="p-4 font-bold text-ink-secondary bg-surface-muted/35 align-top">
                  Key Features
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 border-l border-line align-top">
                    <ul className="space-y-1 text-xs text-ink-secondary list-disc pl-4">
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </td>
                ))}
                {items.length < 3 && <td className="p-4 border-l border-line" />}
              </tr>

              {specKeys.map((key) => (
                <tr key={key}>
                  <td className="p-4 font-bold text-ink-secondary bg-surface-muted/35">{key}</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-4 border-l border-line text-xs font-semibold text-ink">
                      {p.specifications[key] ?? '—'}
                    </td>
                  ))}
                  {items.length < 3 && <td className="p-4 border-l border-line" />}
                </tr>
              ))}

              <tr>
                <td className="p-4 bg-surface-muted/35" />
                {items.map((p) => (
                  <td key={p.id} className="p-4 border-l border-line">
                    <button
                      type="button"
                      disabled={!p.inStock}
                      onClick={() => addToCart(p, 1, { openCart: true })}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#7357FF] py-2.5 text-xs font-bold text-white hover:bg-[#5E42F3] disabled:opacity-40 cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                  </td>
                ))}
                {items.length < 3 && <td className="p-4 border-l border-line" />}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Quick add suggestions */}
      {items.length < 3 && suggestions.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-extrabold text-ink mb-4">
            Quick Add to Comparison
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {suggestions.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-14 w-14 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display text-xs font-bold text-ink truncate">{p.name}</p>
                  <p className="text-xs font-semibold text-ink-secondary">{formatCurrency(p.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCompare(p.id)}
                  className="rounded-full bg-[#FFD84D] px-3 py-1.5 text-[11px] font-bold text-[#22223B] hover:bg-[#ffe170] cursor-pointer shrink-0"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

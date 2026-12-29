import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Eye, Search, Wallet } from 'lucide-react';
import { getProductById, products } from '../../data/products';
import { categories } from '../../data/categories';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../products/ProductCard';
import { formatCurrency } from '../../utils/format';

const POPULAR_SEARCHES = [
  'Wireless Headphones',
  'Smartwatch',
  'Sneakers',
  'Espresso Machine',
  'Mechanical Keyboard',
  'Yoga Mat',
  'Matcha Set',
  'Dot-Grid Journal',
];

const BUDGET_PRESETS = [35, 60, 100, 150, 250];

export const SmartDiscovery: React.FC = () => {
  const { recentlyViewedIds } = useShop();
  const [maxBudget, setMaxBudget] = useState(60);

  const bestRated = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
        .slice(0, 4),
    []
  );

  const budgetPicks = useMemo(
    () =>
      products
        .filter((p) => p.price <= maxBudget && p.inStock)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4),
    [maxBudget]
  );

  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => getProductById(id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 4),
    [recentlyViewedIds]
  );

  return (
    <section className="py-14 sm:py-18 bg-surface-muted/50 border-y border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Heading + popular searches + trending categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D]/35 px-3 py-1 text-xs font-bold text-[#7A5B00] dark:text-[#FFD84D] mb-2">
              <Compass className="h-3.5 w-3.5" />
              Smart Discovery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Find Your Next Favorite.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Jump straight to trending searches, explore by budget, revisit items you checked out, or browse our highest-rated gems.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-3xl border border-line bg-surface p-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-secondary mb-3">
                <Search className="h-3.5 w-3.5 text-[#7357FF]" />
                Popular Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((term) => (
                  <Link
                    key={term}
                    to={`/shop?q=${encodeURIComponent(term)}`}
                    className="rounded-full bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink hover:bg-[#7357FF] hover:text-white transition-colors"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-surface p-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-secondary mb-3">
                <Award className="h-3.5 w-3.5 text-[#FF7043]" />
                Trending Categories
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.slice(0, 6).map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/shop?category=${cat.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:border-[#7357FF] transition-colors"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.accentColor }}
                    />
                    {cat.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Budget-friendly Discovery */}
        <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#157A63] dark:text-[#78DCC2]">
                <Wallet className="h-4 w-4" />
                Budget Discovery
              </span>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-ink">
                Great Finds Under{' '}
                <span className="text-[#7357FF]">{formatCurrency(maxBudget)}</span>
              </h3>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex flex-wrap gap-1.5">
                {BUDGET_PRESETS.map((price) => (
                  <button
                    key={price}
                    type="button"
                    onClick={() => setMaxBudget(price)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      maxBudget === price
                        ? 'bg-[#7357FF] text-white'
                        : 'bg-surface-muted text-ink-secondary hover:text-ink'
                    }`}
                  >
                    Under ${price}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 min-w-[160px]">
                <input
                  type="range"
                  min={25}
                  max={350}
                  step={5}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  aria-label="Maximum budget"
                  className="nx-range w-full"
                />
              </div>
            </div>
          </div>

          {budgetPicks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {budgetPicks.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink-secondary py-6 text-center">
              No in-stock items under {formatCurrency(maxBudget)}. Slide slightly higher to discover matches.
            </p>
          )}

          <div className="mt-6 text-right">
            <Link
              to={`/shop?maxPrice=${maxBudget}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7357FF] hover:underline"
            >
              See all products under {formatCurrency(maxBudget)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Best-rated products */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl font-extrabold text-ink flex items-center gap-2">
              <Award className="h-5 w-5 text-[#FFB800]" />
              Best-Rated Picks
            </h3>
            <Link
              to="/shop?sort=rating"
              className="text-sm font-bold text-[#7357FF] hover:underline inline-flex items-center gap-1"
            >
              Explore top rated
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestRated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Recently viewed */}
        {recentlyViewed.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-2xl font-extrabold text-ink flex items-center gap-2">
                <Eye className="h-5 w-5 text-[#7357FF]" />
                Recently Viewed
              </h3>
              <span className="text-xs font-medium text-ink-secondary">Stored locally on your device</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recentlyViewed.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

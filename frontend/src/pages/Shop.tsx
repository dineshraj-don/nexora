import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { allBrands, collections, products } from '../data/products';
import { categories, getCategory } from '../data/categories';
import type { CategorySlug, SortOption } from '../types';
import { formatCurrency, getDiscountPercent } from '../utils/format';
import { ProductCard } from '../components/products/ProductCard';

const PAGE_SIZE = 12;
const MAX_PRICE_LIMIT = 800;

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>(() => {
    const c = searchParams.get('category');
    return c ? [c as CategorySlug] : [];
  });
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(() => {
    const mp = Number(searchParams.get('maxPrice'));
    return mp > 0 ? Math.min(mp, MAX_PRICE_LIMIT) : MAX_PRICE_LIMIT;
  });
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyDiscount, setOnlyDiscount] = useState(searchParams.get('deal') === 'true');
  const [onlyNew, setOnlyNew] = useState(searchParams.get('new') === 'true');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [activeCollection, setActiveCollection] = useState<string | null>(
    searchParams.get('collection')
  );
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'featured'
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync incoming URL params when user navigates from Navbar / Homepage links
  useEffect(() => {
    const c = searchParams.get('category');
    setSelectedCategories(c ? [c as CategorySlug] : []);
    setQuery(searchParams.get('q') ?? '');
    setOnlyDiscount(searchParams.get('deal') === 'true');
    setOnlyNew(searchParams.get('new') === 'true');
    setActiveCollection(searchParams.get('collection'));
    const mp = Number(searchParams.get('maxPrice'));
    setMaxPrice(mp > 0 ? Math.min(mp, MAX_PRICE_LIMIT) : MAX_PRICE_LIMIT);
    const s = searchParams.get('sort') as SortOption | null;
    if (s) setSortBy(s);
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const toggleCategory = (slug: CategorySlug) => {
    setActiveCollection(null);
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
    setVisibleCount(PAGE_SIZE);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((item) => item !== brand) : [...prev, brand]
    );
    setVisibleCount(PAGE_SIZE);
  };

  const clearAllFilters = () => {
    setQuery('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(MAX_PRICE_LIMIT);
    setMinRating(0);
    setOnlyDiscount(false);
    setOnlyNew(false);
    setOnlyInStock(false);
    setActiveCollection(null);
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  const activeCollectionObj = useMemo(
    () => (activeCollection ? collections.find((c) => c.slug === activeCollection) : undefined),
    [activeCollection]
  );

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    const list = products.filter((p) => {
      if (activeCollectionObj && !activeCollectionObj.productIds.includes(p.id)) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.price > maxPrice) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (onlyDiscount && !p.isDeal && getDiscountPercent(p.price, p.originalPrice) < 20)
        return false;
      if (onlyNew && !p.newArrival) return false;
      if (onlyInStock && !p.inStock) return false;

      if (trimmed) {
        const catName = getCategory(p.category).name.toLowerCase();
        const hit =
          p.name.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          catName.includes(trimmed) ||
          p.tags.some((t) => t.toLowerCase().includes(trimmed));
        if (!hit) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.reviewCount - a.reviewCount;
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        case 'newest':
          return b.createdAt.localeCompare(a.createdAt);
        case 'featured':
        default:
          return Number(b.featured) - Number(a.featured) || Number(b.trending) - Number(a.trending);
      }
    });
  }, [
    query,
    selectedCategories,
    selectedBrands,
    maxPrice,
    minRating,
    onlyDiscount,
    onlyNew,
    onlyInStock,
    activeCollectionObj,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    (maxPrice < MAX_PRICE_LIMIT ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (onlyDiscount ? 1 : 0) +
    (onlyNew ? 1 : 0) +
    (onlyInStock ? 1 : 0) +
    (activeCollectionObj ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const renderFilterSidebarContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-display text-sm font-bold text-ink mb-3">Categories</h3>
        <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
          {categories.map((cat) => {
            const checked = selectedCategories.includes(cat.slug);
            return (
              <label
                key={cat.slug}
                className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-sm cursor-pointer hover:bg-surface-muted transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat.slug)}
                    className="h-4 w-4 rounded accent-[#7357FF]"
                  />
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: cat.accentColor }}
                  />
                  <span className={`truncate ${checked ? 'font-bold text-ink' : 'text-ink-secondary'}`}>
                    {cat.shortName}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price range */}
      <div className="pt-4 border-t border-line">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-sm font-bold text-ink">Max Price</h3>
          <span className="rounded-full bg-[#7357FF]/12 px-2.5 py-0.5 text-xs font-bold text-[#7357FF]">
            {maxPrice >= MAX_PRICE_LIMIT ? 'Any' : formatCurrency(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={25}
          max={MAX_PRICE_LIMIT}
          step={15}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setVisibleCount(PAGE_SIZE);
          }}
          className="nx-range w-full"
        />
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {[50, 100, 200, MAX_PRICE_LIMIT].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setMaxPrice(p)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                maxPrice === p
                  ? 'bg-[#7357FF] text-white'
                  : 'bg-surface-muted text-ink-secondary hover:text-ink'
              }`}
            >
              {p >= MAX_PRICE_LIMIT ? 'All' : `≤ $${p}`}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="pt-4 border-t border-line">
        <h3 className="font-display text-sm font-bold text-ink mb-3">Minimum Rating</h3>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4.5, 4.7, 4.8, 4.9].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(r)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                minRating === r
                  ? 'bg-[#FFD84D] text-[#22223B]'
                  : 'bg-surface-muted text-ink-secondary hover:text-ink'
              }`}
            >
              {r === 0 ? (
                'All'
              ) : (
                <>
                  <Star className="h-3 w-3 fill-current" />
                  {r}+
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Toggles */}
      <div className="pt-4 border-t border-line space-y-2.5">
        <h3 className="font-display text-sm font-bold text-ink">Highlights</h3>
        {[
          { label: 'On Sale / Deals', checked: onlyDiscount, set: setOnlyDiscount },
          { label: 'New Arrivals Only', checked: onlyNew, set: setOnlyNew },
          { label: 'In Stock Only', checked: onlyInStock, set: setOnlyInStock },
        ].map((item) => (
          <label key={item.label} className="flex items-center gap-2.5 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={(e) => {
                item.set(e.target.checked);
                setVisibleCount(PAGE_SIZE);
              }}
              className="h-4 w-4 rounded accent-[#7357FF]"
            />
            <span className="text-ink-secondary font-medium">{item.label}</span>
          </label>
        ))}
      </div>

      {/* Brands */}
      <div className="pt-4 border-t border-line">
        <h3 className="font-display text-sm font-bold text-ink mb-3">Brands</h3>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {allBrands.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center gap-2.5 rounded-xl px-2 py-1 text-xs cursor-pointer hover:bg-surface-muted"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand)}
                  className="h-3.5 w-3.5 rounded accent-[#7357FF]"
                />
                <span className={checked ? 'font-bold text-ink' : 'text-ink-secondary'}>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full rounded-full border border-line bg-surface-muted py-2.5 text-xs font-bold text-ink hover:border-[#FF7043] hover:text-[#FF7043] transition-colors cursor-pointer"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header banner */}
      <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8 mb-8 shadow-xs flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#7357FF]/12 px-3 py-1 text-xs font-bold text-[#7357FF] mb-2">
            {activeCollectionObj
              ? `Collection · ${activeCollectionObj.tag}`
              : onlyDiscount
              ? 'Special Offers'
              : onlyNew
              ? 'Just Dropped'
              : 'All Products'}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            {activeCollectionObj
              ? activeCollectionObj.title
              : selectedCategories.length === 1
              ? getCategory(selectedCategories[0]).name
              : onlyDiscount
              ? 'Deals & Great Value'
              : onlyNew
              ? 'New Arrivals'
              : 'Shop Everything'}
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Showing <strong className="text-ink">{filteredProducts.length}</strong> of {products.length} curated products
          </p>
        </div>

        {/* Inline search bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Filter by name, brand, tag..."
            className="w-full rounded-full border border-line bg-surface-muted/55 pl-10 pr-9 py-2.5 text-sm font-medium text-ink placeholder:text-ink-secondary/75 outline-none focus:border-[#7357FF] focus:bg-surface transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-secondary hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 rounded-3xl border border-line bg-surface p-5 shadow-xs">
          {renderFilterSidebarContent()}
        </aside>

        {/* Main product area */}
        <div className="lg:col-span-9">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-ink cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-[#7357FF] px-1.5 py-0.5 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#FF7043] hover:underline cursor-pointer"
                >
                  Clear all ({activeFilterCount})
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink-secondary">
                <span className="hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-bold text-ink outline-none focus:border-[#7357FF] cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="popularity">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </label>

              <div className="hidden sm:inline-flex items-center rounded-full border border-line bg-surface p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-[#7357FF] text-white' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-[#7357FF] text-white' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {activeCollectionObj && (
                <button
                  type="button"
                  onClick={() => setActiveCollection(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#7357FF] px-3 py-1 text-xs font-bold text-white cursor-pointer"
                >
                  {activeCollectionObj.title}
                  <X className="h-3 w-3" />
                </button>
              )}
              {selectedCategories.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => toggleCategory(slug)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-line px-3 py-1 text-xs font-semibold text-ink cursor-pointer hover:border-[#FF7043]"
                >
                  {getCategory(slug).shortName}
                  <X className="h-3 w-3" />
                </button>
              ))}
              {selectedBrands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => toggleBrand(brand)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-line px-3 py-1 text-xs font-semibold text-ink cursor-pointer hover:border-[#FF7043]"
                >
                  {brand}
                  <X className="h-3 w-3" />
                </button>
              ))}
              {maxPrice < MAX_PRICE_LIMIT && (
                <button
                  type="button"
                  onClick={() => setMaxPrice(MAX_PRICE_LIMIT)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-line px-3 py-1 text-xs font-semibold text-ink cursor-pointer"
                >
                  Max {formatCurrency(maxPrice)}
                  <X className="h-3 w-3" />
                </button>
              )}
              {minRating > 0 && (
                <button
                  type="button"
                  onClick={() => setMinRating(0)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D]/40 px-3 py-1 text-xs font-bold text-ink cursor-pointer"
                >
                  {minRating}+ stars
                  <X className="h-3 w-3" />
                </button>
              )}
              {onlyDiscount && (
                <button
                  type="button"
                  onClick={() => setOnlyDiscount(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7043]/15 px-3 py-1 text-xs font-bold text-[#FF7043] cursor-pointer"
                >
                  On Sale
                  <X className="h-3 w-3" />
                </button>
              )}
              {onlyNew && (
                <button
                  type="button"
                  onClick={() => setOnlyNew(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#7357FF]/15 px-3 py-1 text-xs font-bold text-[#7357FF] cursor-pointer"
                >
                  New Arrivals
                  <X className="h-3 w-3" />
                </button>
              )}
              {onlyInStock && (
                <button
                  type="button"
                  onClick={() => setOnlyInStock(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#78DCC2]/25 px-3 py-1 text-xs font-bold text-[#147A63] dark:text-[#78DCC2] cursor-pointer"
                >
                  In Stock
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}

          {/* Results */}
          {visibleProducts.length === 0 ? (
            <div className="rounded-[2rem] border border-line bg-surface p-12 text-center">
              <h3 className="font-display text-2xl font-bold text-ink">No matching products</h3>
              <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
                Try relaxing a price filter, removing a category tag, or clearing your search query.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 rounded-full bg-[#7357FF] px-6 py-3 text-sm font-bold text-white cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} variant="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} variant="list" />
              ))}
            </div>
          )}

          {/* Load more */}
          {visibleCount < filteredProducts.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="inline-flex items-center gap-2 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-8 py-3.5 text-sm font-bold text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                Load More ({filteredProducts.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[95] lg:hidden flex justify-end" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-[#16162A]/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col bg-surface border-l border-line shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-line">
                <h2 className="font-display text-lg font-bold text-ink">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-muted cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-5">
                {renderFilterSidebarContent()}
              </div>
              <div className="border-t border-line p-4">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full rounded-full bg-[#7357FF] py-3 text-sm font-bold text-white cursor-pointer"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

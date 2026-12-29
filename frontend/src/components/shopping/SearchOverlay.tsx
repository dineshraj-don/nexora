import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Clock, Search, Trash2, TrendingUp, X } from 'lucide-react';
import { products } from '../../data/products';
import { categories, getCategory } from '../../data/categories';
import { useShop } from '../../context/ShopContext';
import { formatCurrency } from '../../utils/format';
import { ProductImage } from '../common/ProductImage';

const POPULAR_TERMS = ['Headphones', 'Mechanical Keyboard', 'Espresso', 'Sneakers', 'Backpack', 'Matcha', 'Yoga Mat', 'Ceramic Lamp'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch, recentSearches, addSearchHistory, clearSearchHistory, recordView } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSearchOpen, closeSearch]);

  const trimmed = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!trimmed) return [];
    return products.filter((p) => {
      const catName = getCategory(p.category).name.toLowerCase();
      return (
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        catName.includes(trimmed) ||
        p.tags.some((t) => t.toLowerCase().includes(trimmed))
      );
    });
  }, [trimmed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    addSearchHistory(query.trim());
    closeSearch();
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  const applyTerm = (term: string) => {
    setQuery(term);
    addSearchHistory(term);
    inputRef.current?.focus();
  };

  const goToProduct = (id: string) => {
    if (query.trim()) addSearchHistory(query.trim());
    recordView(id);
    closeSearch();
    navigate(`/product/${id}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-start justify-center pt-14 sm:pt-20 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search NEXORA"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="absolute inset-0 bg-[#16162A]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-[2rem] bg-surface border border-line shadow-2xl overflow-hidden"
          >
            {/* Search input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-line">
              <Search className="h-5 w-5 text-[#7357FF] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, categories, brands, or tags..."
                className="flex-1 bg-transparent text-base font-medium text-ink placeholder:text-ink-secondary/70 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-full p-1.5 text-ink-secondary hover:bg-surface-muted transition-colors cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                className="rounded-full border border-line px-2.5 py-1 text-[11px] font-bold text-ink-secondary hover:text-ink cursor-pointer"
              >
                ESC
              </button>
            </form>

            {/* Body */}
            <div className="max-h-[65vh] overflow-y-auto p-5">
              {!trimmed ? (
                <div className="space-y-6">
                  {recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-secondary">
                          <Clock className="h-3.5 w-3.5" />
                          Recent Searches
                        </span>
                        <button
                          type="button"
                          onClick={clearSearchHistory}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink-secondary hover:text-[#FF7043] cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                          Clear
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => applyTerm(term)}
                            className="rounded-full border border-line bg-surface-muted/70 px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-secondary mb-2.5">
                      <TrendingUp className="h-3.5 w-3.5 text-[#FF7043]" />
                      Popular Searches
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_TERMS.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => applyTerm(term)}
                          className="rounded-full bg-[#7357FF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#7357FF] hover:bg-[#7357FF] hover:text-white transition-colors cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-ink-secondary mb-2.5">
                      Browse Categories
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {categories.slice(0, 6).map((cat) => (
                        <button
                          key={cat.slug}
                          type="button"
                          onClick={() => {
                            closeSearch();
                            navigate(`/shop?category=${cat.slug}`);
                          }}
                          className="flex items-center gap-2 rounded-xl border border-line p-2.5 text-left hover:border-[#7357FF] transition-colors cursor-pointer"
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: cat.accentColor }}
                          />
                          <span className="text-xs font-semibold text-ink truncate">
                            {cat.shortName}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : matches.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-display text-lg font-bold text-ink">
                    No results for "{query}"
                  </p>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Try another keyword like "camera", "lamp", "hoodie", or "matcha".
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-4 rounded-full bg-[#7357FF] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-ink-secondary">
                      Found <span className="text-ink">{matches.length}</span> matching{' '}
                      {matches.length === 1 ? 'product' : 'products'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        addSearchHistory(query.trim());
                        closeSearch();
                        navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#7357FF] hover:underline cursor-pointer"
                    >
                      View all in Shop
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    {matches.slice(0, 7).map((product) => {
                      const cat = getCategory(product.category);
                      return (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => goToProduct(product.id)}
                          className="w-full flex items-center gap-3.5 rounded-2xl p-2.5 text-left hover:bg-surface-muted transition-colors cursor-pointer"
                        >
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-muted">
                            <ProductImage
                              src={product.image}
                              alt={product.name}
                              accentColor={cat.accentColor}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-display text-sm font-bold text-ink truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-ink-secondary truncate">
                              <span style={{ color: cat.accentColor }} className="font-semibold">
                                {cat.shortName}
                              </span>{' '}
                              · {product.brand}
                            </p>
                          </div>
                          <span className="font-display text-sm font-extrabold text-ink shrink-0">
                            {formatCurrency(product.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

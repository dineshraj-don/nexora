import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FolderPlus,
  Heart,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import { getCategory } from '../data/categories';
import { formatCurrency } from '../utils/format';
import { ProductImage } from '../components/common/ProductImage';

const COLLECTION_COLORS = ['#7357FF', '#FF789A', '#FF7043', '#25B897', '#E5AE00', '#3B82F6'];

export const Wishlist: React.FC = () => {
  const {
    wishlistIds,
    wishlistCollections,
    removeFromWishlist,
    createCollection,
    deleteCollection,
    toggleProductInCollection,
  } = useWishlist();
  const { addToCart } = useCart();

  const [selectedColId, setSelectedColId] = useState<string>('all');
  const [newColName, setNewColName] = useState('');
  const [newColColor, setNewColColor] = useState(COLLECTION_COLORS[0]);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const visibleIds = useMemo(() => {
    if (selectedColId === 'all') return wishlistIds;
    const col = wishlistCollections.find((c) => c.id === selectedColId);
    return col ? col.productIds.filter((id) => wishlistIds.includes(id)) : wishlistIds;
  }, [selectedColId, wishlistIds, wishlistCollections]);

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    createCollection(newColName, newColColor);
    setNewColName('');
    setShowCreateForm(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF789A]/18 px-3 py-1 text-xs font-bold text-[#C93A62] dark:text-[#FF789A] mb-2">
            <Heart className="h-3.5 w-3.5 fill-current" />
            Saved Locally
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Your Wishlist & Collections
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Save favorites and organize them into custom shopping collections stored in your browser.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-5 py-2.5 text-sm font-bold text-white hover:opacity-90 transition-opacity cursor-pointer"
        >
          <FolderPlus className="h-4 w-4" />
          New Collection
        </button>
      </div>

      {/* Create collection form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateCollection}
          className="mb-8 rounded-3xl border border-line bg-surface p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shadow-sm"
        >
          <input
            type="text"
            value={newColName}
            onChange={(e) => setNewColName(e.target.value)}
            placeholder="Collection name (e.g., Summer Trip, Room Refresh)..."
            className="flex-1 rounded-full border border-line bg-surface-muted/50 px-4 py-2.5 text-sm font-medium outline-none focus:border-[#7357FF]"
          />
          <div className="flex items-center gap-2">
            {COLLECTION_COLORS.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setNewColColor(hex)}
                aria-label={`Select color ${hex}`}
                className={`h-7 w-7 rounded-full border-2 transition-transform cursor-pointer ${
                  newColColor === hex ? 'border-ink scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <button
            type="submit"
            className="rounded-full bg-[#7357FF] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
          >
            Create
          </button>
        </form>
      )}

      {/* Collection filter pills */}
      <div className="flex flex-wrap items-center gap-2 mb-7">
        <button
          type="button"
          onClick={() => setSelectedColId('all')}
          className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
            selectedColId === 'all'
              ? 'bg-[#22223B] dark:bg-[#7357FF] text-white'
              : 'bg-surface border border-line text-ink hover:border-[#7357FF]'
          }`}
        >
          All Saved ({wishlistIds.length})
        </button>

        {wishlistCollections.map((col) => {
          const colCount = col.productIds.filter((id) => wishlistIds.includes(id)).length;
          const active = selectedColId === col.id;
          return (
            <div key={col.id} className="inline-flex items-center rounded-full border border-line bg-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setSelectedColId(col.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-ink hover:bg-surface-muted'
                }`}
                style={active ? { backgroundColor: col.color } : undefined}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: active ? '#FFFFFF' : col.color }}
                />
                {col.name} ({colCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  if (selectedColId === col.id) setSelectedColId('all');
                  deleteCollection(col.id);
                }}
                aria-label={`Delete ${col.name}`}
                className="px-2 py-2 text-ink-secondary hover:text-[#FF7043] border-l border-line cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {wishlistIds.length === 0 ? (
        <div className="rounded-[2.25rem] border border-line bg-surface p-12 sm:p-16 text-center">
          <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-3xl bg-[#FF789A]/15 text-[#FF789A]">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">
            Your wishlist is waiting for favorites
          </h2>
          <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
            Tap the heart icon on any product card to save it here and group items into custom collections.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#7357FF] px-7 py-3.5 text-sm font-bold text-white"
          >
            Discover Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : visibleIds.length === 0 ? (
        <div className="rounded-3xl border border-line bg-surface p-10 text-center">
          <p className="font-display text-lg font-bold text-ink">
            No items in this collection yet.
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            Switch to "All Saved" and assign items using the collection tags below each card.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleIds.map((pid) => {
            const product = getProductById(pid);
            if (!product) return null;
            const cat = getCategory(product.category);
            return (
              <div key={pid} className="nx-card flex flex-col rounded-3xl p-4">
                <Link
                  to={`/product/${product.id}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-muted mb-3.5"
                >
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    accentColor={cat.accentColor}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <span
                  className="text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: cat.accentColor }}
                >
                  {cat.shortName} · {product.brand}
                </span>
                <Link
                  to={`/product/${product.id}`}
                  className="mt-1 font-display text-lg font-bold text-ink hover:text-[#7357FF] line-clamp-1"
                >
                  {product.name}
                </Link>
                <span className="mt-1 font-display text-xl font-extrabold text-ink">
                  {formatCurrency(product.price)}
                </span>

                {/* Collection assignment chips */}
                {wishlistCollections.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-line">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-ink-secondary mb-1.5">
                      Add to Collection
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {wishlistCollections.map((col) => {
                        const included = col.productIds.includes(pid);
                        return (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() => toggleProductInCollection(col.id, pid)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                              included
                                ? 'text-white'
                                : 'bg-surface-muted text-ink-secondary hover:text-ink'
                            }`}
                            style={included ? { backgroundColor: col.color } : undefined}
                          >
                            {included ? '✓ ' : '+ '}
                            {col.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-line flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!product.inStock}
                    onClick={() => {
                      addToCart(product, 1, { openCart: true });
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#22223B] dark:bg-[#7357FF] py-2.5 text-xs font-bold text-white hover:opacity-90 disabled:opacity-40 cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(pid)}
                    aria-label="Remove from wishlist"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-secondary hover:border-[#FF7043] hover:text-[#FF7043] transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

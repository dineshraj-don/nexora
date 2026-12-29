import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Scale, ShoppingBag } from 'lucide-react';
import type { Product } from '../../types';
import { getCategory } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useShop } from '../../context/ShopContext';
import { formatCurrency, getBadgeStyle, getDerivedBadge, getDiscountPercent } from '../../utils/format';
import { ProductImage } from '../common/ProductImage';
import { RatingStars } from '../common/RatingStars';
import { WishlistButton } from '../shopping/WishlistButton';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'grid' }) => {
  const category = getCategory(product.category);
  const { addToCart } = useCart();
  const { openQuickView, toggleCompare, isCompared, recordView } = useShop();

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const badge = getDerivedBadge(product);
  const compared = isCompared(product.id);

  if (variant === 'list') {
    return (
      <article className="nx-card nx-card-hover group flex flex-col sm:flex-row gap-5 rounded-3xl p-4 sm:p-5">
        <Link
          to={`/product/${product.id}`}
          onClick={() => recordView(product.id)}
          className="relative sm:w-56 shrink-0 aspect-[4/3] sm:aspect-square overflow-hidden rounded-2xl bg-surface-muted"
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            accentColor={category.accentColor}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {badge && (
            <span
              className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-sm ${getBadgeStyle(
                badge
              )}`}
            >
              {badge}
            </span>
          )}
          {!product.inStock && (
            <span className="absolute inset-0 flex items-center justify-center bg-navy/55 backdrop-blur-[2px]">
              <span className="rounded-full bg-surface px-3 py-1 text-xs font-bold text-ink">
                Out of Stock
              </span>
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: category.accentColor }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: category.accentColor }}
                />
                {category.name}
              </span>
              <span className="text-xs font-medium text-ink-secondary">{product.brand}</span>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={() => recordView(product.id)}
              className="mt-1.5 block font-display text-xl font-bold text-ink hover:text-[#7357FF] transition-colors"
            >
              {product.name}
            </Link>
            <p className="mt-1.5 text-sm text-ink-secondary line-clamp-2 max-w-2xl">
              {product.description}
            </p>
            <div className="mt-3">
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-line">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-extrabold text-ink">
                {formatCurrency(product.price)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-sm text-ink-secondary line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <span className="rounded-full bg-[#FF7043]/15 px-2 py-0.5 text-xs font-bold text-[#FF7043]">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <WishlistButton productId={product.id} />
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                aria-label={compared ? 'Remove from comparison' : 'Compare product'}
                className={`h-9 w-9 inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  compared
                    ? 'bg-[#7357FF] border-[#7357FF] text-white'
                    : 'bg-surface border-line text-ink hover:border-[#7357FF] hover:text-[#7357FF]'
                }`}
              >
                <Scale className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => openQuickView(product.id)}
                aria-label="Quick view"
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors cursor-pointer"
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => addToCart(product, 1)}
                className="inline-flex items-center gap-2 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ShoppingBag className="h-4 w-4" />
                {product.inStock ? 'Add to Cart' : 'Sold Out'}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="nx-card nx-card-hover group flex h-full flex-col rounded-3xl p-3">
      {/* Media frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-muted">
        <Link
          to={`/product/${product.id}`}
          onClick={() => recordView(product.id)}
          className="block h-full w-full"
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            accentColor={category.accentColor}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5 pointer-events-none">
          {badge && (
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-sm ${getBadgeStyle(
                badge
              )}`}
            >
              {badge}
            </span>
          )}
          {discount >= 15 && (
            <span className="rounded-full bg-[#22223B] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              -{discount}%
            </span>
          )}
        </div>

        {/* Floating actions */}
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-2">
          <WishlistButton productId={product.id} />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product.id);
            }}
            aria-label="Quick view"
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-line bg-surface/95 text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-all sm:opacity-0 sm:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            aria-label={compared ? 'Remove from comparison' : 'Compare product'}
            className={`h-9 w-9 inline-flex items-center justify-center rounded-full border transition-all cursor-pointer ${
              compared
                ? 'bg-[#7357FF] border-[#7357FF] text-white opacity-100 translate-x-0'
                : 'border-line bg-surface/95 text-ink hover:border-[#7357FF] hover:text-[#7357FF] sm:opacity-0 sm:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
            }`}
          >
            <Scale className="h-4 w-4" />
          </button>
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#22223B]/50 backdrop-blur-[2px] pointer-events-none">
            <span className="rounded-full bg-surface px-3.5 py-1.5 text-xs font-bold text-ink shadow-md">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-1.5 pt-3.5 pb-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider truncate"
            style={{ color: category.accentColor }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full shrink-0"
              style={{ backgroundColor: category.accentColor }}
            />
            {category.shortName}
          </span>
          <span className="text-[11px] font-medium text-ink-secondary truncate">{product.brand}</span>
        </div>

        <Link
          to={`/product/${product.id}`}
          onClick={() => recordView(product.id)}
          className="mt-1.5 font-display text-base font-bold leading-snug text-ink line-clamp-2 hover:text-[#7357FF] transition-colors min-h-[2.6rem]"
        >
          {product.name}
        </Link>

        <div className="mt-2">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="font-display text-xl font-extrabold text-ink">
              {formatCurrency(product.price)}
            </span>
            {discount > 0 && (
              <span className="text-xs text-ink-secondary line-through truncate">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#22223B] dark:bg-[#7357FF] text-white hover:bg-[#7357FF] dark:hover:bg-[#8A73FF] active:scale-90 transition-all shadow-sm disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

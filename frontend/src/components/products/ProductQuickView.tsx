import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { getProductById } from '../../data/products';
import { getCategory } from '../../data/categories';
import { useShop } from '../../context/ShopContext';
import { useCart } from '../../context/CartContext';
import { formatCurrency, getDiscountPercent } from '../../utils/format';
import { ProductImage } from '../common/ProductImage';
import { RatingStars } from '../common/RatingStars';
import { WishlistButton } from '../shopping/WishlistButton';

export const ProductQuickView: React.FC = () => {
  const { quickViewProductId, closeQuickView } = useShop();
  const { addToCart } = useCart();

  const product = quickViewProductId ? getProductById(quickViewProductId) : undefined;
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedColor(product.colors?.[0]?.name);
      setSelectedSize(product.sizes?.[0]);
    }
  }, [product]);

  useEffect(() => {
    if (!quickViewProductId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [quickViewProductId, closeQuickView]);

  const category = product ? getCategory(product.category) : undefined;
  const discount = product ? getDiscountPercent(product.price, product.originalPrice) : 0;

  return (
    <AnimatePresence>
      {product && category && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view for ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeQuickView}
            className="absolute inset-0 bg-[#16162A]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-surface border border-line shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 border border-line text-ink hover:bg-surface-muted transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-square md:aspect-auto bg-surface-muted overflow-hidden md:rounded-l-[2rem]">
              <ProductImage
                src={product.image}
                alt={product.name}
                accentColor={category.accentColor}
                className="h-full w-full object-cover"
              />
              {discount > 0 && (
                <span className="absolute left-4 top-4 rounded-full bg-[#FF7043] px-3 py-1 text-xs font-bold text-white shadow-sm">
                  Save {discount}%
                </span>
              )}
            </div>

            <div className="flex flex-col p-6 sm:p-7">
              <span
                className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                style={{ backgroundColor: `${category.accentColor}1C`, color: category.accentColor }}
              >
                {category.name}
              </span>

              <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-ink">
                {product.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-ink-secondary">by {product.brand}</p>

              <div className="mt-2.5">
                <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-extrabold text-ink">
                  {formatCurrency(product.price)}
                </span>
                {discount > 0 && (
                  <span className="text-base text-ink-secondary line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{product.description}</p>

              {product.colors && product.colors.length > 0 && (
                <div className="mt-4">
                  <span className="text-xs font-semibold text-ink">
                    Color: <span className="text-ink-secondary font-normal">{selectedColor}</span>
                  </span>
                  <div className="mt-2 flex items-center gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        aria-label={c.name}
                        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-transform cursor-pointer ${
                          selectedColor === c.name ? 'border-[#7357FF] scale-110' : 'border-transparent'
                        }`}
                      >
                        <span
                          className="h-5 w-5 rounded-full border border-black/10 flex items-center justify-center"
                          style={{ backgroundColor: c.hex }}
                        >
                          {selectedColor === c.name && (
                            <Check className="h-3 w-3 text-white drop-shadow" />
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-4">
                  <span className="text-xs font-semibold text-ink">Size</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          selectedSize === size
                            ? 'border-[#7357FF] bg-[#7357FF] text-white'
                            : 'border-line bg-surface-muted/60 text-ink hover:border-[#7357FF]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-line bg-surface-muted/50 p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => {
                    addToCart(product, quantity, {
                      color: selectedColor,
                      size: selectedSize,
                      openCart: true,
                    });
                    closeQuickView();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#7357FF] px-5 py-3 text-sm font-bold text-white hover:bg-[#5E42F3] active:scale-[0.98] transition-all disabled:opacity-40 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>

                <WishlistButton productId={product.id} size="md" />
              </div>

              <Link
                to={`/product/${product.id}`}
                onClick={closeQuickView}
                className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#7357FF] hover:underline"
              >
                View full product details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

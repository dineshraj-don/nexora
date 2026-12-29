import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

interface WishlistButtonProps {
  productId: string;
  className?: string;
  size?: 'sm' | 'md';
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({
  productId,
  className = '',
  size = 'sm',
}) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const active = isWishlisted(productId);

  const dims = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const iconDims = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(productId);
      }}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`${dims} inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
        active
          ? 'bg-[#FF789A] border-[#FF789A] text-white shadow-sm'
          : 'bg-surface/95 border-line text-ink hover:border-[#FF789A] hover:text-[#FF789A]'
      } ${className}`}
    >
      <motion.span
        key={active ? 'filled' : 'empty'}
        initial={active ? { scale: 0.6 } : { scale: 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 450, damping: 18 }}
      >
        <Heart className={`${iconDims} ${active ? 'fill-current' : ''}`} />
      </motion.span>
    </motion.button>
  );
};

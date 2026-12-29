import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
  showNumeric?: boolean;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  reviewCount,
  size = 'sm',
  showNumeric = true,
}) => {
  const starSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((index) => {
          const filled = rating >= index - 0.2;
          return (
            <Star
              key={index}
              className={`${starSize} ${
                filled ? 'fill-[#FFB800] text-[#FFB800]' : 'fill-transparent text-line'
              }`}
            />
          );
        })}
      </div>
      {showNumeric && (
        <span className={`${size === 'sm' ? 'text-xs' : 'text-sm'} font-semibold text-ink`}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className={`${size === 'sm' ? 'text-xs' : 'text-sm'} text-ink-secondary`}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
};

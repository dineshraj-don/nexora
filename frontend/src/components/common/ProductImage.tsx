import React, { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  accentColor?: string;
  loading?: 'lazy' | 'eager';
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  className = '',
  accentColor = '#7357FF',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
        style={{ backgroundColor: `${accentColor}1A` }}
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-white font-display font-bold text-lg shadow-sm"
          style={{ backgroundColor: accentColor }}
        >
          N
        </div>
        <span className="mt-3 text-xs font-medium text-ink-secondary line-clamp-2 max-w-[140px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

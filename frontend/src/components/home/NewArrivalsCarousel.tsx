import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { products } from '../../data/products';
import { ProductCard } from '../products/ProductCard';

export const NewArrivalsCarousel: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const arrivals = products.filter((p) => p.newArrival).slice(0, 10);

  const scrollBy = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.85, 680);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7357FF]/12 px-3 py-1 text-xs font-bold text-[#7357FF] mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              Just Landed
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              New Arrivals
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollBy('prev')}
              aria-label="Previous new arrivals"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy('next')}
              aria-label="Next new arrivals"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {arrivals.map((product) => (
            <div
              key={product.id}
              className="w-[82vw] sm:w-[46%] lg:w-[24%] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

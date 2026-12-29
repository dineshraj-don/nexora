import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Zap } from 'lucide-react';
import { products } from '../../data/products';
import { ProductCard } from '../products/ProductCard';

// Simulated local countdown deadline (14 hours 27 minutes from session start)
const INITIAL_SECONDS = 14 * 3600 + 27 * 60 + 42;

export const DealsSection: React.FC = () => {
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  const dealProducts = products.filter((p) => p.isDeal).slice(0, 4);

  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-[#22223B] p-6 sm:p-9 lg:p-11 shadow-2xl">
          {/* Subtle decorative shapes */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF7043]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7357FF]/30 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D] px-3.5 py-1 text-xs font-extrabold text-[#22223B]">
                <Zap className="h-3.5 w-3.5 fill-current" />
                Deals of the Day
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Big Drops. Limited Simulated Window.
              </h2>
              <p className="text-sm text-white/70 max-w-lg">
                Handpicked favorites with up to 31% off list price. Timer runs locally to demonstrate flash-deal UI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 backdrop-blur-xs">
                <Clock className="h-4 w-4 text-[#FFD84D]" />
                <div className="flex items-center gap-1 font-display text-xl font-extrabold text-white tabular-nums">
                  <span className="rounded-lg bg-white/15 px-2 py-0.5">{pad(hours)}</span>
                  <span className="text-[#FFD84D]">:</span>
                  <span className="rounded-lg bg-white/15 px-2 py-0.5">{pad(minutes)}</span>
                  <span className="text-[#FFD84D]">:</span>
                  <span className="rounded-lg bg-white/15 px-2 py-0.5">{pad(seconds)}</span>
                </div>
              </div>

              <Link
                to="/shop?deal=true"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7043] px-6 py-3 text-sm font-bold text-white hover:bg-[#ff855e] transition-colors shadow-lg shadow-[#FF7043]/30"
              >
                Shop All Deals
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dealProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

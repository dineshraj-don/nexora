import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export const PromoBanner: React.FC = () => {
  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#FF7043] text-white grid grid-cols-1 lg:grid-cols-12 items-center shadow-xl">
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[#FFD84D]/35 blur-2xl" />
          <div className="pointer-events-none absolute right-1/3 -top-20 h-64 w-64 rounded-full bg-[#FF789A]/35 blur-2xl" />

          <div className="relative z-10 lg:col-span-7 p-8 sm:p-12 lg:p-14 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#FFD84D]" />
              Everyday Magic Campaign
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight">
              Little Things.
              <br />
              Big Upgrades.
            </h2>
            <p className="text-base text-white/90 max-w-lg leading-relaxed">
              From morning pour-over rituals to tactile stationery and ambient desk lighting — small swaps bring outsized joy to every day.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/shop?collection=smart-living"
                className="inline-flex items-center gap-2 rounded-full bg-[#22223B] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#313154] transition-colors shadow-lg"
              >
                Shop Smart Living
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop?maxPrice=60"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#22223B] hover:bg-[#FFFDF8] transition-colors"
              >
                Picks Under $60
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-5 h-72 sm:h-96 lg:h-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1000&q=80"
              alt="Bright modern workspace upgrade"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#FF7043]/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

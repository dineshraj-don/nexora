import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Sparkles, Star } from 'lucide-react';
import { getProductById } from '../../data/products';
import { formatCurrency } from '../../utils/format';

export const Hero: React.FC = () => {
  const heroMain = getProductById('el-01');
  const heroSecond = getProductById('fa-01');
  const heroThird = getProductById('hl-01');

  return (
    <section className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20">
      {/* Subtle decorative color shapes */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FFD84D]/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-[#78DCC2]/25 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 nx-dot-pattern opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left copy column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#7357FF]" />
              <span className="text-xs font-bold tracking-wide text-ink">
                12 Vibrant Categories · 60 Curated Finds
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold leading-[1.06] tracking-tight text-ink">
              Your World.{' '}
              <span className="text-[#7357FF]">Your Wishlist.</span>{' '}
              Your{' '}
              <span className="relative inline-block">
                <span className="relative z-10">NEXORA.</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1.5 h-3.5 -rotate-1 rounded-sm bg-[#FFD84D]/75 z-0"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-ink-secondary max-w-xl">
              Discover extraordinary finds, everyday essentials, and everything in between — thoughtfully curated in one colorful shopping experience.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#7357FF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7357FF]/25 hover:bg-[#5E42F3] active:scale-[0.98] transition-all"
              >
                Explore Everything
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop?sort=popularity"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-bold text-ink hover:border-[#FF7043] hover:text-[#FF7043] transition-colors shadow-xs"
              >
                <Flame className="h-4 w-4 text-[#FF7043]" />
                Discover Trending
              </Link>
            </div>

            {/* Category quick pills */}
            <div className="flex flex-wrap items-center gap-2 pt-3">
              <span className="text-xs font-semibold text-ink-secondary mr-1">Popular right now:</span>
              {[
                { label: 'Electronics', color: '#7357FF', to: '/shop?category=electronics' },
                { label: 'Fashion', color: '#FF789A', to: '/shop?category=fashion' },
                { label: 'Home', color: '#FF7043', to: '/shop?category=home-living' },
                { label: 'Gaming', color: '#5B45F5', to: '/shop?category=gaming' },
                { label: 'Kitchen', color: '#0EA5A4', to: '/shop?category=kitchen-appliances' },
              ].map((pill) => (
                <Link
                  key={pill.label}
                  to={pill.to}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-line px-3 py-1 text-xs font-semibold text-ink hover:-translate-y-0.5 transition-transform"
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pill.color }} />
                  {pill.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Right asymmetrical visual collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Primary tall showcase card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="col-span-7 relative"
              >
                <div className="relative rounded-[2rem] bg-[#7357FF] p-3 shadow-2xl shadow-[#7357FF]/20">
                  <Link
                    to={heroMain ? `/product/${heroMain.id}` : '/shop'}
                    className="group block overflow-hidden rounded-[1.5rem] bg-surface"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={heroMain?.image}
                        alt={heroMain?.name ?? 'Featured Audio'}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  {/* Floating promo sticker */}
                  <div className="absolute -left-4 top-6 rounded-2xl bg-[#FFD84D] px-3.5 py-2 text-[#22223B] shadow-lg -rotate-3">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider">
                      Hot Drop
                    </span>
                    <span className="font-display text-sm font-extrabold">Up to 30% Off</span>
                  </div>

                  {/* Floating mini product info */}
                  {heroMain && (
                    <Link
                      to={`/product/${heroMain.id}`}
                      className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-white/15 px-3.5 py-2.5 text-white backdrop-blur-xs hover:bg-white/25 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold truncate">{heroMain.name}</p>
                        <p className="text-[11px] text-white/80 inline-flex items-center gap-1">
                          <Star className="h-3 w-3 fill-[#FFD84D] text-[#FFD84D]" />
                          {heroMain.rating} · Audio
                        </p>
                      </div>
                      <span className="font-display text-base font-extrabold shrink-0">
                        {formatCurrency(heroMain.price)}
                      </span>
                    </Link>
                  )}
                </div>
              </motion.div>

              {/* Stacked secondary cards */}
              <div className="col-span-5 flex flex-col gap-4">
                {heroSecond && (
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.2 }}
                  >
                    <Link
                      to={`/product/${heroSecond.id}`}
                      className="nx-card group block overflow-hidden rounded-[1.75rem] p-2.5 bg-[#FFF0F4] dark:bg-surface"
                    >
                      <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-surface">
                        <img
                          src={heroSecond.image}
                          alt={heroSecond.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-1.5 pt-2.5 pb-1 flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-ink truncate">Style Pick</span>
                        <span className="rounded-full bg-[#FF789A] px-2 py-0.5 text-[10px] font-bold text-white shrink-0">
                          {formatCurrency(heroSecond.price)}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                )}

                {heroThird && (
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.3 }}
                  >
                    <Link
                      to={`/product/${heroThird.id}`}
                      className="nx-card group block overflow-hidden rounded-[1.75rem] p-2.5 bg-[#EBFBF6] dark:bg-surface"
                    >
                      <div className="aspect-[5/4] overflow-hidden rounded-[1.25rem] bg-surface">
                        <img
                          src={heroThird.image}
                          alt={heroThird.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-1.5 pt-2.5 pb-1 flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-ink truncate">Home Accent</span>
                        <span className="rounded-full bg-[#25B897] px-2 py-0.5 text-[10px] font-bold text-white shrink-0">
                          {formatCurrency(heroThird.price)}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

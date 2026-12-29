import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../../data/categories';
import { getCategoryCount } from '../../data/products';
import { CategoryIcon } from '../common/CategoryIcon';
import { ProductImage } from '../common/ProductImage';

export const CategoryExplorer: React.FC = () => {
  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block rounded-full bg-[#78DCC2]/25 px-3 py-1 text-xs font-bold text-[#147A63] dark:text-[#78DCC2] mb-2">
              Shop by Category
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Twelve Worlds to Explore
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7357FF] hover:underline"
          >
            Browse all 60 products
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat, idx) => {
            const count = getCategoryCount(cat.slug);
            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
              >
                <Link
                  to={`/shop?category=${cat.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl mb-3"
                    style={{ backgroundColor: `${cat.accentColor}20` }}
                  >
                    <ProductImage
                      src={cat.image}
                      alt={cat.name}
                      accentColor={cat.accentColor}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <span
                      className="absolute left-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-md"
                      style={{ backgroundColor: cat.accentColor }}
                    >
                      <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                    </span>
                    <span className="absolute right-2.5 bottom-2.5 rounded-full bg-[#22223B]/80 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                      {count} items
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2 px-1">
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-ink group-hover:text-[#7357FF] transition-colors truncate">
                        {cat.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary line-clamp-2">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { collections } from '../../data/products';
import { ProductImage } from '../common/ProductImage';

export const Collections: React.FC = () => {
  return (
    <section className="py-14 sm:py-18 bg-surface-muted/55 border-y border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <span className="inline-block rounded-full bg-[#FF789A]/18 px-3 py-1 text-xs font-bold text-[#D93D68] dark:text-[#FF789A] mb-2">
              Curated Edits
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Trending Collections
            </h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-sm">
            Handpicked bundles built around real routines, spaces, and seasonal upgrades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {collections.map((col, idx) => (
            <Link
              key={col.id}
              to={`/shop?collection=${col.slug}`}
              className="group relative overflow-hidden rounded-[2rem] border border-line bg-surface p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem]">
                <ProductImage
                  src={col.image}
                  alt={col.title}
                  accentColor={col.accentColor}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-sm"
                  style={{ backgroundColor: col.accentColor }}
                >
                  {col.tag}
                </span>
                <span className="absolute right-3 bottom-3 rounded-full bg-[#22223B]/80 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {col.productIds.length} picks
                </span>
              </div>

              <div className="pt-4 px-1 flex items-end justify-between gap-3">
                <div>
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: col.accentColor }}
                  >
                    0{idx + 1} · {col.subtitle}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-ink group-hover:text-[#7357FF] transition-colors">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary line-clamp-2">
                    {col.description}
                  </p>
                </div>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-transform group-hover:translate-x-0.5"
                  style={{ backgroundColor: col.accentColor }}
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

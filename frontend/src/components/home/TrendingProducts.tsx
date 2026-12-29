import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { products } from '../../data/products';
import { ProductCard } from '../products/ProductCard';

const FILTER_TABS = [
  { id: 'all', label: 'All Trending' },
  { id: 'tech', label: 'Tech & Gaming', slugs: ['electronics', 'gaming'] },
  { id: 'style', label: 'Style & Beauty', slugs: ['fashion', 'beauty', 'travel-accessories'] },
  { id: 'home', label: 'Home & Kitchen', slugs: ['home-living', 'kitchen-appliances'] },
  { id: 'life', label: 'Fitness & Craft', slugs: ['sports-fitness', 'health-lifestyle', 'stationery', 'toys-hobbies', 'books-education'] },
];

export const TrendingProducts: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');

  const visibleProducts = useMemo(() => {
    const trending = products.filter((p) => p.trending || p.featured);
    if (activeTab === 'all') return trending.slice(0, 8);
    const tab = FILTER_TABS.find((t) => t.id === activeTab);
    if (!tab?.slugs) return trending.slice(0, 8);
    return trending.filter((p) => tab.slugs!.includes(p.category)).slice(0, 8);
  }, [activeTab]);

  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7043]/15 px-3 py-1 text-xs font-bold text-[#FF7043] mb-2">
              <Flame className="h-3.5 w-3.5" />
              Most Loved This Week
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Trending Products
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#22223B] dark:bg-[#7357FF] text-white shadow-sm'
                    : 'bg-surface border border-line text-ink-secondary hover:text-ink hover:border-[#7357FF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/shop?sort=popularity"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-7 py-3.5 text-sm font-bold text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors shadow-xs"
          >
            View All Trending Finds
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

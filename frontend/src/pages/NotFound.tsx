import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:py-32 text-center">
      <div className="inline-flex items-center justify-center rounded-[2rem] bg-[#FFD84D] px-8 py-4 font-display text-6xl sm:text-7xl font-extrabold text-[#22223B] shadow-lg -rotate-2">
        404
      </div>
      <h1 className="mt-8 font-display text-3xl sm:text-4xl font-extrabold text-ink">
        Looks like this aisle moved.
      </h1>
      <p className="mt-3 text-base text-ink-secondary max-w-md mx-auto">
        The page you're looking for doesn't exist — but 60 curated finds across 12 colorful categories are just a click away.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-6 py-3 text-sm font-bold text-white hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="h-4 w-4" />
          Back Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-bold text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors"
        >
          <Compass className="h-4 w-4" />
          Explore Shop
        </Link>
      </div>
    </div>
  );
};

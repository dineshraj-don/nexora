import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Truck, X } from 'lucide-react';

const MESSAGES = [
  {
    icon: Truck,
    text: 'Free express shipping on orders over $75',
    cta: 'Shop Now',
    to: '/shop',
  },
  {
    icon: Sparkles,
    text: 'Use code NEXORA10 for 10% off your demo bag',
    cta: 'View Deals',
    to: '/shop?deal=true',
  },
  {
    icon: Sparkles,
    text: 'Fresh winter drop: 12 categories, 60 curated finds',
    cta: 'New Arrivals',
    to: '/shop?new=true',
  },
];

export const AnnouncementBar: React.FC = () => {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem('nexora-announcement-dismissed') === 'true';
    } catch {
      return false;
    }
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  const current = MESSAGES[index];
  const Icon = current.icon;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem('nexora-announcement-dismissed', 'true');
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative bg-[#22223B] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-10 py-2 text-xs font-medium">
        <Icon className="h-3.5 w-3.5 text-[#FFD84D] shrink-0" />
        <span className="truncate">{current.text}</span>
        <Link
          to={current.to}
          className="hidden sm:inline-flex items-center rounded-full bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-bold text-[#22223B] hover:bg-[#ffe170] transition-colors shrink-0"
        >
          {current.cta}
        </Link>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

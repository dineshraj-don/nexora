import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { categories } from '../../data/categories';
import { Logo } from '../common/Logo';
import { CategoryIcon } from '../common/CategoryIcon';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[95] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#16162A]/60 backdrop-blur-xs"
          />
          <motion.nav
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col bg-surface border-r border-line shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mobile menu"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-muted cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              <div className="space-y-1">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop Everything', to: '/shop' },
                  { label: 'Deals of the Day', to: '/shop?deal=true' },
                  { label: 'New Arrivals', to: '/shop?new=true' },
                  { label: 'Wishlist & Collections', to: '/wishlist' },
                  { label: 'Compare Products', to: '/compare' },
                  { label: 'Shopping Bag', to: '/cart' },
                  { label: 'Checkout', to: '/checkout' },
                  { label: 'My Account & Orders', to: '/account' },
                  { label: 'Admin Dashboard', to: '/admin' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-2xl px-3.5 py-3 font-display text-base font-bold text-ink hover:bg-surface-muted transition-colors"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-ink-secondary" />
                  </Link>
                ))}
              </div>

              <div>
                <p className="px-3.5 text-xs font-bold uppercase tracking-wider text-ink-secondary mb-3">
                  Explore Categories
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/shop?category=${cat.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-2 rounded-xl border border-line p-2.5 hover:border-[#7357FF] transition-colors"
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                        style={{ backgroundColor: cat.accentColor }}
                      >
                        <CategoryIcon name={cat.iconName} className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-xs font-semibold text-ink truncate">
                        {cat.shortName}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
};

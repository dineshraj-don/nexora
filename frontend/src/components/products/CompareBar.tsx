import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Scale, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { getProductById } from '../../data/products';

export const CompareBar: React.FC = () => {
  const { compareIds, removeFromCompare, clearCompare } = useShop();
  const location = useLocation();

  // Hide tray on the compare page itself
  const visible = compareIds.length > 0 && location.pathname !== '/compare';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] w-[calc(100vw-2rem)] max-w-2xl"
        >
          <div className="flex items-center justify-between gap-3 rounded-3xl bg-[#22223B] text-white px-4 py-3 shadow-2xl border border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#7357FF] text-white">
                <Scale className="h-5 w-5" />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {compareIds.map((id) => {
                  const p = getProductById(id);
                  if (!p) return null;
                  return (
                    <div
                      key={id}
                      className="relative flex items-center gap-2 rounded-2xl bg-white/10 pl-1.5 pr-2 py-1 shrink-0"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-8 w-8 rounded-xl object-cover"
                      />
                      <span className="text-xs font-semibold max-w-[90px] truncate hidden md:inline">
                        {p.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCompare(id)}
                        aria-label={`Remove ${p.name} from compare`}
                        className="text-white/60 hover:text-white cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
                {Array.from({ length: 3 - compareIds.length }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-10 w-10 rounded-2xl border border-dashed border-white/25 flex items-center justify-center text-[10px] text-white/40 shrink-0"
                  >
                    +
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-semibold text-white/65 hover:text-white px-2 cursor-pointer"
              >
                Clear
              </button>
              <Link
                to="/compare"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD84D] px-4 py-2 text-xs font-bold text-[#22223B] hover:bg-[#ffe170] transition-colors"
              >
                Compare ({compareIds.length}/3)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

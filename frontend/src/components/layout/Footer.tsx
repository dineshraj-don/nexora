import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Globe, Mail, MapPin, MessageCircle, Phone, PlayCircle } from 'lucide-react';
import { categories } from '../../data/categories';
import { Logo } from '../common/Logo';
import { useToast } from '../../context/ToastContext';

export const Footer: React.FC = () => {
  const { showToast } = useToast();

  const handlePlaceholder = (label: string) => {
    showToast(`${label} page is a demo placeholder.`, 'info');
  };

  return (
    <footer className="mt-20 border-t border-line bg-[#22223B] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-block rounded-2xl bg-white/10 px-3 py-2">
              <span className="inline-flex items-center gap-2.5">
                <Logo compact />
                <span className="font-display text-xl font-extrabold tracking-tight text-white">
                  NEX<span className="text-[#FFD84D]">ORA</span>
                </span>
              </span>
            </div>
            <p className="text-sm font-semibold text-[#FFD84D]">Everything You Love. One Place.</p>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              A colorful, thoughtfully curated everything-store where great design meets everyday utility across 12 vibrant categories.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: Camera, label: 'Instagram' },
                { icon: MessageCircle, label: 'Social Feed' },
                { icon: PlayCircle, label: 'YouTube' },
                { icon: Globe, label: 'Community' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    onClick={() => handlePlaceholder(social.label)}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-[#7357FF] hover:text-white transition-colors cursor-pointer"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90 mb-4">
              Shop Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/70">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="hover:text-[#FFD84D] transition-colors"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & About */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90 mb-4">
              Explore & Help
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/shop?deal=true" className="hover:text-[#FFD84D] transition-colors">
                  Deals of the Day
                </Link>
              </li>
              <li>
                <Link to="/shop?new=true" className="hover:text-[#FFD84D] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-[#FFD84D] transition-colors">
                  Compare Products
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#FFD84D] transition-colors">
                  Wishlist & Collections
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePlaceholder('About NEXORA')}
                  className="hover:text-[#FFD84D] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePlaceholder('Customer Support')}
                  className="hover:text-[#FFD84D] transition-colors cursor-pointer"
                >
                  Customer Support
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90 mb-4">
              Contact
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-white/70">
              <Mail className="h-4 w-4 text-[#78DCC2] mt-0.5 shrink-0" />
              <span>hello@nexora-demo.local</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-white/70">
              <Phone className="h-4 w-4 text-[#FF789A] mt-0.5 shrink-0" />
              <span>+1 (800) 555-NEXA (demo)</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-white/70">
              <MapPin className="h-4 w-4 text-[#FFD84D] mt-0.5 shrink-0" />
              <span>42 Creative District Ave, Studio 8</span>
            </div>
            <p className="pt-2 text-xs text-white/50">
              Frontend showcase only. All product data, cart, wishlist, and promo codes run locally via browser storage.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2026 NEXORA. Everything You Love. One Place.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handlePlaceholder('Privacy Policy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handlePlaceholder('Terms of Service')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

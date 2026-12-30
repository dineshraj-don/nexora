import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  Moon,
  Scale,
  Search,
  ShoppingBag,
  Sun,
  User,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { categories } from '../../data/categories';
import { CategoryIcon } from '../common/CategoryIcon';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import { MobileMenu } from './MobileMenu';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { itemCount, openDrawer } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { openSearch, compareIds } = useShop();
  const { user, profile, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const megaRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setIsMegaOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setIsAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-[#7357FF]' : 'text-ink/80 hover:text-[#7357FF]'
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-bg/92 backdrop-blur-md border-line shadow-sm'
            : 'bg-bg border-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile toggle + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#7357FF] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" aria-label="NEXORA Home" className="shrink-0">
              <Logo />
            </Link>
          </div>

          {/* Center: Primary Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass}>
              Shop
            </NavLink>

            {/* Categories mega menu */}
            <div ref={megaRef} className="relative">
              <button
                type="button"
                onClick={() => setIsMegaOpen((prev) => !prev)}
                aria-expanded={isMegaOpen}
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink/80 hover:text-[#7357FF] transition-colors cursor-pointer"
              >
                Categories
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isMegaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isMegaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[660px] rounded-3xl bg-surface border border-line shadow-2xl p-5"
                  >
                    <div className="grid grid-cols-3 gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat.slug}
                          type="button"
                          onClick={() => {
                            setIsMegaOpen(false);
                            navigate(`/shop?category=${cat.slug}`);
                          }}
                          className="flex items-center gap-3 rounded-2xl p-2.5 text-left hover:bg-surface-muted transition-colors cursor-pointer"
                        >
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                            style={{ backgroundColor: cat.accentColor }}
                          >
                            <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-bold text-ink truncate">
                              {cat.shortName}
                            </span>
                            <span className="block text-[10px] text-ink-secondary truncate">
                              Explore finds
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/shop?deal=true"
              className="text-sm font-semibold text-ink/80 hover:text-[#FF7043] transition-colors inline-flex items-center gap-1"
            >
              Deals
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7043]" />
            </Link>
            <Link
              to="/shop?new=true"
              className="text-sm font-semibold text-ink/80 hover:text-[#7357FF] transition-colors"
            >
              New Arrivals
            </Link>
          </nav>

          {/* Right: Utilities */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 sm:px-3.5 text-sm text-ink-secondary hover:border-[#7357FF] hover:text-ink transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4 text-ink" />
              <span className="hidden xl:inline text-xs font-medium">Search...</span>
              <kbd className="hidden xl:inline-flex items-center rounded-md bg-surface-muted px-1.5 py-0.5 text-[10px] font-bold text-ink-secondary">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#FFD84D]" />}
            </button>

            <Link
              to="/compare"
              aria-label="Compare products"
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors"
            >
              <Scale className="h-4 w-4" />
              {compareIds.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFD84D] px-1 text-[10px] font-extrabold text-[#22223B]">
                  {compareIds.length}
                </span>
              )}
            </Link>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#FF789A] hover:text-[#FF789A] transition-colors"
            >
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF789A] px-1 text-[10px] font-extrabold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Account dropdown (frontend-only UI) */}
            <div ref={accountRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setIsAccountOpen((prev) => !prev)}
                aria-label="Account menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[#7357FF] hover:text-[#7357FF] transition-colors cursor-pointer"
              >
                <User className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {isAccountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 top-full mt-3 w-56 rounded-2xl bg-surface border border-line shadow-xl p-2"
                  >
                    <div className="px-3 py-2.5 border-b border-line">
                      <p className="font-display text-sm font-bold text-ink truncate">
                        {user ? profile?.full_name || user.email : 'Guest Explorer'}
                      </p>
                      <p className="text-[11px] text-ink-secondary truncate">
                        {user ? (isAdmin ? 'Admin · Supabase Auth' : 'Signed in · Supabase') : 'Sign in to sync orders'}
                      </p>
                    </div>
                    <div className="py-1">
                      {user ? (
                        <>
                          <Link
                            to="/account"
                            onClick={() => setIsAccountOpen(false)}
                            className="block rounded-xl px-3 py-2 text-xs font-semibold text-ink hover:bg-surface-muted"
                          >
                            My Account & Orders
                          </Link>
                          <Link
                            to="/checkout"
                            onClick={() => setIsAccountOpen(false)}
                            className="block rounded-xl px-3 py-2 text-xs font-semibold text-ink hover:bg-surface-muted"
                          >
                            Checkout
                          </Link>
                          {isAdmin && (
                            <Link
                              to="/admin"
                              onClick={() => setIsAccountOpen(false)}
                              className="block rounded-xl px-3 py-2 text-xs font-bold text-[#7357FF] hover:bg-surface-muted"
                            >
                              Admin Dashboard
                            </Link>
                          )}
                        </>
                      ) : (
                        <Link
                          to="/auth"
                          onClick={() => setIsAccountOpen(false)}
                          className="block rounded-xl px-3 py-2 text-xs font-bold text-[#7357FF] hover:bg-surface-muted"
                        >
                          Sign In / Register
                        </Link>
                      )}
                      <Link
                        to="/wishlist"
                        onClick={() => setIsAccountOpen(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-semibold text-ink hover:bg-surface-muted"
                      >
                        Saved Wishlist ({wishlistCount})
                      </Link>
                      <Link
                        to="/compare"
                        onClick={() => setIsAccountOpen(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-semibold text-ink hover:bg-surface-muted"
                      >
                        Product Comparison ({compareIds.length}/3)
                      </Link>
                      <Link
                        to="/cart"
                        onClick={() => setIsAccountOpen(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-semibold text-ink hover:bg-surface-muted"
                      >
                        Shopping Bag ({itemCount})
                      </Link>
                      {user && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsAccountOpen(false);
                            signOut();
                          }}
                          className="w-full text-left rounded-xl px-3 py-2 text-xs font-semibold text-[#FF7043] hover:bg-surface-muted cursor-pointer"
                        >
                          Sign Out
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open shopping cart"
              className="relative inline-flex h-10 items-center gap-2 rounded-full bg-[#22223B] dark:bg-[#7357FF] px-3.5 text-sm font-bold text-white hover:opacity-92 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="text-xs font-extrabold">{itemCount}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
};

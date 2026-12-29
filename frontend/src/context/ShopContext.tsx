import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getProductById } from '../data/products';
import { safeReadStorage, safeWriteStorage } from '../utils/format';
import { useToast } from './ToastContext';

const RECENT_VIEWED_KEY = 'nexora-recently-viewed';
const RECENT_SEARCH_KEY = 'nexora-recent-searches';
const COMPARE_KEY = 'nexora-compare';
const NEWSLETTER_KEY = 'nexora-newsletter-emails';
const MAX_COMPARE = 3;

interface ShopContextValue {
  recentlyViewedIds: string[];
  recordView: (productId: string) => void;
  recentSearches: string[];
  addSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;
  compareIds: string[];
  toggleCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isCompared: (productId: string) => boolean;
  quickViewProductId: string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  subscribeNewsletter: (email: string) => { status: 'success' | 'duplicate' | 'invalid'; message: string };
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(RECENT_VIEWED_KEY, ['el-01', 'hl-01', 'gm-01', 'tr-01'])
  );
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    safeReadStorage<string[]>(RECENT_SEARCH_KEY, ['headphones', 'espresso', 'backpack'])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(COMPARE_KEY, [])
  );
  const [subscribedEmails, setSubscribedEmails] = useState<string[]>(() =>
    safeReadStorage<string[]>(NEWSLETTER_KEY, [])
  );
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    safeWriteStorage(RECENT_VIEWED_KEY, recentlyViewedIds);
  }, [recentlyViewedIds]);

  useEffect(() => {
    safeWriteStorage(RECENT_SEARCH_KEY, recentSearches);
  }, [recentSearches]);

  useEffect(() => {
    safeWriteStorage(COMPARE_KEY, compareIds);
  }, [compareIds]);

  useEffect(() => {
    safeWriteStorage(NEWSLETTER_KEY, subscribedEmails);
  }, [subscribedEmails]);

  const recordView = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 12));
  }, []);

  const addSearchHistory = useCallback((query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches((prev) =>
      [trimmed, ...prev.filter((q) => q.toLowerCase() !== trimmed.toLowerCase())].slice(0, 8)
    );
  }, []);

  const clearSearchHistory = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const isCompared = useCallback((productId: string) => compareIds.includes(productId), [compareIds]);

  const toggleCompare = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          showToast(`Removed from comparison.`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= MAX_COMPARE) {
          showToast(`You can compare up to ${MAX_COMPARE} products at a time.`, 'warning');
          return prev;
        }
        showToast(
          product ? `Added "${product.name}" to compare.` : 'Added to compare.',
          'success'
        );
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const removeFromCompare = useCallback((productId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const openQuickView = useCallback(
    (productId: string) => {
      setQuickViewProductId(productId);
      recordView(productId);
    },
    [recordView]
  );

  const closeQuickView = useCallback(() => setQuickViewProductId(null), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  // Keyboard shortcut Cmd/Ctrl + K for search overlay
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      const normalized = email.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(normalized)) {
        return { status: 'invalid' as const, message: 'Please enter a valid email address.' };
      }
      if (subscribedEmails.includes(normalized)) {
        return {
          status: 'duplicate' as const,
          message: "You're already on the NEXORA list! Watch your inbox for fresh drops.",
        };
      }
      setSubscribedEmails((prev) => [...prev, normalized]);
      showToast('Welcome to NEXORA! Use WELCOME15 for 15% off.', 'success');
      return {
        status: 'success' as const,
        message: 'Welcome aboard! Use code WELCOME15 in your cart for 15% off (demo).',
      };
    },
    [subscribedEmails, showToast]
  );

  return (
    <ShopContext.Provider
      value={{
        recentlyViewedIds,
        recordView,
        recentSearches,
        addSearchHistory,
        clearSearchHistory,
        compareIds,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        isCompared,
        quickViewProductId,
        openQuickView,
        closeQuickView,
        isSearchOpen,
        openSearch,
        closeSearch,
        subscribeNewsletter,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}

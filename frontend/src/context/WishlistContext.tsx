import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { WishlistCollection } from '../types';
import { getProductById } from '../data/products';
import { safeReadStorage, safeWriteStorage } from '../utils/format';
import { useToast } from './ToastContext';

const WISHLIST_KEY = 'nexora-wishlist';
const COLLECTIONS_KEY = 'nexora-wishlist-collections';

const DEFAULT_COLLECTIONS: WishlistCollection[] = [
  {
    id: 'wc-favorites',
    name: 'Dream Desk Setup',
    color: '#7357FF',
    productIds: [],
    createdAt: '2026-12-01',
  },
  {
    id: 'wc-gifts',
    name: 'Gift Ideas',
    color: '#FF789A',
    productIds: [],
    createdAt: '2026-12-01',
  },
];

interface WishlistContextValue {
  wishlistIds: string[];
  wishlistCollections: WishlistCollection[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  createCollection: (name: string, color: string) => void;
  deleteCollection: (collectionId: string) => void;
  toggleProductInCollection: (collectionId: string, productId: string) => void;
  count: number;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(WISHLIST_KEY, [])
  );
  const [wishlistCollections, setWishlistCollections] = useState<WishlistCollection[]>(() =>
    safeReadStorage<WishlistCollection[]>(COLLECTIONS_KEY, DEFAULT_COLLECTIONS)
  );

  useEffect(() => {
    safeWriteStorage(WISHLIST_KEY, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    safeWriteStorage(COLLECTIONS_KEY, wishlistCollections);
  }, [wishlistCollections]);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlistIds((prev) => {
        if (prev.includes(productId)) {
          showToast(
            product ? `Removed "${product.name}" from wishlist.` : 'Removed from wishlist.',
            'info'
          );
          setWishlistCollections((cols) =>
            cols.map((col) => ({
              ...col,
              productIds: col.productIds.filter((id) => id !== productId),
            }))
          );
          return prev.filter((id) => id !== productId);
        }
        showToast(
          product ? `Saved "${product.name}" to wishlist.` : 'Saved to wishlist.',
          'success'
        );
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => prev.filter((id) => id !== productId));
      setWishlistCollections((cols) =>
        cols.map((col) => ({
          ...col,
          productIds: col.productIds.filter((id) => id !== productId),
        }))
      );
      showToast('Removed from wishlist.', 'info');
    },
    [showToast]
  );

  const createCollection = useCallback(
    (name: string, color: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      const newCol: WishlistCollection = {
        id: `wc-${Date.now()}`,
        name: trimmed,
        color,
        productIds: [],
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setWishlistCollections((prev) => [...prev, newCol]);
      showToast(`Created collection "${trimmed}".`, 'success');
    },
    [showToast]
  );

  const deleteCollection = useCallback(
    (collectionId: string) => {
      setWishlistCollections((prev) => prev.filter((c) => c.id !== collectionId));
      showToast('Collection removed.', 'info');
    },
    [showToast]
  );

  const toggleProductInCollection = useCallback(
    (collectionId: string, productId: string) => {
      setWishlistCollections((prev) =>
        prev.map((col) => {
          if (col.id !== collectionId) return col;
          const exists = col.productIds.includes(productId);
          showToast(
            exists ? `Removed from "${col.name}".` : `Added to "${col.name}".`,
            exists ? 'info' : 'success'
          );
          return {
            ...col,
            productIds: exists
              ? col.productIds.filter((id) => id !== productId)
              : [...col.productIds, productId],
          };
        })
      );
    },
    [showToast]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCollections,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        createCollection,
        deleteCollection,
        toggleProductInCollection,
        count: wishlistIds.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}

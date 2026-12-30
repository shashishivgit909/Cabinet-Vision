import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { COLLECTION_ITEMS, type CollectionItem } from '../data/collectionsData';

const STORAGE_KEY = 'cv_saved_favorites_v1';

interface FavoritesContextValue {
  savedIds: string[];
  savedItems: CollectionItem[];
  isSaved: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function loadInitialFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validSet = new Set(COLLECTION_ITEMS.map((item) => item.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validSet.has(id));
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(loadInitialFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [savedIds]);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleFavorite = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const clearFavorites = useCallback(() => {
    setSavedIds([]);
  }, []);

  const savedItems = useMemo(() => {
    const map = new Map(COLLECTION_ITEMS.map((item) => [item.id, item]));
    return savedIds
      .map((id) => map.get(id))
      .filter((item): item is CollectionItem => Boolean(item));
  }, [savedIds]);

  const value = useMemo(
    () => ({ savedIds, savedItems, isSaved, toggleFavorite, clearFavorites }),
    [savedIds, savedItems, isSaved, toggleFavorite, clearFavorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }
  return ctx;
}


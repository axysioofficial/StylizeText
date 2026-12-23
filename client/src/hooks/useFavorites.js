import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'stylizetext_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  const toggleFavorite = useCallback((styleId) => {
    setFavorites((prev) =>
      prev.includes(styleId)
        ? prev.filter((id) => id !== styleId)
        : [...prev, styleId]
    );
  }, []);

  const isFavorite = useCallback(
    (styleId) => favorites.includes(styleId),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite };
}

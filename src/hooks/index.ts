// src/hooks/useMenu.ts
import { useState, useEffect } from 'react';
import { MenuItem, Category } from '../types';
import { MenuAPI } from '../services/api';
import { CATEGORIES, MENU_ITEMS } from '../constants/mockData';

export const useMenu = (categoryId?: string) => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    MenuAPI.getMenuItems(categoryId)
      .then((data) => {
        if (!cancelled) {
          setItems(data);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e.message);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [categoryId]);

  return { items, loading, error };
};

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    MenuAPI.getCategories().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  return { categories, loading };
};

export const useFeaturedItems = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    MenuAPI.getFeatured().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  return { items, loading };
};

export const usePopularItems = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    MenuAPI.getPopular().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  return { items, loading };
};

export const useTodaysSpecials = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    MenuAPI.getTodaysSpecials().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  return { items, loading };
};

// src/hooks/useTheme.ts
import { useColorScheme } from 'react-native';
import { COLORS } from '../constants/mockData';

export const useTheme = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return {
    isDark,
    colors: {
      primary: COLORS.primary,
      background: isDark ? COLORS.surfaceDark : COLORS.surface,
      card: isDark ? COLORS.cardDark : COLORS.card,
      text: isDark ? COLORS.textDark : COLORS.text,
      muted: isDark ? COLORS.mutedDark : COLORS.muted,
      border: isDark ? COLORS.borderDark : COLORS.border,
    },
  };
};

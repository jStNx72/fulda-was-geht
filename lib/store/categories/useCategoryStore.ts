import { create } from 'zustand';

import { Category } from '@/types/category';

type CategoryStoreState = {
  categories: Category[];
  loading: boolean;
  error: string | null;
  setCategories: (categories: Category[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
};

export const useCategoryStore = create<CategoryStoreState>((set) => ({
  categories: [],
  loading: false,
  error: null,

  setCategories: (categories) => set({ categories }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),
}));

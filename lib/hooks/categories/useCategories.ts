import { refreshCategories } from '@/lib/sync/categoriesSync';
import { useCategoryStore } from '@/lib/store/categories/useCategoryStore';

export function useCategories() {
  const categories = useCategoryStore((state) => state.categories);
  const loading = useCategoryStore((state) => state.loading);
  const error = useCategoryStore((state) => state.error);

  return { categories, loading, error, refresh: refreshCategories };
}

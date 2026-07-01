import { fetchCategories } from '@/lib/services/categories/fetch';
import { useCategoryStore } from '@/lib/store/categories/useCategoryStore';

export async function syncCategories(): Promise<void> {
  const { setLoading, setCategories, setError } = useCategoryStore.getState();

  setLoading(true);
  setError(null);

  try {
    const categories = await fetchCategories();
    setCategories(categories);
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Unbekannter Fehler');
    throw err;
  } finally {
    setLoading(false);
  }
}

export async function refreshCategories(): Promise<void> {
  await syncCategories();
}

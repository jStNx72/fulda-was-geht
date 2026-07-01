import { useCallback, useEffect, useState } from 'react';

import {
  loadCategorySubscriptions,
  saveCategorySubscriptions,
  toggleCategorySubscription,
} from '@/lib/sync/categorySubscriptionsSync';

type CategorySubscriptionState = {
  subscribedCategoryIds: string[];
  loading: boolean;
  error: string | null;
};

export function useCategorySubscriptions() {
  const [state, setState] = useState<CategorySubscriptionState>({
    subscribedCategoryIds: [],
    loading: true,
    error: null,
  });

  const load = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }));

    try {
      const subscribedCategoryIds = await loadCategorySubscriptions();
      setState({ subscribedCategoryIds, loading: false, error: null });
    } catch (err) {
      setState({
        subscribedCategoryIds: [],
        loading: false,
        error: err instanceof Error ? err.message : 'Abonnements konnten nicht geladen werden',
      });
    }
  }, []);

  const toggleCategory = useCallback(async (categoryId: string) => {
    const previous = state.subscribedCategoryIds;

    setState((current) => ({
      ...current,
      subscribedCategoryIds: current.subscribedCategoryIds.includes(categoryId)
        ? current.subscribedCategoryIds.filter((id) => id !== categoryId)
        : [...current.subscribedCategoryIds, categoryId],
      error: null,
    }));

    try {
      const next = await toggleCategorySubscription(categoryId);
      setState((current) => ({ ...current, subscribedCategoryIds: next }));
    } catch (err) {
      setState((current) => ({
        ...current,
        subscribedCategoryIds: previous,
        error: err instanceof Error ? err.message : 'Abonnement konnte nicht gespeichert werden',
      }));
      throw err;
    }
  }, [state.subscribedCategoryIds]);

  const setSubscriptions = useCallback(async (categoryIds: string[]) => {
    const previous = state.subscribedCategoryIds;

    setState((current) => ({ ...current, subscribedCategoryIds: categoryIds, error: null }));

    try {
      await saveCategorySubscriptions(categoryIds);
    } catch (err) {
      setState((current) => ({
        ...current,
        subscribedCategoryIds: previous,
        error: err instanceof Error ? err.message : 'Abonnements konnten nicht gespeichert werden',
      }));
      throw err;
    }
  }, [state.subscribedCategoryIds]);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    ...state,
    load,
    toggleCategory,
    setSubscriptions,
  };
}

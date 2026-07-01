import {
  fetchSubscribedCategories,
  updateSubscribedCategories,
} from '@/lib/services/notifications/updateSubscribedCategories';
import { supabase } from '@/lib/supabase';

async function getAuthenticatedUserId(): Promise<string | null> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session?.user?.id ?? null;
}

export async function loadCategorySubscriptions(): Promise<string[]> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return [];
  }

  return fetchSubscribedCategories(userId);
}

export async function saveCategorySubscriptions(categoryIds: string[]): Promise<void> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    throw new Error('Anmeldung erforderlich, um Kategorien zu abonnieren.');
  }

  await updateSubscribedCategories(userId, categoryIds);
}

export async function toggleCategorySubscription(categoryId: string): Promise<string[]> {
  const current = await loadCategorySubscriptions();
  const next = current.includes(categoryId)
    ? current.filter((id) => id !== categoryId)
    : [...current, categoryId];

  await saveCategorySubscriptions(next);
  return next;
}

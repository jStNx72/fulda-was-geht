import { supabase } from '@/lib/supabase';

export async function fetchSubscribedCategories(userId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from('users')
    .select('subscribed_categories')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  const categories = data?.subscribed_categories;
  return Array.isArray(categories)
    ? categories.filter((value): value is string => typeof value === 'string')
    : [];
}

export async function updateSubscribedCategories(
  userId: string,
  categoryIds: string[],
): Promise<void> {
  const { error } = await supabase
    .from('users')
    .update({ subscribed_categories: categoryIds })
    .eq('id', userId);

  if (error) {
    throw error;
  }
}

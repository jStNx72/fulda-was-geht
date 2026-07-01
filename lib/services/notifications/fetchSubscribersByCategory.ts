import { SupabaseClient } from '@supabase/supabase-js';

import { mapDbUserToSubscriber } from '@/lib/mappers/notificationMapper';
import { NotificationSubscriber } from '@/lib/types/notifications';

export async function fetchSubscribersByCategory(
  client: SupabaseClient,
  categoryId: string,
): Promise<NotificationSubscriber[]> {
  const { data, error } = await client
    .from('users')
    .select('id, push_token, subscribed_categories')
    .contains('subscribed_categories', [categoryId])
    .not('push_token', 'is', null);

  if (error) {
    throw error;
  }

  return (data ?? [])
    .map((row) => mapDbUserToSubscriber(row))
    .filter((subscriber): subscriber is NotificationSubscriber => subscriber !== null);
}

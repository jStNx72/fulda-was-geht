import { SupabaseClient } from '@supabase/supabase-js';

export async function claimNotificationSend(
  client: SupabaseClient,
  eventId: string,
  categoryId: string,
): Promise<boolean> {
  const { error } = await client.from('notifications_log').insert({
    event_id: eventId,
    category_id: categoryId,
    sent_at: new Date().toISOString(),
    recipient_count: 0,
  });

  if (error?.code === '23505') {
    return false;
  }

  if (error) {
    throw error;
  }

  return true;
}

export async function updateNotificationRecipientCount(
  client: SupabaseClient,
  eventId: string,
  categoryId: string,
  recipientCount: number,
): Promise<void> {
  const { error } = await client
    .from('notifications_log')
    .update({ recipient_count: recipientCount })
    .eq('event_id', eventId)
    .eq('category_id', categoryId);

  if (error) {
    throw error;
  }
}

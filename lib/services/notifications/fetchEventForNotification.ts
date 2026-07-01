import { SupabaseClient } from '@supabase/supabase-js';

import { NOTIFICATION_EVENT_SELECT_FIELDS } from '@/lib/types/db';
import { DbEventRow } from '@/lib/types/db';

export async function fetchEventForNotification(
  client: SupabaseClient,
  eventId: string,
): Promise<DbEventRow | null> {
  const { data, error } = await client
    .from('events')
    .select(NOTIFICATION_EVENT_SELECT_FIELDS)
    .eq('id', eventId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return (data as DbEventRow | null) ?? null;
}

import { supabase } from '@/lib/supabase';
import { DbEventRow, EVENT_SELECT_FIELDS } from '@/lib/types/db';
import { VISIBLE_EVENT_STATUSES } from '@/lib/types/domain';

export async function fetchApprovedEvents(): Promise<DbEventRow[]> {
  const { data, error } = await supabase
    .from('events')
    .select(EVENT_SELECT_FIELDS)
    .in('status', VISIBLE_EVENT_STATUSES)
    .order('start_datetime', { ascending: true });

  if (error) {
    throw error;
  }

  return (data as DbEventRow[] | null) ?? [];
}

import { RealtimeChannel } from '@supabase/supabase-js';

import { supabase } from '@/lib/supabase';
import { DbEventRow } from '@/lib/types/db';

export type EventRealtimePayload = {
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
  new: DbEventRow | Record<string, never>;
  old: DbEventRow | Record<string, never>;
};

type EventRealtimeHandler = (payload: EventRealtimePayload) => void;

let activeChannel: RealtimeChannel | null = null;

export function subscribeToEventChanges(handler: EventRealtimeHandler): () => void {
  if (activeChannel) {
    return () => {};
  }

  activeChannel = supabase
    .channel('events-realtime')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'events' },
      (payload) => {
        handler({
          eventType: payload.eventType,
          new: (payload.new ?? {}) as DbEventRow | Record<string, never>,
          old: (payload.old ?? {}) as DbEventRow | Record<string, never>,
        });
      },
    )
    .subscribe();

  return () => {
    if (activeChannel) {
      supabase.removeChannel(activeChannel);
      activeChannel = null;
    }
  };
}

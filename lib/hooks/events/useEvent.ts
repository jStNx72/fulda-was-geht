import { useMemo } from 'react';

import { selectEventById } from '@/lib/features/events/selectEventById';
import { selectVisibleEvents } from '@/lib/features/events/selectVisibleEvents';
import { useEventStore } from '@/lib/store/events/useEventStore';

export function useEvent(id: string | undefined) {
  const events = useEventStore((state) => state.events);
  const loading = useEventStore((state) => state.loading);
  const error = useEventStore((state) => state.error);

  const event = useMemo(() => {
    if (!id) {
      return undefined;
    }
    return selectEventById(selectVisibleEvents(events), id);
  }, [events, id]);

  return { event, loading, error };
}

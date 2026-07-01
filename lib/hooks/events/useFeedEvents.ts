import { useMemo } from 'react';

import { selectFeedEvents } from '@/lib/features/events/selectFeedEvents';
import { refreshApprovedEvents } from '@/lib/sync/eventsSync';
import { useEventStore } from '@/lib/store/events/useEventStore';

export function useFeedEvents(categoryId?: string | null) {
  const events = useEventStore((state) => state.events);
  const loading = useEventStore((state) => state.loading);
  const error = useEventStore((state) => state.error);

  const feedEvents = useMemo(
    () => selectFeedEvents(events, categoryId),
    [events, categoryId],
  );

  return { events: feedEvents, loading, error, refresh: refreshApprovedEvents };
}

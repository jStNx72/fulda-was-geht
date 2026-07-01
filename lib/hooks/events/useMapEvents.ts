import { useMemo } from 'react';

import { selectMapEvents } from '@/lib/features/events/selectMapEvents';
import { useEventStore } from '@/lib/store/events/useEventStore';

export function useMapEvents() {
  const events = useEventStore((state) => state.events);
  const loading = useEventStore((state) => state.loading);
  const error = useEventStore((state) => state.error);

  const mapEvents = useMemo(() => selectMapEvents(events), [events]);

  return { events: mapEvents, loading, error };
}

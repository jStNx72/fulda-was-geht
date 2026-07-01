import { mapEvents } from '@/lib/mappers/eventMapper';
import { fetchApprovedEvents } from '@/lib/services/events/fetch';
import { flushPendingRealtimeEvents } from '@/lib/sync/eventsRealtime';
import { useEventStore } from '@/lib/store/events/useEventStore';

export async function syncApprovedEvents(): Promise<void> {
  const { setLoading, mergeEvents, setError, setHydrated } = useEventStore.getState();

  setLoading(true);
  setError(null);

  try {
    const rows = await fetchApprovedEvents();
    mergeEvents(mapEvents(rows));
    setHydrated(true);
    flushPendingRealtimeEvents();
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Unbekannter Fehler');
    throw err;
  } finally {
    setLoading(false);
  }
}

export async function refreshApprovedEvents(): Promise<void> {
  await syncApprovedEvents();
}

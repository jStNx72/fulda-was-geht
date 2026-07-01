import {
  clearPendingRealtimeEvents,
  startEventRealtimeSync,
} from '@/lib/sync/eventsRealtime';
import { syncApprovedEvents } from '@/lib/sync/eventsSync';
import { syncCategories } from '@/lib/sync/categoriesSync';
import { useEventStore } from '@/lib/store/events/useEventStore';

let bootstrapStarted = false;
let stopRealtime: (() => void) | null = null;

export async function bootstrapAppData(): Promise<void> {
  if (bootstrapStarted) {
    return;
  }
  bootstrapStarted = true;

  useEventStore.getState().resetSyncState();
  stopRealtime = startEventRealtimeSync();

  await Promise.all([syncApprovedEvents(), syncCategories()]);
}

export function shutdownAppData(): void {
  stopRealtime?.();
  stopRealtime = null;
  bootstrapStarted = false;
  clearPendingRealtimeEvents();
  useEventStore.getState().resetSyncState();
}

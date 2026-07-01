import { mapEventData } from '@/lib/mappers/eventMapper';
import { subscribeToEventChanges, EventRealtimePayload } from '@/lib/services/events/realtime';
import { VISIBLE_EVENT_STATUSES } from '@/lib/features/events/constants';
import { DbEventRow } from '@/lib/types/db';
import { useEventStore } from '@/lib/store/events/useEventStore';

const pendingPayloads: EventRealtimePayload[] = [];

function resolveEventId(payload: EventRealtimePayload): string | undefined {
  const newId = 'id' in payload.new ? payload.new.id : undefined;
  const oldId = 'id' in payload.old ? payload.old.id : undefined;
  return newId ?? oldId;
}

function applyRealtimePayload(payload: EventRealtimePayload): void {
  const store = useEventStore.getState();

  if (payload.eventType === 'DELETE') {
    const id = resolveEventId(payload);
    if (id) {
      store.removeEvent(id);
    }
    return;
  }

  const row = payload.new as DbEventRow;
  const event = mapEventData(row);

  if (!event || !VISIBLE_EVENT_STATUSES.includes(event.status)) {
    const id = resolveEventId(payload);
    if (id) {
      store.removeEvent(id);
    }
    return;
  }

  if (payload.eventType === 'INSERT') {
    store.addEvent(event);
    return;
  }

  store.updateEvent(event);
}

function enqueueOrApplyPayload(payload: EventRealtimePayload): void {
  const { isHydrated } = useEventStore.getState();

  if (!isHydrated) {
    pendingPayloads.push(payload);
    return;
  }

  applyRealtimePayload(payload);
}

export function flushPendingRealtimeEvents(): void {
  const { isHydrated } = useEventStore.getState();

  if (!isHydrated) {
    return;
  }

  while (pendingPayloads.length > 0) {
    const payload = pendingPayloads.shift();
    if (payload) {
      applyRealtimePayload(payload);
    }
  }
}

export function clearPendingRealtimeEvents(): void {
  pendingPayloads.length = 0;
}

export function startEventRealtimeSync(): () => void {
  return subscribeToEventChanges(enqueueOrApplyPayload);
}

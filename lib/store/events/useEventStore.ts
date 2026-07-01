import { create } from 'zustand';

import { mergeEventRecord, mergeEvents as mergeEventsPure } from '@/lib/features/events/mergeEvents';
import { Event } from '@/lib/types/domain';

function dedupeEvents(events: Event[]): Event[] {
  const seen = new Set<string>();
  return events.filter((event) => {
    if (seen.has(event.id)) {
      return false;
    }
    seen.add(event.id);
    return true;
  });
}

function withoutDeleted(events: Event[], deletedEventIds: Record<string, true>): Event[] {
  return events.filter((event) => !deletedEventIds[event.id]);
}

type EventStoreState = {
  events: Event[];
  loading: boolean;
  error: string | null;
  isHydrated: boolean;
  deletedEventIds: Record<string, true>;
  setEvents: (events: Event[]) => void;
  mergeEvents: (events: Event[]) => void;
  addEvent: (event: Event) => void;
  updateEvent: (event: Event) => void;
  removeEvent: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setHydrated: (isHydrated: boolean) => void;
  resetSyncState: () => void;
};

export const useEventStore = create<EventStoreState>((set) => ({
  events: [],
  loading: false,
  error: null,
  isHydrated: false,
  deletedEventIds: {},

  setEvents: (events) =>
    set((state) => ({
      events: withoutDeleted(dedupeEvents(events), state.deletedEventIds),
    })),

  mergeEvents: (incoming) =>
    set((state) => {
      const deletedEventIds = { ...state.deletedEventIds };

      for (const event of incoming) {
        delete deletedEventIds[event.id];
      }

      const merged = withoutDeleted(
        dedupeEvents(mergeEventsPure(state.events, incoming)),
        deletedEventIds,
      );

      return { events: merged, deletedEventIds };
    }),

  addEvent: (event) =>
    set((state) => {
      const { [event.id]: _removed, ...deletedEventIds } = state.deletedEventIds;
      const existing = state.events.find((item) => item.id === event.id);

      if (existing) {
        return {
          deletedEventIds,
          events: state.events.map((item) =>
            item.id === event.id ? mergeEventRecord(item, event) : item,
          ),
        };
      }

      return {
        deletedEventIds,
        events: [...state.events, event],
      };
    }),

  updateEvent: (event) =>
    set((state) => {
      if (state.deletedEventIds[event.id]) {
        return state;
      }

      const existing = state.events.find((item) => item.id === event.id);

      if (!existing) {
        return { events: [...state.events, event] };
      }

      return {
        events: state.events.map((item) =>
          item.id === event.id ? mergeEventRecord(item, event) : item,
        ),
      };
    }),

  removeEvent: (id) =>
    set((state) => ({
      events: state.events.filter((event) => event.id !== id),
      deletedEventIds: { ...state.deletedEventIds, [id]: true },
    })),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  setHydrated: (isHydrated) => set({ isHydrated }),

  resetSyncState: () =>
    set({
      isHydrated: false,
      deletedEventIds: {},
    }),
}));

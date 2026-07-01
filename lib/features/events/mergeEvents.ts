import { Event } from '@/lib/types/domain';

// TODO: Replace created_at with updated_at once the DB column exists for true LWW on updates.
function revisionMs(value: string | undefined): number | null {
  if (!value) {
    return null;
  }
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? null : ms;
}

export function mergeEventRecord(existing: Event, incoming: Event): Event {
  const existingMs = revisionMs(existing.created_at);
  const incomingMs = revisionMs(incoming.created_at);

  if (existingMs != null && incomingMs != null && incomingMs < existingMs) {
    return existing;
  }

  const merged: Event = { ...existing, ...incoming };

  if (incoming.latitude === undefined && existing.latitude !== undefined) {
    merged.latitude = existing.latitude;
  }

  if (incoming.longitude === undefined && existing.longitude !== undefined) {
    merged.longitude = existing.longitude;
  }

  return merged;
}

export function mergeEvents(existing: Event[], incoming: Event[]): Event[] {
  const byId = new Map(existing.map((event) => [event.id, event]));

  for (const event of incoming) {
    const current = byId.get(event.id);
    byId.set(event.id, current ? mergeEventRecord(current, event) : event);
  }

  return Array.from(byId.values());
}

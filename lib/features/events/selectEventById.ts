import { Event } from '@/lib/types/domain';

export function selectEventById(events: Event[], id: string): Event | undefined {
  return events.find((event) => event.id === id);
}

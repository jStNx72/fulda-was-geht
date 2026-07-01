import { VISIBLE_EVENT_STATUSES } from '@/lib/features/events/constants';
import { filterEvents } from '@/lib/features/events/filterEvents';
import { Event } from '@/lib/types/domain';

export function selectMapEvents(events: Event[]): Event[] {
  return filterEvents(events, { status: VISIBLE_EVENT_STATUSES, hasCoordinates: true });
}

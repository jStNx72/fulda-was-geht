import { Event } from '@/lib/types/domain';

type SortEventsOptions = {
  featuredFirst?: boolean;
};

function compareByStartDatetime(a: Event, b: Event): number {
  return new Date(a.start_datetime).getTime() - new Date(b.start_datetime).getTime();
}

export function sortEvents(events: Event[], options: SortEventsOptions = {}): Event[] {
  if (!options.featuredFirst) {
    return [...events].sort(compareByStartDatetime);
  }

  const featured = events.filter((event) => event.status === 'featured').sort(compareByStartDatetime);
  const regular = events.filter((event) => event.status !== 'featured').sort(compareByStartDatetime);

  return [...featured, ...regular];
}

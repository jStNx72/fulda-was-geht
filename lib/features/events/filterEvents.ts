import { Event, EventStatus } from '@/lib/types/domain';

type FilterEventsOptions = {
  status?: EventStatus[];
  categoryId?: string | null;
  hasCoordinates?: boolean;
};

export function filterEvents(events: Event[], options: FilterEventsOptions = {}): Event[] {
  let result = events;

  if (options.status && options.status.length > 0) {
    result = result.filter((event) => options.status!.includes(event.status));
  }

  if (options.categoryId) {
    result = result.filter((event) => event.category_id === options.categoryId);
  }

  if (options.hasCoordinates) {
    result = result.filter(
      (event) =>
        typeof event.latitude === 'number' &&
        typeof event.longitude === 'number' &&
        !Number.isNaN(event.latitude) &&
        !Number.isNaN(event.longitude),
    );
  }

  return result;
}

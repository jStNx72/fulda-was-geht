import { filterEvents } from '@/lib/features/events/filterEvents';
import { selectVisibleEvents } from '@/lib/features/events/selectVisibleEvents';
import { sortEvents } from '@/lib/features/events/sortEvents';
import { Event } from '@/lib/types/domain';

export function selectFeedEvents(events: Event[], categoryId?: string | null): Event[] {
  const visible = selectVisibleEvents(events);
  const filtered = filterEvents(visible, { categoryId });
  return sortEvents(filtered, { featuredFirst: true });
}

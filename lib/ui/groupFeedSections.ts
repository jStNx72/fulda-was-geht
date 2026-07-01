import { Event } from '@/lib/types/domain';

export type FeedSection = {
  key: string;
  title: string;
  data: Event[];
};

function startOfDay(date: Date): Date {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
}

function daysFromToday(target: Date, today: Date): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((startOfDay(target).getTime() - today.getTime()) / msPerDay);
}

function resolveSection(dayOffset: number): { key: string; title: string } {
  if (dayOffset === 0) {
    return { key: 'heute', title: 'Heute' };
  }
  if (dayOffset === 1) {
    return { key: 'morgen', title: 'Morgen' };
  }
  if (dayOffset >= 2 && dayOffset <= 6) {
    return { key: 'diese-woche', title: 'Diese Woche' };
  }
  return { key: 'demnaechst', title: 'Demnächst' };
}

export function groupEventsIntoFeedSections(events: Event[]): FeedSection[] {
  const today = startOfDay(new Date());
  const buckets = new Map<string, FeedSection>();

  for (const event of events) {
    const dayOffset = daysFromToday(new Date(event.start_datetime), today);
    const { key, title } = resolveSection(dayOffset);

    const existing = buckets.get(key);
    if (existing) {
      existing.data.push(event);
      continue;
    }

    buckets.set(key, { key, title, data: [event] });
  }

  const order = ['heute', 'morgen', 'diese-woche', 'demnaechst'];
  return order
    .map((key) => buckets.get(key))
    .filter((section): section is FeedSection => section != null && section.data.length > 0);
}

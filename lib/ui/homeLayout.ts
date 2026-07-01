import { Event, FULDA_REGION } from '@/lib/types/domain';

export type HomeEventSections = {
  featured: Event | null;
  today: Event[];
  evening: Event[];
  nearby: Event[];
};

function startOfDay(date: Date): Date {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function getHour(isoDate: string): number {
  return new Date(isoDate).getHours();
}

function distanceKm(lat: number, lng: number): number {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(lat - FULDA_REGION.latitude);
  const dLng = toRad(lng - FULDA_REGION.longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(FULDA_REGION.latitude)) *
      Math.cos(toRad(lat)) *
      Math.sin(dLng / 2) ** 2;

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistanceKm(event: Event): string | null {
  if (event.latitude == null || event.longitude == null) {
    return null;
  }

  const km = distanceKm(event.latitude, event.longitude);

  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }

  return `${km.toFixed(1)} km`;
}

export function formatEventTime(isoDate: string): string {
  return new Date(isoDate).toLocaleTimeString('de-DE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatEventDayLabel(isoDate: string): string {
  const date = new Date(isoDate);
  const today = startOfDay(new Date());
  const target = startOfDay(date);

  if (isSameDay(target, today)) {
    return 'Heute';
  }

  return date.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function filterEventsBySearch(events: Event[], query: string): Event[] {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return events;
  }

  return events.filter((event) => {
    const haystack = [
      event.title,
      event.description,
      event.location_name,
      event.address,
      event.category?.name,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function partitionHomeEvents(events: Event[]): HomeEventSections {
  const today = startOfDay(new Date());
  const featured =
    events.find((event) => event.status === 'featured') ??
    events.find((event) => isSameDay(new Date(event.start_datetime), today)) ??
    events[0] ??
    null;

  const withoutFeatured =
    featured != null ? events.filter((event) => event.id !== featured.id) : events;

  const todayEvents = withoutFeatured.filter((event) => {
    const eventDate = new Date(event.start_datetime);
    return isSameDay(eventDate, today) && getHour(event.start_datetime) < 18;
  });

  const eveningEvents = withoutFeatured.filter((event) => {
    const eventDate = new Date(event.start_datetime);
    return isSameDay(eventDate, today) && getHour(event.start_datetime) >= 18;
  });

  const nearbyEvents = [...withoutFeatured]
    .filter((event) => event.latitude != null && event.longitude != null)
    .sort((left, right) => {
      const leftDistance = distanceKm(left.latitude!, left.longitude!);
      const rightDistance = distanceKm(right.latitude!, right.longitude!);
      return leftDistance - rightDistance;
    })
    .slice(0, 6);

  return {
    featured,
    today: todayEvents.length > 0 ? todayEvents : withoutFeatured.slice(0, 8),
    evening:
      eveningEvents.length > 0
        ? eveningEvents
        : withoutFeatured.filter((event) => getHour(event.start_datetime) >= 17).slice(0, 5),
    nearby: nearbyEvents,
  };
}

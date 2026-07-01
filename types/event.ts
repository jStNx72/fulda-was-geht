export type EventCategory =
  | 'partys-nightlife'
  | 'konzerte-live'
  | 'kultur'
  | 'sport'
  | 'maerkte-flohmaerkte'
  | 'gastro-specials'
  | 'familie-kinder'
  | 'studenten-events'
  | 'gemeinde-vereine'
  | 'draussen-natur';

export type EventStatus = 'pending' | 'approved' | 'featured' | 'archived';

export interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  startDate: string;
  endDate?: string;
  locationName: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  ticketUrl?: string;
  price?: string;
  organizer: string;
  status: EventStatus;
}

export const EVENT_CATEGORIES: Record<EventCategory, string> = {
  'partys-nightlife': 'Partys & Nightlife',
  'konzerte-live': 'Konzerte & Live-Musik',
  kultur: 'Kultur',
  sport: 'Sport',
  'maerkte-flohmaerkte': 'Märkte & Flohmärkte',
  'gastro-specials': 'Gastro-Specials',
  'familie-kinder': 'Familie & Kinder',
  'studenten-events': 'Studenten-Events',
  'gemeinde-vereine': 'Gemeinde & Vereine',
  'draussen-natur': 'Draußen & Natur',
};

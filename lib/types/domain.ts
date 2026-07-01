export type EventStatus = 'pending' | 'approved' | 'featured' | 'archived';

export type EventCategoryRef = {
  id: string;
  name: string;
  icon: string;
};

export type Event = {
  id: string;
  title: string;
  description?: string;
  category_id: string;
  start_datetime: string;
  end_datetime?: string;
  location_name?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  image_url?: string;
  ticket_link?: string;
  price?: string;
  organizer_id?: string;
  status: EventStatus;
  created_at?: string;
  category?: EventCategoryRef;
};

export const FULDA_REGION = {
  latitude: 50.5558,
  longitude: 9.6808,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export type MapRegion = typeof FULDA_REGION;

export const EVENT_STATUSES: EventStatus[] = ['pending', 'approved', 'featured', 'archived'];

export const VISIBLE_EVENT_STATUSES: EventStatus[] = ['approved', 'featured'];

export type CreateEventInput = {
  title: string;
  description?: string;
  category_id: string;
  start_datetime: string;
  end_datetime?: string;
  location_name?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  image_url?: string;
  ticket_link?: string;
  price?: string;
  organizer_id?: string;
  status?: EventStatus;
};

export type CreatedEventResult = {
  id: string;
  title: string;
  address: string;
  latitude: number;
  longitude: number;
};

export type DbCategoryJoin =
  | { id: string; name: string; icon: string }
  | { id: string; name: string; icon: string }[]
  | null;

export type DbEventRow = {
  id: string;
  title: string;
  description?: string | null;
  category_id: string;
  start_datetime: string;
  end_datetime?: string | null;
  location_name?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  image_url?: string | null;
  ticket_link?: string | null;
  price?: string | null;
  organizer_id?: string | null;
  status: string;
  created_at?: string | null;
  categories?: DbCategoryJoin;
};

export const EVENT_SELECT_FIELDS =
  'id, title, description, category_id, start_datetime, location_name, address, latitude, longitude, image_url, ticket_link, price, status, created_at, categories(id, name, icon)';

export type DbEventInsert = {
  title: string;
  description?: string | null;
  category_id: string;
  start_datetime: string;
  end_datetime?: string | null;
  location_name?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  image_url?: string | null;
  ticket_link?: string | null;
  price?: string | null;
  organizer_id?: string | null;
  status?: string;
};

export type DbUserRow = {
  id: string;
  push_token?: string | null;
  subscribed_categories?: string[] | null;
};

export type DbNotificationLogRow = {
  id?: string;
  event_id: string;
  category_id: string;
  sent_at: string;
  recipient_count: number;
};

export const NOTIFICATION_EVENT_SELECT_FIELDS =
  'id, title, description, category_id, status, categories(id, name, icon)';

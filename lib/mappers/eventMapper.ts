import { DbCategoryJoin, DbEventRow, DbEventInsert } from '@/lib/types/db';
import { EVENT_STATUSES, CreateEventInput, Event, EventCategoryRef, EventStatus } from '@/lib/types/domain';
import { parseCoordinate } from '@/lib/utils/coordinates';

function normalizeCategory(categories: DbCategoryJoin | undefined): EventCategoryRef | undefined {
  if (!categories) {
    return undefined;
  }

  const category = Array.isArray(categories) ? categories[0] : categories;

  if (
    !category ||
    typeof category.id !== 'string' ||
    typeof category.name !== 'string' ||
    typeof category.icon !== 'string'
  ) {
    return undefined;
  }

  return {
    id: category.id,
    name: category.name,
    icon: category.icon,
  };
}

function isEventStatus(status: string): status is EventStatus {
  return EVENT_STATUSES.includes(status as EventStatus);
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function optionalNumber(value: unknown): number | undefined {
  const parsed = parseCoordinate(value);
  return parsed ?? undefined;
}

export function mapEventData(row: DbEventRow): Event | null {
  if (typeof row.id !== 'string' || !row.id) {
    return null;
  }

  if (typeof row.title !== 'string' || !row.title) {
    return null;
  }

  if (typeof row.category_id !== 'string' || !row.category_id) {
    return null;
  }

  if (typeof row.start_datetime !== 'string' || !row.start_datetime) {
    return null;
  }

  if (typeof row.status !== 'string' || !isEventStatus(row.status)) {
    return null;
  }

  const event: Event = {
    id: row.id,
    title: row.title,
    category_id: row.category_id,
    start_datetime: row.start_datetime,
    status: row.status,
  };

  const description = optionalString(row.description);
  if (description) {
    event.description = description;
  }

  const endDatetime = optionalString(row.end_datetime);
  if (endDatetime) {
    event.end_datetime = endDatetime;
  }

  const locationName = optionalString(row.location_name);
  if (locationName) {
    event.location_name = locationName;
  }

  const address = optionalString(row.address);
  if (address) {
    event.address = address;
  }

  const latitude = optionalNumber(row.latitude);
  if (latitude !== undefined) {
    event.latitude = latitude;
  }

  const longitude = optionalNumber(row.longitude);
  if (longitude !== undefined) {
    event.longitude = longitude;
  }

  const imageUrl = optionalString(row.image_url);
  if (imageUrl) {
    event.image_url = imageUrl;
  }

  const ticketLink = optionalString(row.ticket_link);
  if (ticketLink) {
    event.ticket_link = ticketLink;
  }

  const price = optionalString(row.price);
  if (price) {
    event.price = price;
  }

  const createdAt = optionalString(row.created_at);
  if (createdAt) {
    event.created_at = createdAt;
  }

  const organizerId = optionalString(row.organizer_id);
  if (organizerId) {
    event.organizer_id = organizerId;
  }

  const category = normalizeCategory(row.categories);
  if (category) {
    event.category = category;
  }

  return event;
}

export function mapEvents(rows: DbEventRow[]): Event[] {
  return rows.map(mapEventData).filter((event): event is Event => event !== null);
}

export function mapCreateEventInput(input: CreateEventInput): DbEventInsert {
  const payload: DbEventInsert = {
    title: input.title,
    category_id: input.category_id,
    start_datetime: input.start_datetime,
    status: input.status ?? 'pending',
  };

  if (input.description) {
    payload.description = input.description;
  }

  if (input.end_datetime) {
    payload.end_datetime = input.end_datetime;
  }

  if (input.location_name) {
    payload.location_name = input.location_name;
  }

  if (input.address) {
    payload.address = input.address;
  }

  const latitude = parseCoordinate(input.latitude);
  if (latitude !== null) {
    payload.latitude = latitude;
  }

  const longitude = parseCoordinate(input.longitude);
  if (longitude !== null) {
    payload.longitude = longitude;
  }

  if (input.image_url) {
    payload.image_url = input.image_url;
  }

  if (input.ticket_link) {
    payload.ticket_link = input.ticket_link;
  }

  if (input.price) {
    payload.price = input.price;
  }

  if (input.organizer_id) {
    payload.organizer_id = input.organizer_id;
  }

  return payload;
}

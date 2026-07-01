import { Event } from '@/lib/types/domain';
import { getNavigationCoordinates } from '@/lib/utils/coordinates';

export function getValidatedEventCoordinates(
  event: Event,
): { latitude: number; longitude: number } | null {
  return getNavigationCoordinates(event.latitude, event.longitude);
}

export function hasNavigableCoordinates(event: Event): boolean {
  return getValidatedEventCoordinates(event) !== null;
}

export function getLocationDisplayName(event: Event): string {
  return event.location_name?.trim() || 'Ort folgt';
}

export function getEventAddress(event: Event): string | undefined {
  const address = event.address?.trim();
  return address || undefined;
}

export function hasEventAddress(event: Event): boolean {
  return getEventAddress(event) != null;
}

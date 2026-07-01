import { geocodeAddress } from '@/lib/services/geocoding/geocodeAddress';
import { getSupabaseWriteClient } from '@/lib/services/supabase';
import { mapCreateEventInput } from '@/lib/mappers/eventMapper';
import { DbEventInsert } from '@/lib/types/db';
import { CreateEventInput, CreatedEventResult } from '@/lib/types/domain';
import { getNavigationCoordinates } from '@/lib/utils/coordinates';

function requireAddress(address: string | undefined): string {
  const trimmed = address?.trim();

  if (!trimmed) {
    throw new Error('Adresse ist erforderlich, um Koordinaten zu ermitteln.');
  }

  return trimmed;
}

export async function createEvent(input: CreateEventInput): Promise<CreatedEventResult> {
  const address = requireAddress(input.address);

  const geocodeResult = await geocodeAddress(address);

  console.log('[createEvent] Geocoding abgeschlossen:', {
    address,
    latitude: geocodeResult.latitude,
    longitude: geocodeResult.longitude,
  });

  const mappedPayload = mapCreateEventInput({
    ...input,
    address,
  });

  const insertPayload: DbEventInsert = {
    ...mappedPayload,
    latitude: geocodeResult.latitude,
    longitude: geocodeResult.longitude,
  };

  const validatedCoordinates = getNavigationCoordinates(
    insertPayload.latitude,
    insertPayload.longitude,
  );

  if (!validatedCoordinates) {
    throw new Error('Insert abgebrochen: Koordinaten ungültig nach Mapping.');
  }

  console.log('[createEvent] Finaler Insert-Payload:', {
    title: insertPayload.title,
    location_name: insertPayload.location_name,
    address: insertPayload.address,
    latitude: insertPayload.latitude,
    longitude: insertPayload.longitude,
    category_id: insertPayload.category_id,
    status: insertPayload.status,
  });

  const { data, error } = await getSupabaseWriteClient()
    .from('events')
    .insert(insertPayload)
    .select('id, title, address, latitude, longitude')
    .single();

  if (error) {
    throw error;
  }

  const persistedCoordinates = getNavigationCoordinates(data.latitude, data.longitude);

  if (!persistedCoordinates) {
    throw new Error('Insert fehlgeschlagen: Gespeicherte Koordinaten sind ungültig.');
  }

  return {
    id: data.id,
    title: data.title,
    address: data.address ?? address,
    latitude: persistedCoordinates.latitude,
    longitude: persistedCoordinates.longitude,
  };
}

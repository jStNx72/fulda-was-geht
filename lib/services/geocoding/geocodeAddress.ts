import { FULDA_REGION } from '@/lib/types/domain';
import { CoordinatePair, getCoordinatePair } from '@/lib/utils/coordinates';

export type GeocodeResult = CoordinatePair;

const FULDA_VIEWBOX = {
  lonMin: FULDA_REGION.longitude - FULDA_REGION.longitudeDelta / 2,
  latMax: FULDA_REGION.latitude + FULDA_REGION.latitudeDelta / 2,
  lonMax: FULDA_REGION.longitude + FULDA_REGION.longitudeDelta / 2,
  latMin: FULDA_REGION.latitude - FULDA_REGION.latitudeDelta / 2,
};

const NOMINATIM_USER_AGENT = 'FuldaWasGeht/1.0 (event-geocoding)';

type NominatimResult = {
  lat: string;
  lon: string;
  display_name?: string;
};

function normalizeAddress(address: string): string {
  const trimmed = address.trim();

  if (!trimmed) {
    throw new Error('Adresse fehlt – Geocoding nicht möglich.');
  }

  const lower = trimmed.toLowerCase();

  if (lower.includes('fulda')) {
    return trimmed;
  }

  return `${trimmed}, Fulda, Deutschland`;
}

async function searchNominatim(query: string, bounded: boolean): Promise<NominatimResult[]> {
  const params = new URLSearchParams({
    format: 'json',
    q: query,
    limit: '1',
    countrycodes: 'de',
  });

  if (bounded) {
    params.set(
      'viewbox',
      `${FULDA_VIEWBOX.lonMin},${FULDA_VIEWBOX.latMax},${FULDA_VIEWBOX.lonMax},${FULDA_VIEWBOX.latMin}`,
    );
    params.set('bounded', '1');
  }

  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`, {
    headers: {
      'User-Agent': NOMINATIM_USER_AGENT,
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Geocoding fehlgeschlagen (${response.status}).`);
  }

  const data = (await response.json()) as NominatimResult[];
  return Array.isArray(data) ? data : [];
}

function toGeocodeResult(result: NominatimResult, sourceQuery: string): GeocodeResult {
  const coordinates = getCoordinatePair(parseFloat(result.lat), parseFloat(result.lon));

  if (!coordinates) {
    throw new Error(`Ungültige Geocoding-Koordinaten für "${sourceQuery}".`);
  }

  return coordinates;
}

export async function geocodeAddress(address: string): Promise<GeocodeResult> {
  const query = normalizeAddress(address);

  let results = await searchNominatim(query, true);

  if (results.length === 0) {
    console.warn('[geocodeAddress] Kein Ergebnis in Fulda-Viewbox, erweitere Suche:', query);
    results = await searchNominatim(query, false);
  }

  if (results.length === 0) {
    throw new Error(`Kein Geocoding-Ergebnis für "${address}".`);
  }

  const geocodeResult = toGeocodeResult(results[0], query);

  console.log('[geocodeAddress] Ergebnis:', {
    inputAddress: address,
    query,
    latitude: geocodeResult.latitude,
    longitude: geocodeResult.longitude,
    displayName: results[0].display_name,
  });

  return geocodeResult;
}

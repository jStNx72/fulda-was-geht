export function parseCoordinate(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string' && value.trim()) {
    const parsed = Number(value.trim());

    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return null;
}

export function isValidLatitude(latitude: number): boolean {
  return latitude >= -90 && latitude <= 90;
}

export function isValidLongitude(longitude: number): boolean {
  return longitude >= -180 && longitude <= 180;
}

export type CoordinatePair = {
  latitude: number;
  longitude: number;
};

export function getCoordinatePair(
  latitude: unknown,
  longitude: unknown,
): CoordinatePair | null {
  const parsedLatitude = parseCoordinate(latitude);
  const parsedLongitude = parseCoordinate(longitude);

  if (parsedLatitude === null || parsedLongitude === null) {
    return null;
  }

  if (!isValidLatitude(parsedLatitude) || !isValidLongitude(parsedLongitude)) {
    return null;
  }

  return {
    latitude: parsedLatitude,
    longitude: parsedLongitude,
  };
}

export function getNavigationCoordinates(
  latitude: unknown,
  longitude: unknown,
): CoordinatePair | null {
  const coordinates = getCoordinatePair(latitude, longitude);

  if (!coordinates) {
    return null;
  }

  if (coordinates.latitude === 0 && coordinates.longitude === 0) {
    return null;
  }

  return coordinates;
}

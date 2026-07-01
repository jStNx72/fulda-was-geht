import { Linking, Platform } from 'react-native';

import { CoordinatePair, getNavigationCoordinates } from '@/lib/utils/coordinates';

export type NavigationResult =
  | { success: true }
  | { success: false; reason: 'invalid_coordinates' | 'open_failed' };

export type OpenNavigationInput = {
  latitude: unknown;
  longitude: unknown;
  label?: string;
};

type NavigationApp = 'apple_maps' | 'google_maps' | 'waze' | 'geo_intent' | 'browser';

type NavigationTarget = {
  app: NavigationApp;
  url: string;
};

function devLog(message: string, details?: unknown): void {
  if (__DEV__) {
    console.log(message, details ?? '');
  }
}

function devWarn(message: string, details?: unknown): void {
  if (__DEV__) {
    console.warn(message, details ?? '');
  }
}

function formatDestination({ latitude, longitude }: CoordinatePair): string {
  return `${latitude},${longitude}`;
}

function buildAppleMapsUrl(coordinates: CoordinatePair): string {
  return `maps://?daddr=${formatDestination(coordinates)}&dirflg=d`;
}

function buildGoogleMapsNativeUrl(coordinates: CoordinatePair): string {
  return `comgooglemaps://?daddr=${formatDestination(coordinates)}&directionsmode=driving`;
}

function buildGoogleMapsNavigationIntentUrl(coordinates: CoordinatePair): string {
  return `google.navigation:q=${formatDestination(coordinates)}`;
}

function buildWazeUrl(coordinates: CoordinatePair): string {
  return `waze://?ll=${formatDestination(coordinates)}&navigate=yes`;
}

function buildGeoIntentUrl(coordinates: CoordinatePair): string {
  const destination = formatDestination(coordinates);
  return `geo:${destination}?q=${destination}`;
}

function buildBrowserGoogleMapsUrl(coordinates: CoordinatePair): string {
  const query = encodeURIComponent(formatDestination(coordinates));
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function getNavigationTargets(coordinates: CoordinatePair): NavigationTarget[] {
  if (Platform.OS === 'ios') {
    return [
      { app: 'apple_maps', url: buildAppleMapsUrl(coordinates) },
      { app: 'google_maps', url: buildGoogleMapsNativeUrl(coordinates) },
      { app: 'waze', url: buildWazeUrl(coordinates) },
      { app: 'browser', url: buildBrowserGoogleMapsUrl(coordinates) },
    ];
  }

  if (Platform.OS === 'android') {
    return [
      { app: 'google_maps', url: buildGoogleMapsNavigationIntentUrl(coordinates) },
      { app: 'google_maps', url: buildGoogleMapsNativeUrl(coordinates) },
      { app: 'geo_intent', url: buildGeoIntentUrl(coordinates) },
      { app: 'waze', url: buildWazeUrl(coordinates) },
      { app: 'browser', url: buildBrowserGoogleMapsUrl(coordinates) },
    ];
  }

  return [{ app: 'browser', url: buildBrowserGoogleMapsUrl(coordinates) }];
}

async function tryOpenNavigationTarget(target: NavigationTarget): Promise<boolean> {
  try {
    const canOpen = await Linking.canOpenURL(target.url);

    if (!canOpen) {
      devWarn('[openNavigation] App unavailable', { app: target.app, url: target.url });
      return false;
    }

    await Linking.openURL(target.url);
    devLog('[openNavigation] Opened navigation app', { app: target.app, url: target.url });
    return true;
  } catch (error) {
    devWarn('[openNavigation] Failed to open navigation app', {
      app: target.app,
      url: target.url,
      error,
    });
    return false;
  }
}

async function openFirstAvailableTarget(targets: NavigationTarget[]): Promise<NavigationTarget | null> {
  for (const target of targets) {
    if (await tryOpenNavigationTarget(target)) {
      return target;
    }
  }

  return null;
}

export async function openNavigation(input: OpenNavigationInput): Promise<NavigationResult> {
  const coordinates = getNavigationCoordinates(input.latitude, input.longitude);

  if (!coordinates) {
    devWarn('[openNavigation] Invalid coordinates', {
      latitude: input.latitude,
      longitude: input.longitude,
      label: input.label,
    });
    return { success: false, reason: 'invalid_coordinates' };
  }

  devLog('[openNavigation] Resolving best navigation app', {
    platform: Platform.OS,
    coordinates,
    label: input.label,
  });

  const openedTarget = await openFirstAvailableTarget(getNavigationTargets(coordinates));

  if (!openedTarget) {
    devWarn('[openNavigation] No navigation app could be opened', coordinates);
    return { success: false, reason: 'open_failed' };
  }

  return { success: true };
}

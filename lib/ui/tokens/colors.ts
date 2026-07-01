import { Platform, ViewStyle } from 'react-native';

import { Colors } from '@/constants/theme';

export type ColorScheme = 'light' | 'dark';

export type SemanticColors = (typeof Colors)['light'] & {
  surface: string;
  surfaceMuted: string;
  overlay: string;
  shadow: string;
  accentSoft: string;
  featuredSoft: string;
};

export function getSemanticColors(scheme: ColorScheme): SemanticColors {
  const base = Colors[scheme];

  return {
    ...base,
    surface: base.card,
    surfaceMuted: scheme === 'light' ? '#F0EFEB' : '#1A2332',
    overlay: scheme === 'light' ? 'rgba(26, 26, 26, 0.45)' : 'rgba(0, 0, 0, 0.55)',
    shadow: scheme === 'light' ? '#1C1917' : '#000000',
    accentSoft: `${base.tint}22`,
    featuredSoft: `${base.featured}33`,
  };
}

export const markerAccents = [
  '#1B7D4E',
  '#2563EB',
  '#9333EA',
  '#DB2777',
  '#EA580C',
  '#0891B2',
] as const;

export function getMarkerAccent(categoryId: string | undefined, tint: string): string {
  if (!categoryId) {
    return tint;
  }

  let hash = 0;
  for (let index = 0; index < categoryId.length; index += 1) {
    hash = categoryId.charCodeAt(index) + ((hash << 5) - hash);
  }

  return markerAccents[Math.abs(hash) % markerAccents.length] ?? tint;
}

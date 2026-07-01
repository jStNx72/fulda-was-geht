import { Platform, ViewStyle } from 'react-native';

import { ColorScheme } from '@/lib/ui/tokens/colors';

type ShadowLevel = 'sm' | 'md' | 'lg';

export function getShadow(scheme: ColorScheme, level: ShadowLevel = 'md'): ViewStyle {
  const shadowColor = scheme === 'light' ? '#1C1917' : '#000000';

  const presets = {
    sm: {
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: scheme === 'light' ? 0.06 : 0.24,
      shadowRadius: 3,
      elevation: 2,
    },
    md: {
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: scheme === 'light' ? 0.08 : 0.28,
      shadowRadius: 10,
      elevation: 4,
    },
    lg: {
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: scheme === 'light' ? 0.12 : 0.32,
      shadowRadius: 18,
      elevation: 8,
    },
  } satisfies Record<ShadowLevel, ViewStyle>;

  if (Platform.OS === 'android') {
    return {
      elevation: presets[level].elevation,
    };
  }

  return {
    shadowColor,
    ...presets[level],
  };
}

import { useMemo } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import {
  ColorScheme,
  getSemanticColors,
  getShadow,
  radius,
  SemanticColors,
  spacing,
  typography,
} from '@/lib/ui/tokens';

export function useUiTokens() {
  const scheme = (useColorScheme() ?? 'light') as ColorScheme;

  return useMemo(
    () => ({
      scheme,
      colors: getSemanticColors(scheme),
      spacing,
      radius,
      typography,
      shadow: (level: 'sm' | 'md' | 'lg' = 'md') => getShadow(scheme, level),
    }),
    [scheme],
  );
}

export type UiTokens = ReturnType<typeof useUiTokens>;

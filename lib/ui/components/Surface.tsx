import { ReactNode } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type SurfaceProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  muted?: boolean;
  elevated?: boolean;
  padding?: number;
};

export function Surface({
  children,
  style,
  muted = false,
  elevated = true,
  padding,
}: SurfaceProps) {
  const { colors, radius, spacing, shadow } = useUiTokens();

  return (
    <View
      style={[
        {
          backgroundColor: muted ? colors.surfaceMuted : colors.surface,
          borderRadius: radius.lg,
          padding: padding ?? spacing.lg,
        },
        elevated ? shadow('sm') : null,
        style,
      ]}>
      {children}
    </View>
  );
}

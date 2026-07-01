import { StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type BadgeTone = 'default' | 'accent' | 'featured' | 'muted';

type BadgeProps = {
  label: string;
  icon?: string;
  tone?: BadgeTone;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export function Badge({ label, icon, tone = 'default', style, textStyle }: BadgeProps) {
  const { colors, radius, spacing, typography } = useUiTokens();

  const toneStyles = {
    default: {
      backgroundColor: colors.surfaceMuted,
      color: colors.text,
    },
    accent: {
      backgroundColor: colors.accentSoft,
      color: colors.tint,
    },
    featured: {
      backgroundColor: colors.featuredSoft,
      color: colors.featured,
    },
    muted: {
      backgroundColor: `${colors.muted}18`,
      color: colors.muted,
    },
  }[tone];

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          alignSelf: 'flex-start',
          gap: spacing.xs,
          paddingHorizontal: spacing.sm + 2,
          paddingVertical: spacing.xs + 2,
          borderRadius: radius.full,
        },
        { backgroundColor: toneStyles.backgroundColor },
        style,
      ]}>
      {icon ? <Text style={{ fontSize: 13, lineHeight: 16 }}>{icon}</Text> : null}
      <Text style={[typography.caption, { color: toneStyles.color }, textStyle]}>{label}</Text>
    </View>
  );
}

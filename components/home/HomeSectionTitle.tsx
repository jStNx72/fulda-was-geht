import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type HomeSectionTitleProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export function HomeSectionTitle({
  title,
  subtitle,
  actionLabel,
  onActionPress,
}: HomeSectionTitleProps) {
  const { colors, typography } = useUiTokens();

  return (
    <View style={styles.container}>
      <View style={styles.copy}>
        <Text style={[typography.title, { color: colors.text, fontSize: 24, lineHeight: 30 }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[typography.meta, { color: colors.muted, marginTop: 4 }]}>{subtitle}</Text>
        ) : null}
      </View>

      {actionLabel && onActionPress ? (
        <Pressable onPress={onActionPress} hitSlop={8}>
          <Text style={[typography.caption, { color: colors.tint }]}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  copy: {
    flex: 1,
  },
});

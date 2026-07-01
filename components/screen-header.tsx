import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
};

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography } = useUiTokens();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + spacing.md, backgroundColor: colors.background },
      ]}>
      <Text style={[typography.display, { color: colors.text }]}>{title}</Text>
      {subtitle ? (
        <Text style={[typography.meta, { color: colors.muted, marginTop: spacing.xs }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});

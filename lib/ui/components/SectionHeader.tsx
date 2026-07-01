import { StyleSheet, Text, View } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  const { colors, spacing, typography } = useUiTokens();

  return (
    <View style={styles.container}>
      <Text style={[typography.headline, { color: colors.text }]}>{title}</Text>
      {subtitle ? (
        <Text style={[typography.meta, { color: colors.muted, marginTop: spacing.xs }]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    marginTop: 4,
  },
});

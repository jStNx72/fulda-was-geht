import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useUiTokens } from '@/lib/ui/useUiTokens';

export function HomeHeader() {
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, shadow } = useUiTokens();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.row}>
        <View style={styles.copy}>
          <Text style={[typography.display, styles.greeting, { color: colors.text }]}>
            Was geht heute?
          </Text>
          <Text style={[typography.meta, { color: colors.muted }]}>Entdecke Events in Fulda</Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.avatar,
            { backgroundColor: colors.surface, ...shadow('sm'), opacity: pressed ? 0.9 : 1 },
          ]}>
          <Ionicons name="person-outline" size={20} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  greeting: {
    fontSize: 30,
    lineHeight: 36,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type HomeSearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
};

export function HomeSearchBar({ value, onChangeText }: HomeSearchBarProps) {
  const { colors, radius, spacing, typography, shadow } = useUiTokens();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderRadius: radius.xl,
          ...shadow('md'),
        },
      ]}>
      <Ionicons name="search" size={20} color={colors.muted} style={styles.icon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Suche nach Events..."
        placeholderTextColor={colors.muted}
        style={[typography.bodyMedium, styles.input, { color: colors.text }]}
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 8,
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
  },
});

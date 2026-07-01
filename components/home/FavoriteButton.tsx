import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type FavoriteButtonProps = {
  active: boolean;
  onPress: () => void;
  variant?: 'overlay' | 'surface';
};

export function FavoriteButton({ active, onPress, variant = 'surface' }: FavoriteButtonProps) {
  const { colors, shadow } = useUiTokens();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        variant === 'overlay'
          ? { backgroundColor: 'rgba(255,255,255,0.18)' }
          : { backgroundColor: colors.surface, ...shadow('sm') },
        { opacity: pressed ? 0.85 : 1 },
      ]}>
      <Ionicons
        name={active ? 'heart' : 'heart-outline'}
        size={18}
        color={active ? colors.featured : variant === 'overlay' ? '#FFFFFF' : colors.text}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { radius } from '@/lib/ui/tokens';
import { useUiTokens } from '@/lib/ui/useUiTokens';

type EventHeroImageProps = {
  imageUrl: string | null;
  categoryIcon: string;
};

export function EventHeroImage({ imageUrl, categoryIcon }: EventHeroImageProps) {
  const { colors } = useUiTokens();

  if (imageUrl) {
    return (
      <View style={styles.wrapper}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          contentFit="cover"
          transition={240}
        />
        <View style={[styles.bottomFade, { backgroundColor: colors.background }]} />
      </View>
    );
  }

  return (
    <View style={[styles.placeholder, { backgroundColor: colors.accentSoft }]}>
      <Text style={styles.placeholderIcon}>{categoryIcon}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 280,
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 48,
    opacity: 0.35,
  },
  placeholder: {
    width: '100%',
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  placeholderIcon: {
    fontSize: 72,
    lineHeight: 80,
  },
});

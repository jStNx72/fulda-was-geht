import { Image } from 'expo-image';
import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type EventImageProps = {
  imageUrl?: string | null;
  categoryIcon: string;
  height: number;
  borderRadius?: number;
  overlay?: ReactNode;
};

export function EventImage({
  imageUrl,
  categoryIcon,
  height,
  borderRadius = 0,
  overlay,
}: EventImageProps) {
  const { colors } = useUiTokens();

  return (
    <View style={[styles.wrapper, { height, borderRadius, overflow: 'hidden' }]}>
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={260}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.placeholder, { backgroundColor: colors.accentSoft }]}>
          <Text style={styles.placeholderIcon}>{categoryIcon}</Text>
        </View>
      )}
      {overlay}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    backgroundColor: '#E7E5E4',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: {
    fontSize: 56,
    lineHeight: 64,
  },
});

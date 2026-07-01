import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { Marker } from 'react-native-maps';

import { getLocationDisplayName } from '@/components/event/eventLocation';
import { getMarkerAccent } from '@/lib/ui/tokens';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Event } from '@/lib/types/domain';

type MapMarkerProps = {
  event: Event;
  onPress: (eventId: string) => void;
};

export function MapMarker({ event, onPress }: MapMarkerProps) {
  const { colors, shadow } = useUiTokens();
  const [pressed, setPressed] = useState(false);
  const pulse = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const isFeatured = event.status === 'featured';
  const accent = getMarkerAccent(event.category_id, colors.tint);
  const icon = event.category?.icon ?? '📍';
  const markerDescription = getLocationDisplayName(event);

  useEffect(() => {
    if (!isFeatured) {
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1400,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [isFeatured, pulse]);

  const pulseScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.8],
  });

  const pulseOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.45, 0],
  });

  function handleMarkerPress() {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.12, useNativeDriver: true, speed: 28, bounciness: 6 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 24, bounciness: 4 }),
    ]).start();
    onPress(event.id);
  }

  return (
    <Marker
      coordinate={{ latitude: event.latitude!, longitude: event.longitude! }}
      title={event.title}
      description={markerDescription}
      onPress={handleMarkerPress}
      tracksViewChanges={pressed || isFeatured}>
      <Pressable onPressIn={() => setPressed(true)} onPressOut={() => setPressed(false)}>
        <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
          {isFeatured ? (
            <Animated.View
              style={[
                styles.pulse,
                {
                  backgroundColor: colors.featured,
                  opacity: pulseOpacity,
                  transform: [{ scale: pulseScale }],
                },
              ]}
            />
          ) : null}

          <View style={[styles.halo, { backgroundColor: `${accent}22` }, shadow('sm')]} />

          <View style={[styles.pinHead, { backgroundColor: colors.surface, borderColor: accent }]}>
            <Text style={styles.icon}>{icon}</Text>
            {isFeatured ? (
              <View style={[styles.featuredDot, { backgroundColor: colors.featured, borderColor: colors.surface }]} />
            ) : null}
          </View>

          <View style={[styles.pinTail, { borderTopColor: accent }]} />
        </Animated.View>
      </Pressable>
    </Marker>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    width: 52,
    height: 62,
  },
  pulse: {
    position: 'absolute',
    top: 4,
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  halo: {
    position: 'absolute',
    top: 8,
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  pinHead: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
    lineHeight: 24,
  },
  featuredDot: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  pinTail: {
    width: 0,
    height: 0,
    marginTop: -2,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
});

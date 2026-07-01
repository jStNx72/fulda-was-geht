import { useCallback } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import MapView from 'react-native-maps';
import { useRouter } from 'expo-router';

import { EventMapMarker } from '@/components/event-map-marker';
import { hasNavigableCoordinates } from '@/components/event/eventLocation';
import { Surface } from '@/lib/ui/components/Surface';
import { spacing } from '@/lib/ui/tokens';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { useMapEvents } from '@/lib/hooks/events/useMapEvents';
import { FULDA_REGION } from '@/lib/types/domain';

export default function MapScreen() {
  const router = useRouter();
  const { colors, typography } = useUiTokens();

  const { events, loading, error } = useMapEvents();

  const handleMarkerPress = useCallback(
    (eventId: string) => {
      router.push({ pathname: '/event/[id]', params: { id: eventId } });
    },
    [router],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <MapView
        style={styles.map}
        initialRegion={FULDA_REGION}
        showsUserLocation={false}
        mapPadding={{ top: spacing.lg, right: spacing.lg, bottom: 100, left: spacing.lg }}>
        {events.filter(hasNavigableCoordinates).map((event) => (
          <EventMapMarker key={event.id} event={event} onPress={handleMarkerPress} />
        ))}
      </MapView>

      <View style={styles.topBadge}>
        <Surface padding={spacing.sm + 2} elevated>
          <Text style={[typography.caption, { color: colors.text }]}>
            {events.length} Events in der Nähe
          </Text>
        </Surface>
      </View>

      {loading ? (
        <View style={[styles.overlay, styles.centeredOverlay, { backgroundColor: `${colors.background}CC` }]}>
          <ActivityIndicator color={colors.tint} size="large" />
        </View>
      ) : null}

      {!loading && error ? (
        <View style={styles.banner}>
          <Surface muted>
            <Text style={[typography.meta, { color: colors.muted, textAlign: 'center' }]}>
              Events konnten nicht geladen werden: {error}
            </Text>
          </Surface>
        </View>
      ) : null}

      {!loading && !error && events.length === 0 ? (
        <View style={styles.banner}>
          <Surface muted>
            <Text style={[typography.meta, { color: colors.muted, textAlign: 'center' }]}>
              Aktuell keine Events mit Standort auf der Karte.
            </Text>
          </Surface>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  topBadge: {
    position: 'absolute',
    top: 56,
    alignSelf: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  centeredOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  banner: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
  },
});

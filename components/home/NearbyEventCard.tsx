import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/lib/ui/components/Badge';
import { Card } from '@/lib/ui/components/Card';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Event } from '@/lib/types/domain';

import { FavoriteButton } from '@/components/home/FavoriteButton';
import { formatDistanceKm, formatEventTime } from '@/lib/ui/homeLayout';

type NearbyEventCardProps = {
  event: Event;
  saved: boolean;
  onToggleSave: () => void;
  onPress: () => void;
  onOpenMap: () => void;
};

export function NearbyEventCard({
  event,
  saved,
  onToggleSave,
  onPress,
  onOpenMap,
}: NearbyEventCardProps) {
  const { colors, radius, typography, shadow } = useUiTokens();
  const distance = formatDistanceKm(event) ?? 'In Fulda';

  return (
    <Card
      onPress={onPress}
      style={styles.wrapper}
      contentStyle={{ borderRadius: radius.lg, ...shadow('sm') }}>
      <View style={styles.row}>
        <View style={[styles.distanceBadge, { backgroundColor: colors.accentSoft }]}>
          <Ionicons name="navigate-outline" size={14} color={colors.tint} />
          <Text style={[typography.caption, { color: colors.tint, fontWeight: '700' }]}>
            {distance}
          </Text>
        </View>
        <FavoriteButton active={saved} onPress={onToggleSave} />
      </View>

      <Text style={[typography.headline, styles.title, { color: colors.text }]} numberOfLines={2}>
        {event.title}
      </Text>

      <View style={styles.metaRow}>
        <Text style={[typography.meta, { color: colors.muted }]}>
          {formatEventTime(event.start_datetime)} Uhr
        </Text>
        <Text style={[typography.meta, { color: colors.muted }]}>·</Text>
        <Text style={[typography.meta, { color: colors.muted }]} numberOfLines={1}>
          {event.location_name ?? 'Fulda'}
        </Text>
      </View>

      {event.category ? (
        <View style={styles.badgeWrap}>
          <Badge label={event.category.name} icon={event.category.icon} tone="muted" />
        </View>
      ) : null}

      <Pressable
        onPress={onOpenMap}
        style={({ pressed }) => [
          styles.mapCta,
          { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.88 : 1 },
        ]}>
        <Ionicons name="map-outline" size={16} color={colors.tint} />
        <Text style={[typography.caption, { color: colors.tint }]}>Auf Karte anzeigen</Text>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 14,
  },
  title: {
    paddingHorizontal: 14,
    marginTop: 10,
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  badgeWrap: {
    paddingHorizontal: 14,
    marginTop: 10,
  },
  mapCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    margin: 14,
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 12,
  },
});

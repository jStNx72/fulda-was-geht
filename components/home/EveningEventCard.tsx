import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/lib/ui/components/Badge';
import { Card } from '@/lib/ui/components/Card';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Event } from '@/lib/types/domain';

import { EventImage } from '@/components/home/EventImage';
import { FavoriteButton } from '@/components/home/FavoriteButton';
import { formatDistanceKm, formatEventTime } from '@/lib/ui/homeLayout';

type EveningEventCardProps = {
  event: Event;
  saved: boolean;
  onToggleSave: () => void;
  onPress: () => void;
};

export function EveningEventCard({ event, saved, onToggleSave, onPress }: EveningEventCardProps) {
  const { colors, radius, typography, shadow } = useUiTokens();
  const categoryIcon = event.category?.icon ?? '📅';
  const distance = formatDistanceKm(event);

  return (
    <Card
      onPress={onPress}
      style={styles.wrapper}
      contentStyle={{ borderRadius: radius.xl, ...shadow('md') }}>
      <View style={styles.row}>
        <View style={styles.imageWrap}>
          <EventImage
            imageUrl={event.image_url}
            categoryIcon={categoryIcon}
            height={112}
            borderRadius={radius.lg}
          />
        </View>
        <View style={styles.content}>
          <View style={styles.topRow}>
            {event.category ? (
              <Badge label={event.category.name} icon={event.category.icon} tone="muted" />
            ) : (
              <View />
            )}
            <FavoriteButton active={saved} onPress={onToggleSave} />
          </View>
          <Text style={[typography.headline, { color: colors.text }]} numberOfLines={2}>
            {event.title}
          </Text>
          <Text style={[typography.meta, { color: colors.muted }]}>
            {formatEventTime(event.start_datetime)} Uhr
          </Text>
          <Text style={[typography.caption, { color: colors.text }]} numberOfLines={1}>
            {event.location_name ?? 'Fulda'}
          </Text>
          {distance ? (
            <Text style={[typography.meta, { color: colors.tint }]}>{distance} entfernt</Text>
          ) : null}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    padding: 12,
    gap: 12,
  },
  imageWrap: {
    width: 112,
  },
  content: {
    flex: 1,
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
});

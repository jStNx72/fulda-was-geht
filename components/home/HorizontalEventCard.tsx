import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/lib/ui/components/Badge';
import { Card } from '@/lib/ui/components/Card';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Event } from '@/lib/types/domain';

import { EventImage } from '@/components/home/EventImage';
import { FavoriteButton } from '@/components/home/FavoriteButton';
import { formatEventDayLabel, formatEventTime } from '@/lib/ui/homeLayout';

type HorizontalEventCardProps = {
  event: Event;
  saved: boolean;
  onToggleSave: () => void;
  onPress: () => void;
};

export function HorizontalEventCard({ event, saved, onToggleSave, onPress }: HorizontalEventCardProps) {
  const { colors, radius, typography, shadow } = useUiTokens();
  const categoryIcon = event.category?.icon ?? '📅';

  return (
    <Card
      onPress={onPress}
      style={styles.wrapper}
      contentStyle={{ width: 260, borderRadius: radius.xl, ...shadow('md') }}>
      <EventImage imageUrl={event.image_url} categoryIcon={categoryIcon} height={168} borderRadius={radius.xl} />
      <View style={styles.content}>
        <View style={styles.topRow}>
          {event.category ? (
            <Badge label={event.category.name} icon={event.category.icon} tone="accent" />
          ) : null}
          <FavoriteButton active={saved} onPress={onToggleSave} />
        </View>
        <Text style={[typography.headline, { color: colors.text }]} numberOfLines={2}>
          {event.title}
        </Text>
        <Text style={[typography.meta, { color: colors.muted }]}>
          {formatEventDayLabel(event.start_datetime)} · {formatEventTime(event.start_datetime)} Uhr
        </Text>
        <Text style={[typography.caption, { color: colors.text }]} numberOfLines={1}>
          {event.location_name ?? 'Fulda'}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginRight: 16,
  },
  content: {
    padding: 14,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
});

import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/lib/ui/components/Badge';
import { Card } from '@/lib/ui/components/Card';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { formatEventDateTime, formatPrice } from '@/lib/format';
import { Event } from '@/lib/types/domain';

type EventCardProps = {
  event: Event;
  onPress: () => void;
};

export function EventCard({ event, onPress }: EventCardProps) {
  const { colors, spacing, typography } = useUiTokens();
  const categoryIcon = event.category?.icon ?? '📅';
  const isFeatured = event.status === 'featured';

  return (
    <Card onPress={onPress} style={styles.card}>
      {event.image_url ? (
        <Image source={{ uri: event.image_url }} style={styles.image} contentFit="cover" transition={220} />
      ) : (
        <View style={[styles.imagePlaceholder, { backgroundColor: colors.accentSoft }]}>
          <Text style={styles.placeholderIcon}>{categoryIcon}</Text>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.badgeRow}>
          {event.category ? (
            <Badge
              label={event.category.name}
              icon={event.category.icon}
              tone={isFeatured ? 'featured' : 'accent'}
            />
          ) : null}
          {isFeatured ? <Badge label="Highlight" tone="featured" /> : null}
        </View>

        <Text style={[typography.title, styles.title, { color: colors.text }]} numberOfLines={2}>
          {event.title}
        </Text>

        <Text style={[typography.meta, { color: colors.muted }]}>
          {formatEventDateTime(event.start_datetime)}
        </Text>

        <Text style={[typography.bodyMedium, { color: colors.text }]} numberOfLines={1}>
          {event.location_name ?? 'Ort folgt'}
        </Text>

        <Text style={[typography.caption, styles.price, { color: colors.tint }]}>
          {formatPrice(event.price ?? null)}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 0,
  },
  image: {
    width: '100%',
    height: 156,
  },
  imagePlaceholder: {
    width: '100%',
    height: 156,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: {
    fontSize: 48,
    lineHeight: 56,
  },
  content: {
    padding: 16,
    gap: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  title: {
    marginBottom: 2,
  },
  price: {
    marginTop: 4,
  },
});

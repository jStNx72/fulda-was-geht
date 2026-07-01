import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { EVENT_CATEGORIES, Event } from '@/types/event';

type EventCardProps = {
  event: Event;
  onPress: () => void;
};

function formatEventDate(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString('de-DE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function EventCard({ event, onPress }: EventCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <View style={styles.header}>
        <ThemedText type="defaultSemiBold" style={styles.title} numberOfLines={2}>
          {event.title}
        </ThemedText>
        {event.status === 'featured' ? (
          <View style={[styles.badge, { backgroundColor: colors.featured }]}>
            <ThemedText style={styles.badgeText}>Featured</ThemedText>
          </View>
        ) : null}
      </View>

      <ThemedText style={[styles.category, { color: colors.tint }]}>
        {EVENT_CATEGORIES[event.category]}
      </ThemedText>

      <ThemedText style={[styles.meta, { color: colors.muted }]}>
        {formatEventDate(event.startDate)} · {event.locationName}
      </ThemedText>

      {event.price ? (
        <ThemedText style={[styles.price, { color: colors.text }]}>{event.price}</ThemedText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 17,
    lineHeight: 22,
  },
  badge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  category: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  meta: {
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
});

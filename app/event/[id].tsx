import { ScrollView, StyleSheet, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { getEventById } from '@/data/mock-events';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { EVENT_CATEGORIES } from '@/types/event';

function formatEventDate(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const event = id ? getEventById(id) : undefined;

  if (!event) {
    return (
      <ThemedView style={styles.centered}>
        <Stack.Screen options={{ title: 'Event nicht gefunden' }} />
        <ThemedText type="subtitle">Event nicht gefunden</ThemedText>
        <ThemedText style={{ color: colors.muted, marginTop: 8 }}>
          Dieses Event existiert nicht oder wurde entfernt.
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: event.title }} />
      <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
        {event.status === 'featured' ? (
          <View style={[styles.featuredBadge, { backgroundColor: colors.featured }]}>
            <ThemedText style={styles.featuredText}>Featured Event</ThemedText>
          </View>
        ) : null}

        <ThemedText type="title" style={styles.title}>
          {event.title}
        </ThemedText>

        <ThemedText style={[styles.category, { color: colors.tint }]}>
          {EVENT_CATEGORIES[event.category]}
        </ThemedText>

        <View style={[styles.infoBlock, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <InfoRow label="Wann" value={formatEventDate(event.startDate)} colors={colors} />
          <InfoRow label="Wo" value={event.locationName} colors={colors} />
          {event.price ? <InfoRow label="Preis" value={event.price} colors={colors} /> : null}
          <InfoRow label="Veranstalter" value={event.organizer} colors={colors} isLast />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Beschreibung
        </ThemedText>
        <ThemedText style={styles.description}>{event.description}</ThemedText>
      </ScrollView>
    </>
  );
}

function InfoRow({
  label,
  value,
  colors,
  isLast = false,
}: {
  label: string;
  value: string;
  colors: (typeof Colors)['light'];
  isLast?: boolean;
}) {
  return (
    <View style={[styles.infoRow, !isLast && { borderBottomColor: colors.border, borderBottomWidth: 1 }]}>
      <ThemedText style={[styles.infoLabel, { color: colors.muted }]}>{label}</ThemedText>
      <ThemedText style={styles.infoValue}>{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
  },
  category: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 20,
  },
  infoBlock: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 24,
  },
  infoRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
});

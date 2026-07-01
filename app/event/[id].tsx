import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';

import { EventHeroImage } from '@/components/event-hero-image';
import { EventLocationSection } from '@/components/event/EventLocationSection';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Badge } from '@/lib/ui/components/Badge';
import { Surface } from '@/lib/ui/components/Surface';
import { spacing } from '@/lib/ui/tokens';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { useEvent } from '@/lib/hooks/events/useEvent';
import { formatEventDateRange, formatPrice } from '@/lib/format';

function InfoRow({
  label,
  value,
  isLast = false,
}: {
  label: string;
  value: string;
  isLast?: boolean;
}) {
  const { colors, spacing, typography } = useUiTokens();

  return (
    <View
      style={[
        styles.infoRow,
        !isLast && { borderBottomColor: `${colors.border}88`, borderBottomWidth: StyleSheet.hairlineWidth },
      ]}>
      <Text style={[typography.label, { color: colors.muted }]}>{label}</Text>
      <Text style={[typography.bodyMedium, { color: colors.text, marginTop: spacing.xs }]}>{value}</Text>
    </View>
  );
}

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, typography } = useUiTokens();

  const { event, loading, error } = useEvent(id);

  async function openTicketLink(url: string) {
    await openBrowserAsync(url, {
      presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
    });
  }

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <Stack.Screen options={{ title: 'Event', headerBackTitle: 'Zurück' }} />
        <ActivityIndicator color={colors.tint} size="large" />
      </ThemedView>
    );
  }

  if (error || !event) {
    return (
      <ThemedView style={styles.centered}>
        <Stack.Screen options={{ title: 'Event nicht gefunden', headerBackTitle: 'Zurück' }} />
        <ThemedText type="headline">Event nicht gefunden</ThemedText>
        <ThemedText type="meta" style={[styles.errorText, { color: colors.muted }]}>
          {error ?? 'Dieses Event existiert nicht oder wurde entfernt.'}
        </ThemedText>
      </ThemedView>
    );
  }

  const categoryIcon = event.category?.icon ?? '📅';
  const isFeatured = event.status === 'featured';

  return (
    <>
      <Stack.Screen options={{ title: event.title, headerBackTitle: 'Zurück' }} />
      <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
        <EventHeroImage imageUrl={event.image_url ?? null} categoryIcon={categoryIcon} />

        <View style={styles.body}>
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

          <Text style={[typography.display, styles.title, { color: colors.text, fontSize: 28, lineHeight: 34 }]}>
            {event.title}
          </Text>

          <Surface style={styles.infoBlock} padding={0}>
            <InfoRow
              label="Wann"
              value={formatEventDateRange(event.start_datetime, event.end_datetime ?? null)}
            />
            <EventLocationSection event={event} />
            <InfoRow label="Preis" value={formatPrice(event.price ?? null)} isLast />
          </Surface>

          <Text style={[typography.headline, styles.sectionTitle, { color: colors.text }]}>
            Beschreibung
          </Text>
          <Text style={[typography.body, { color: colors.text }]}>{event.description ?? ''}</Text>

          {event.ticket_link ? (
            <Pressable
              onPress={() => openTicketLink(event.ticket_link!)}
              style={({ pressed }) => [
                styles.ticketButton,
                { backgroundColor: colors.tint, opacity: pressed ? 0.88 : 1 },
              ]}>
              <Text style={styles.ticketButtonText}>Tickets / Mehr Infos</Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  errorText: {
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  content: {
    paddingBottom: 40,
  },
  body: {
    padding: spacing.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.lg,
  },
  infoBlock: {
    marginBottom: spacing.xl,
    overflow: 'hidden',
  },
  infoRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md + 2,
  },
  sectionTitle: {
    marginBottom: spacing.sm,
  },
  ticketButton: {
    marginTop: spacing.xl,
    borderRadius: 14,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  ticketButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ScreenHeader } from '@/components/screen-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { getApprovedEvents } from '@/data/mock-events';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { EVENT_CATEGORIES } from '@/types/event';

export default function MapScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const events = getApprovedEvents();

  return (
    <ThemedView style={styles.container}>
      <ScreenHeader title="Karte" subtitle="Events in deiner Nähe" />

      <View style={[styles.mapPlaceholder, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <ThemedText type="defaultSemiBold" style={styles.placeholderTitle}>
          Kartenansicht folgt
        </ThemedText>
        <ThemedText style={[styles.placeholderText, { color: colors.muted }]}>
          Hier kommt die native Karte mit Event-Pins. Bis dahin findest du alle Standorte in der
          Liste unten.
        </ThemedText>
      </View>

      <ThemedText type="subtitle" style={styles.sectionTitle}>
        Standorte ({events.length})
      </ThemedText>

      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push({ pathname: '/event/[id]', params: { id: item.id } })}
            style={({ pressed }) => [
              styles.locationRow,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                opacity: pressed ? 0.85 : 1,
              },
            ]}>
            <View style={[styles.pin, { backgroundColor: colors.tint }]} />
            <View style={styles.locationContent}>
              <ThemedText type="defaultSemiBold" numberOfLines={1}>
                {item.title}
              </ThemedText>
              <ThemedText style={[styles.locationMeta, { color: colors.muted }]} numberOfLines={1}>
                {item.locationName} · {EVENT_CATEGORIES[item.category]}
              </ThemedText>
            </View>
          </Pressable>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapPlaceholder: {
    marginHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1,
    padding: 20,
    minHeight: 140,
    justifyContent: 'center',
  },
  placeholderTitle: {
    fontSize: 16,
    marginBottom: 6,
  },
  placeholderText: {
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    marginTop: 20,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  pin: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  locationContent: {
    flex: 1,
    gap: 2,
  },
  locationMeta: {
    fontSize: 13,
  },
});

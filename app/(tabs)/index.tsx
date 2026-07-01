import { FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import { EventCard } from '@/components/event-card';
import { ScreenHeader } from '@/components/screen-header';
import { ThemedView } from '@/components/themed-view';
import { getApprovedEvents } from '@/data/mock-events';

export default function FeedScreen() {
  const router = useRouter();
  const events = getApprovedEvents();

  return (
    <ThemedView style={styles.container}>
      <ScreenHeader title="Was geht?" subtitle="Events in Fulda & Umgebung" />
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onPress={() => router.push({ pathname: '/event/[id]', params: { id: item.id } })}
          />
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});

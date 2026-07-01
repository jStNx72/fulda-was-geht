import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { FeaturedHeroCard } from '@/components/home/FeaturedHeroCard';
import { EveningEventCard } from '@/components/home/EveningEventCard';
import { HomeFilterChips } from '@/components/home/HomeFilterChips';
import { HomeHeader } from '@/components/home/HomeHeader';
import { HomeSearchBar } from '@/components/home/HomeSearchBar';
import { HomeSectionTitle } from '@/components/home/HomeSectionTitle';
import { HorizontalEventCard } from '@/components/home/HorizontalEventCard';
import { NearbyEventCard } from '@/components/home/NearbyEventCard';
import {
  filterEventsBySearch,
  partitionHomeEvents,
} from '@/lib/ui/homeLayout';
import { ThemedView } from '@/components/themed-view';
import { useCategories } from '@/lib/hooks/categories/useCategories';
import { useFeedEvents } from '@/lib/hooks/events/useFeedEvents';
import { FadeInView } from '@/lib/ui/components/FadeInView';
import { spacing } from '@/lib/ui/tokens';
import { useUiTokens } from '@/lib/ui/useUiTokens';

function HomeEmptyState({ hasFilter }: { hasFilter: boolean }) {
  const { colors, typography } = useUiTokens();

  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyEmoji}>✨</Text>
      <Text style={[typography.headline, { color: colors.text, textAlign: 'center' }]}>
        {hasFilter ? 'Keine passenden Events' : 'Gerade ist es ruhig'}
      </Text>
      <Text style={[typography.meta, { color: colors.muted, textAlign: 'center', marginTop: 8 }]}>
        {hasFilter
          ? 'Probiere einen anderen Filter oder such nach etwas anderem.'
          : 'Schau bald wieder vorbei – in Fulda passiert immer etwas.'}
      </Text>
    </View>
  );
}

export default function FeedScreen() {
  const router = useRouter();
  const { colors } = useUiTokens();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [savedEventIds, setSavedEventIds] = useState<Set<string>>(new Set());

  const {
    categories,
    loading: categoriesLoading,
    error: categoriesError,
    refresh: refreshCategories,
  } = useCategories();
  const { events, loading: eventsLoading, error: eventsError, refresh: refreshEvents } =
    useFeedEvents(selectedCategoryId);

  const filteredEvents = useMemo(
    () => filterEventsBySearch(events, searchQuery),
    [events, searchQuery],
  );

  const sections = useMemo(() => partitionHomeEvents(filteredEvents), [filteredEvents]);

  const toggleSaved = useCallback((eventId: string) => {
    setSavedEventIds((current) => {
      const next = new Set(current);
      if (next.has(eventId)) {
        next.delete(eventId);
      } else {
        next.add(eventId);
      }
      return next;
    });
  }, []);

  const openEvent = useCallback(
    (eventId: string) => {
      router.push({ pathname: '/event/[id]', params: { id: eventId } });
    },
    [router],
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([refreshEvents(), refreshCategories()]);
    } catch {
      // errors are stored in respective stores
    } finally {
      setRefreshing(false);
    }
  }, [refreshEvents, refreshCategories]);

  const loading = categoriesLoading || eventsLoading;
  const error = categoriesError ?? eventsError;
  const hasContent = filteredEvents.length > 0;

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <HomeHeader />
        <ActivityIndicator color={colors.tint} size="large" style={{ marginTop: 48 }} />
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.container}>
        <HomeHeader />
        <View style={styles.errorContainer}>
          <Text style={{ color: colors.text, fontSize: 18, fontWeight: '600' }}>
            Events konnten nicht geladen werden
          </Text>
          <Text style={{ color: colors.muted, marginTop: 8 }}>{error}</Text>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.tint} />
        }>
        <HomeHeader />
        <HomeSearchBar value={searchQuery} onChangeText={setSearchQuery} />

        {categories.length > 0 ? (
          <HomeFilterChips
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
          />
        ) : null}

        {!hasContent ? (
          <HomeEmptyState hasFilter={!!selectedCategoryId || searchQuery.trim().length > 0} />
        ) : (
          <>
            {sections.featured ? (
              <FadeInView>
                <FeaturedHeroCard
                  event={sections.featured}
                  saved={savedEventIds.has(sections.featured.id)}
                  onToggleSave={() => toggleSaved(sections.featured!.id)}
                  onPress={() => openEvent(sections.featured!.id)}
                />
              </FadeInView>
            ) : null}

            {sections.today.length > 0 ? (
              <>
                <HomeSectionTitle title="Heute in Fulda" />
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}>
                  {sections.today.map((event, index) => (
                    <FadeInView key={event.id} delay={index * 50}>
                      <HorizontalEventCard
                        event={event}
                        saved={savedEventIds.has(event.id)}
                        onToggleSave={() => toggleSaved(event.id)}
                        onPress={() => openEvent(event.id)}
                      />
                    </FadeInView>
                  ))}
                </ScrollView>
              </>
            ) : null}

            {sections.evening.length > 0 ? (
              <>
                <HomeSectionTitle title="Heute Abend" />
                {sections.evening.map((event, index) => (
                  <FadeInView key={event.id} delay={index * 40}>
                    <EveningEventCard
                      event={event}
                      saved={savedEventIds.has(event.id)}
                      onToggleSave={() => toggleSaved(event.id)}
                      onPress={() => openEvent(event.id)}
                    />
                  </FadeInView>
                ))}
              </>
            ) : null}

            {sections.nearby.length > 0 ? (
              <>
                <HomeSectionTitle
                  title="In deiner Nähe"
                  subtitle="Events mit Standort rund um Fulda"
                  actionLabel="Karte öffnen"
                  onActionPress={() => router.push('/(tabs)/map')}
                />
                {sections.nearby.map((event, index) => (
                  <FadeInView key={event.id} delay={index * 40}>
                    <NearbyEventCard
                      event={event}
                      saved={savedEventIds.has(event.id)}
                      onToggleSave={() => toggleSaved(event.id)}
                      onPress={() => openEvent(event.id)}
                      onOpenMap={() => router.push('/(tabs)/map')}
                    />
                  </FadeInView>
                ))}
              </>
            ) : null}
          </>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  horizontalList: {
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  emptyState: {
    paddingHorizontal: 32,
    paddingVertical: 64,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 42,
    lineHeight: 48,
    marginBottom: 12,
  },
  errorContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  bottomSpacer: {
    height: 48,
  },
});

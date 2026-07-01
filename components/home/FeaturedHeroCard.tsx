import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/lib/ui/components/Badge';
import { Card } from '@/lib/ui/components/Card';
import { formatEventDateTime } from '@/lib/format';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Event } from '@/lib/types/domain';

import { EventImage } from '@/components/home/EventImage';
import { FavoriteButton } from '@/components/home/FavoriteButton';

const HERO_HEIGHT = Dimensions.get('window').height * 0.4;

type FeaturedHeroCardProps = {
  event: Event;
  saved: boolean;
  onToggleSave: () => void;
  onPress: () => void;
};

export function FeaturedHeroCard({ event, saved, onToggleSave, onPress }: FeaturedHeroCardProps) {
  const { colors, radius, typography, shadow } = useUiTokens();
  const categoryIcon = event.category?.icon ?? '📅';

  return (
    <Card onPress={onPress} style={styles.wrapper} contentStyle={{ borderRadius: radius.xxl, ...shadow('lg') }}>
      <EventImage
        imageUrl={event.image_url}
        categoryIcon={categoryIcon}
        height={HERO_HEIGHT}
        borderRadius={radius.xxl}
        overlay={
          <>
            <LinearGradient
              colors={['transparent', 'rgba(28,25,23,0.25)', 'rgba(28,25,23,0.82)']}
              locations={[0.35, 0.65, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.topRow}>
              <Badge
                label={event.category?.name ?? 'Event'}
                icon={event.category?.icon}
                tone="featured"
              />
              <FavoriteButton active={saved} onPress={onToggleSave} variant="overlay" />
            </View>
            <View style={styles.content}>
              <Text style={[typography.display, styles.title, { color: '#FFFFFF' }]} numberOfLines={2}>
                {event.title}
              </Text>
              <Text style={[typography.bodyMedium, styles.meta, { color: 'rgba(255,255,255,0.88)' }]}>
                {formatEventDateTime(event.start_datetime)}
              </Text>
              <Text style={[typography.meta, styles.meta, { color: 'rgba(255,255,255,0.78)' }]} numberOfLines={1}>
                {event.location_name ?? 'Fulda'}
              </Text>
              <View style={[styles.cta, { backgroundColor: colors.tint }]}>
                <Text style={[typography.caption, styles.ctaText]}>Mehr erfahren</Text>
              </View>
            </View>
          </>
        }
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginTop: 8,
  },
  topRow: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
    gap: 6,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    marginBottom: 2,
  },
  meta: {
    color: '#FFFFFF',
  },
  cta: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  ctaText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

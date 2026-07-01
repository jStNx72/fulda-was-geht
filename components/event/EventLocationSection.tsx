import { StyleSheet, Text, View } from 'react-native';

import { NavigateToEventButton } from '@/components/event/NavigateToEventButton';
import {
  getEventAddress,
  getLocationDisplayName,
  hasEventAddress,
  hasNavigableCoordinates,
} from '@/components/event/eventLocation';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Event } from '@/lib/types/domain';

type EventLocationSectionProps = {
  event: Event;
};

export function EventLocationSection({ event }: EventLocationSectionProps) {
  const { colors, spacing, typography } = useUiTokens();
  const canNavigate = hasNavigableCoordinates(event);
  const address = getEventAddress(event);

  return (
    <View
      style={[
        styles.container,
        { borderBottomColor: `${colors.border}88`, borderBottomWidth: StyleSheet.hairlineWidth },
      ]}>
      <Text style={[typography.label, { color: colors.muted }]}>Wo</Text>
      <Text
        style={[
          typography.bodyMedium,
          styles.locationName,
          { color: colors.text, marginTop: spacing.xs },
        ]}>
        {getLocationDisplayName(event)}
      </Text>
      {hasEventAddress(event) ? (
        <Text style={[typography.meta, styles.address, { color: colors.muted }]}>
          {address}
        </Text>
      ) : null}
      {canNavigate ? (
        <NavigateToEventButton event={event} />
      ) : (
        <Text style={[typography.meta, styles.unavailable, { color: colors.muted }]}>
          Navigation nicht verfügbar – Koordinaten fehlen
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  locationName: {
    fontWeight: '700',
  },
  address: {
    marginTop: 6,
    lineHeight: 20,
  },
  unavailable: {
    marginTop: 12,
  },
});

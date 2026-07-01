import { Alert, Pressable, StyleSheet, Text } from 'react-native';

import { getValidatedEventCoordinates } from '@/components/event/eventLocation';
import { openNavigation } from '@/lib/services/navigation/openNavigation';
import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Event } from '@/lib/types/domain';

type NavigateToEventButtonProps = {
  event: Event;
};

export function NavigateToEventButton({ event }: NavigateToEventButtonProps) {
  const { colors, typography, shadow } = useUiTokens();
  const coordinates = getValidatedEventCoordinates(event);

  if (!coordinates) {
    return null;
  }

  const { latitude, longitude } = coordinates;

  async function handlePress() {
    const result = await openNavigation({
      latitude,
      longitude,
      label: event.location_name,
    });

    if (result.success) {
      return;
    }

    const message =
      result.reason === 'invalid_coordinates'
        ? 'Für dieses Event sind keine gültigen Koordinaten hinterlegt.'
        : 'Die Karten-App konnte nicht geöffnet werden. Bitte versuche es später erneut.';

    Alert.alert('Navigation nicht möglich', message);
  }

  return (
    <Pressable
      onPress={() => void handlePress()}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.surfaceMuted,
          borderColor: `${colors.tint}44`,
          opacity: pressed ? 0.9 : 1,
          ...shadow('sm'),
        },
      ]}>
      <Text style={[typography.bodyMedium, { color: colors.tint }]}>Bring mich hin! 🗺️</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
});

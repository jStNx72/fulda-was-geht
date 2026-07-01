import { SupabaseClient } from '@supabase/supabase-js';

import { buildPushMessages } from '@/lib/features/notifications/buildPushMessages';
import {
  dedupeSubscribersByToken,
  filterSubscribedUsers,
} from '@/lib/features/notifications/filterSubscribedUsers';
import { isNotifiableEventStatus } from '@/lib/features/notifications/isNotifiableEventStatus';
import { mapEventToNotificationContext } from '@/lib/mappers/notificationMapper';
import { clearInvalidPushTokens } from '@/lib/services/notifications/clearInvalidPushTokens';
import { sendExpoPushMessages } from '@/lib/services/notifications/expoPush';
import { fetchEventForNotification } from '@/lib/services/notifications/fetchEventForNotification';
import { fetchSubscribersByCategory } from '@/lib/services/notifications/fetchSubscribersByCategory';
import {
  claimNotificationSend,
  updateNotificationRecipientCount,
} from '@/lib/services/notifications/notificationsLog';
import { SendEventNotificationsResult } from '@/lib/types/notifications';

export async function sendNotificationsForEvent(
  client: SupabaseClient,
  eventId: string,
): Promise<SendEventNotificationsResult> {
  const eventRow = await fetchEventForNotification(client, eventId);

  if (!eventRow) {
    return { sent: false, recipientCount: 0, skippedReason: 'not_notifiable' };
  }

  const event = mapEventToNotificationContext(eventRow);

  if (!event || !isNotifiableEventStatus(event.status)) {
    return { sent: false, recipientCount: 0, skippedReason: 'not_notifiable' };
  }

  const claimed = await claimNotificationSend(client, event.id, event.category_id);

  if (!claimed) {
    return { sent: false, recipientCount: 0, skippedReason: 'already_sent' };
  }

  const subscribers = dedupeSubscribersByToken(
    filterSubscribedUsers(await fetchSubscribersByCategory(client, event.category_id), event.category_id),
  );

  if (subscribers.length === 0) {
    return { sent: false, recipientCount: 0, skippedReason: 'no_subscribers' };
  }

  const messages = buildPushMessages(event, subscribers);
  const pushResult = await sendExpoPushMessages(messages);

  if (pushResult.invalidTokens.length > 0) {
    await clearInvalidPushTokens(client, pushResult.invalidTokens);
  }

  await updateNotificationRecipientCount(
    client,
    event.id,
    event.category_id,
    pushResult.successCount,
  );

  return {
    sent: pushResult.successCount > 0,
    recipientCount: pushResult.successCount,
  };
}

import { buildNotificationBody } from '@/lib/features/notifications/buildNotificationBody';
import {
  ExpoPushMessage,
  NotificationEventContext,
  NotificationSubscriber,
} from '@/lib/types/notifications';

export function buildPushMessages(
  event: NotificationEventContext,
  subscribers: NotificationSubscriber[],
): ExpoPushMessage[] {
  const body = buildNotificationBody(event.description, event.categoryName);

  return subscribers.map((subscriber) => ({
    to: subscriber.push_token,
    title: event.title,
    body,
    data: {
      eventId: event.id,
      categoryId: event.category_id,
      type: 'new_event',
    },
  }));
}

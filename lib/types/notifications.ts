export type NotificationType = 'new_event';

export type NotificationPayloadData = {
  eventId: string;
  categoryId: string;
  type: NotificationType;
};

export type ExpoPushMessage = {
  to: string;
  title: string;
  body: string;
  data: NotificationPayloadData;
};

export type NotificationSubscriber = {
  id: string;
  push_token: string;
  subscribed_categories: string[];
};

export type NotificationEventContext = {
  id: string;
  title: string;
  description?: string;
  category_id: string;
  status: string;
  categoryName?: string;
};

export type SendEventNotificationsResult = {
  sent: boolean;
  recipientCount: number;
  skippedReason?: 'already_sent' | 'not_notifiable' | 'no_subscribers';
};

import { NotificationSubscriber } from '@/lib/types/notifications';

export function filterSubscribedUsers(
  users: NotificationSubscriber[],
  categoryId: string,
): NotificationSubscriber[] {
  return users.filter(
    (user) =>
      typeof user.push_token === 'string' &&
      user.push_token.length > 0 &&
      Array.isArray(user.subscribed_categories) &&
      user.subscribed_categories.includes(categoryId),
  );
}

export function dedupeSubscribersByToken(
  users: NotificationSubscriber[],
): NotificationSubscriber[] {
  const seen = new Set<string>();
  return users.filter((user) => {
    if (seen.has(user.push_token)) {
      return false;
    }
    seen.add(user.push_token);
    return true;
  });
}

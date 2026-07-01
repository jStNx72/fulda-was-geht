import { DbCategoryJoin, DbEventRow } from '@/lib/types/db';
import { NotificationEventContext, NotificationSubscriber } from '@/lib/types/notifications';

function resolveCategoryName(categories: DbCategoryJoin | undefined): string | undefined {
  if (!categories) {
    return undefined;
  }

  const category = Array.isArray(categories) ? categories[0] : categories;
  return category?.name;
}

export function mapEventToNotificationContext(row: DbEventRow): NotificationEventContext | null {
  if (typeof row.id !== 'string' || typeof row.title !== 'string' || typeof row.category_id !== 'string') {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    description: typeof row.description === 'string' ? row.description : undefined,
    category_id: row.category_id,
    status: row.status,
    categoryName: resolveCategoryName(row.categories),
  };
}

export function mapDbUserToSubscriber(row: {
  id: string;
  push_token?: string | null;
  subscribed_categories?: string[] | null;
}): NotificationSubscriber | null {
  if (typeof row.id !== 'string' || typeof row.push_token !== 'string' || !row.push_token) {
    return null;
  }

  return {
    id: row.id,
    push_token: row.push_token,
    subscribed_categories: Array.isArray(row.subscribed_categories)
      ? row.subscribed_categories.filter((value): value is string => typeof value === 'string')
      : [],
  };
}

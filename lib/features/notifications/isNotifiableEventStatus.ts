import { VISIBLE_EVENT_STATUSES, EventStatus } from '@/lib/types/domain';

export function isNotifiableEventStatus(status: string): status is EventStatus {
  return VISIBLE_EVENT_STATUSES.includes(status as EventStatus);
}

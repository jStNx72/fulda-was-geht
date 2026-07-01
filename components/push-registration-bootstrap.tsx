import { usePushRegistration } from '@/lib/hooks/notifications/usePushRegistration';

export function PushRegistrationBootstrap() {
  usePushRegistration();
  return null;
}

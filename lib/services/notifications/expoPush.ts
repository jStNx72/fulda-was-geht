import { chunkItems } from '@/lib/features/notifications/chunkItems';
import { ExpoPushMessage } from '@/lib/types/notifications';

const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';
const EXPO_PUSH_BATCH_SIZE = 100;

type ExpoPushTicket = {
  status: 'ok' | 'error';
  id?: string;
  message?: string;
  details?: {
    error?: string;
  };
};

export type ExpoPushBatchResult = {
  successCount: number;
  invalidTokens: string[];
};

function resolveInvalidToken(message: ExpoPushMessage, ticket: ExpoPushTicket): string | null {
  if (ticket.status !== 'error') {
    return null;
  }

  const errorCode = ticket.details?.error;
  if (errorCode === 'DeviceNotRegistered' || errorCode === 'InvalidCredentials') {
    return message.to;
  }

  return null;
}

export async function sendExpoPushBatch(messages: ExpoPushMessage[]): Promise<ExpoPushBatchResult> {
  if (messages.length === 0) {
    return { successCount: 0, invalidTokens: [] };
  }

  const response = await fetch(EXPO_PUSH_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Accept-Encoding': 'gzip, deflate',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(messages),
  });

  if (!response.ok) {
    throw new Error(`Expo Push API failed with status ${response.status}`);
  }

  const payload = (await response.json()) as { data?: ExpoPushTicket[] };
  const tickets = payload.data ?? [];

  let successCount = 0;
  const invalidTokens: string[] = [];

  tickets.forEach((ticket, index) => {
    if (ticket.status === 'ok') {
      successCount += 1;
      return;
    }

    const message = messages[index];
    if (!message) {
      return;
    }

    const invalidToken = resolveInvalidToken(message, ticket);
    if (invalidToken) {
      invalidTokens.push(invalidToken);
    }
  });

  return { successCount, invalidTokens };
}

export async function sendExpoPushMessages(
  messages: ExpoPushMessage[],
): Promise<ExpoPushBatchResult> {
  const chunks = chunkItems(messages, EXPO_PUSH_BATCH_SIZE);
  let successCount = 0;
  const invalidTokens: string[] = [];

  for (const chunk of chunks) {
    const result = await sendExpoPushBatch(chunk);
    successCount += result.successCount;
    invalidTokens.push(...result.invalidTokens);
  }

  return { successCount, invalidTokens };
}

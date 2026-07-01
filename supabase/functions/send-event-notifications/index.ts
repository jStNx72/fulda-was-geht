import { createClient } from 'npm:@supabase/supabase-js@2';

import { isNotifiableEventStatus } from '@/lib/features/notifications/isNotifiableEventStatus';
import { sendNotificationsForEvent } from '@/lib/services/notifications/notificationService';

type WebhookPayload = {
  type?: 'INSERT' | 'UPDATE' | 'DELETE';
  record?: {
    id?: string;
    status?: string;
  };
  old_record?: {
    status?: string;
  };
};

function shouldNotify(payload: WebhookPayload): boolean {
  const eventId = payload.record?.id;
  const status = payload.record?.status;

  if (!eventId || !status || !isNotifiableEventStatus(status)) {
    return false;
  }

  if (payload.type === 'INSERT') {
    return true;
  }

  if (payload.type === 'UPDATE') {
    return payload.old_record?.status !== status;
  }

  return false;
}

function createServiceClient() {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const payload = (await request.json()) as WebhookPayload & { eventId?: string };
    const eventId = payload.eventId ?? payload.record?.id;

    if (!eventId) {
      return new Response(JSON.stringify({ error: 'eventId missing' }), { status: 400 });
    }

    if (payload.record && !payload.eventId && !shouldNotify(payload)) {
      return new Response(JSON.stringify({ skipped: true, reason: 'not_notifiable' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const client = createServiceClient();
    const result = await sendNotificationsForEvent(client, eventId);

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});

import { SupabaseClient } from '@supabase/supabase-js';

export async function clearInvalidPushTokens(
  client: SupabaseClient,
  pushTokens: string[],
): Promise<void> {
  if (pushTokens.length === 0) {
    return;
  }

  const { error } = await client.from('users').update({ push_token: null }).in('push_token', pushTokens);

  if (error) {
    throw error;
  }
}

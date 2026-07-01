import { supabase } from '@/lib/supabase';

export async function registerPushToken(userId: string, pushToken: string): Promise<void> {
  const { error } = await supabase
    .from('users')
    .update({ push_token: pushToken })
    .eq('id', userId);

  if (error) {
    throw error;
  }
}

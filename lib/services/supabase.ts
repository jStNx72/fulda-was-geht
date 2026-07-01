import { createClient, SupabaseClient } from '@supabase/supabase-js';

function getSupabaseUrl(): string {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;

  if (!url) {
    throw new Error(
      'Supabase-Zugangsdaten fehlen. Bitte EXPO_PUBLIC_SUPABASE_URL in der .env-Datei setzen.',
    );
  }

  return url;
}

function getSupabaseAnonKey(): string {
  const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

  if (!key) {
    throw new Error(
      'Supabase-Zugangsdaten fehlen. Bitte EXPO_PUBLIC_SUPABASE_ANON_KEY in der .env-Datei setzen.',
    );
  }

  return key;
}

export const supabase = createClient(getSupabaseUrl(), getSupabaseAnonKey());

export function createServiceClient(): SupabaseClient {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    throw new Error(
      'SUPABASE_SERVICE_ROLE_KEY fehlt. Seed-Skripte benötigen den Service-Role-Key (Supabase Dashboard → Project Settings → API).',
    );
  }

  return createClient(getSupabaseUrl(), serviceRoleKey);
}

export function getSupabaseWriteClient(): SupabaseClient {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return createServiceClient();
  }

  return supabase;
}

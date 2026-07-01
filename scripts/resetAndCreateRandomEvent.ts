import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function loadEnvFromDotenv(): void {
  const envPath = resolve(__dirname, '../.env');

  if (!existsSync(envPath)) {
    return;
  }

  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmed.indexOf('=');

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFromDotenv();

async function main(): Promise<void> {
  const { createServiceClient } = await import('../lib/services/supabase');
  const { geocodeAddress } = await import('../lib/services/geocoding/geocodeAddress');

  const supabase = createServiceClient();
  const address = 'Leipziger Straße 123, 36037 Fulda';

  const { error: deleteError, count } = await supabase
    .from('events')
    .delete({ count: 'exact' })
    .gte('created_at', '1970-01-01T00:00:00Z');

  if (deleteError) {
    throw deleteError;
  }

  console.log(`🗑️  ${count ?? 0} Event(s) gelöscht`);

  const { data: categories, error: categoryError } = await supabase
    .from('categories')
    .select('id, name');

  if (categoryError) {
    throw categoryError;
  }

  if (!categories?.length) {
    throw new Error('Keine Kategorien gefunden.');
  }

  const category = categories[Math.floor(Math.random() * categories.length)]!;
  const titles = [
    'Spontaner Campus-Abend',
    'Open Mic an der HS Fulda',
    'Studierendentreff am Campus',
    'Kurzentschlossene Lesung',
    'Impro-Jam Session',
  ];
  const locationNames = [
    'Hochschule Fulda',
    'Campus Leipziger Straße',
    'HS Fulda – Hauptgebäude',
  ];
  const prices = ['Eintritt frei', '3 €', '5 €', 'Ab 7 €'];

  const geocodeResult = await geocodeAddress(address);

  const event = {
    id: randomUUID(),
    title: titles[Math.floor(Math.random() * titles.length)]!,
    description: 'Zufällig generiertes Test-Event für Navigation und Geocoding.',
    category_id: category.id,
    start_datetime: '2026-07-20T19:00:00+02:00',
    location_name: locationNames[Math.floor(Math.random() * locationNames.length)]!,
    address,
    latitude: geocodeResult.latitude,
    longitude: geocodeResult.longitude,
    price: prices[Math.floor(Math.random() * prices.length)]!,
    status: 'approved',
    created_at: new Date().toISOString(),
  };

  const { data, error: insertError } = await supabase
    .from('events')
    .insert(event)
    .select('id, title, location_name, address, latitude, longitude, price, status')
    .single();

  if (insertError) {
    throw insertError;
  }

  console.log('✅ Neues Event erstellt:');
  console.log(JSON.stringify(data, null, 2));
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`❌ Fehlgeschlagen: ${message}`);
  process.exitCode = 1;
});

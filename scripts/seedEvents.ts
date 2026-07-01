import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { SupabaseClient } from '@supabase/supabase-js';

type SeedCategoryName =
  | 'Partys & Nightlife'
  | 'Konzerte & Live-Musik'
  | 'Kultur'
  | 'Märkte & Flohmärkte'
  | 'Studenten-Events';

type SeedEventDefinition = {
  id: string;
  title: string;
  description: string;
  category: SeedCategoryName;
  start_datetime: string;
  location_name: string;
  address: string;
  latitude: number;
  longitude: number;
  price: string;
};

const SEED_EVENTS: SeedEventDefinition[] = [
  {
    id: 'f1a10001-0001-4000-8000-000000000001',
    title: 'Friday Vibes @ VILLA',
    description:
      'House und Disco bis in die Nacht – die VILLA öffnet die Terrasse für den Sommerstart in Fulda.',
    category: 'Partys & Nightlife',
    start_datetime: '2026-07-04T20:00:00+02:00',
    location_name: 'VILLA',
    address: 'Zieherser Weg 27, 36037 Fulda',
    latitude: 50.5484,
    longitude: 9.6731,
    price: 'Ab 8 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000002',
    title: 'Open Air Techno im Schlossgarten',
    description:
      'Open-Air-Set mit lokalen DJs direkt am Schlossgarten – mit Blick auf das Fuldaer Schloss.',
    category: 'Partys & Nightlife',
    start_datetime: '2026-07-11T21:00:00+02:00',
    location_name: 'Schlossgarten Fulda',
    address: 'Schlossgarten, 36037 Fulda',
    latitude: 50.5518,
    longitude: 9.6795,
    price: '12 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000003',
    title: 'Jazz am Abend',
    description:
      'Intimes Live-Jazz-Konzert im Kreiskulturzentrum Kreuz – entspannt und nah an der Bühne.',
    category: 'Konzerte & Live-Musik',
    start_datetime: '2026-07-10T20:00:00+02:00',
    location_name: 'Kreiskulturzentrum Kreuz',
    address: 'Marie-Curie-Straße 6, 36037 Fulda',
    latitude: 50.5595,
    longitude: 9.6762,
    price: '15 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000004',
    title: 'Sommernachtskonzert in der Stadthalle',
    description:
      'Orchester und Chöre aus der Region präsentieren ein Sommerprogramm in der Fuldaer Stadthalle.',
    category: 'Konzerte & Live-Musik',
    start_datetime: '2026-07-18T19:30:00+02:00',
    location_name: 'Stadthalle Fulda',
    address: 'Heinrich-von-Bibra-Platz 1, 36037 Fulda',
    latitude: 50.5503,
    longitude: 9.6782,
    price: '22 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000005',
    title: 'Kunst im Schloss',
    description:
      'Zeitgenössische Ausstellung regionaler Künstlerinnen und Künstler im Fuldaer Stadtschloss.',
    category: 'Kultur',
    start_datetime: '2026-07-06T11:00:00+02:00',
    location_name: 'Stadtschloss Fulda',
    address: 'Schloßstraße 1, 36037 Fulda',
    latitude: 50.5514,
    longitude: 9.6788,
    price: '6 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000006',
    title: 'Theater: Geschichten aus der Altstadt',
    description:
      'Theaterstück über Fuldaer Stadtgeschichte – Premiere im Kreiskulturzentrum Kreuz.',
    category: 'Kultur',
    start_datetime: '2026-07-12T19:00:00+02:00',
    location_name: 'Kreiskulturzentrum Kreuz',
    address: 'Marie-Curie-Straße 6, 36037 Fulda',
    latitude: 50.5595,
    longitude: 9.6762,
    price: '18 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000007',
    title: 'Wochenmarkt am Domplatz',
    description:
      'Regionaler Wochenmarkt mit Obst, Gemüse, Backwaren und Blumen – mitten in der Fuldaer Innenstadt.',
    category: 'Märkte & Flohmärkte',
    start_datetime: '2026-07-05T08:00:00+02:00',
    location_name: 'Domplatz Fulda',
    address: 'Domplatz, 36037 Fulda',
    latitude: 50.5531,
    longitude: 9.6776,
    price: 'Eintritt frei',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000008',
    title: 'Flohmarkt im Schlosshof',
    description:
      'Trödel, Vintage und Kuriositäten im Schlosshof – stöbern, handeln, entdecken.',
    category: 'Märkte & Flohmärkte',
    start_datetime: '2026-07-13T10:00:00+02:00',
    location_name: 'Schlosshof Fulda',
    address: 'Schloßstraße 1, 36037 Fulda',
    latitude: 50.5514,
    longitude: 9.6788,
    price: 'Eintritt frei',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000009',
    title: 'Campus Open Air – Hochschule Fulda',
    description:
      'Studentisches Open-Air-Festival auf dem Campus der Hochschule Fulda mit Live-Bands und Foodtrucks.',
    category: 'Studenten-Events',
    start_datetime: '2026-07-09T17:00:00+02:00',
    location_name: 'Hochschule Fulda',
    address: 'Leipziger Straße 123, 36037 Fulda',
    latitude: 50.5649,
    longitude: 9.6914,
    price: '5 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000010',
    title: 'Ersti-Party im Kulturcafé',
    description:
      'Semesterstart-Party für Erstsemester – Kennenlernen, Musik und Getränke in lockerer Atmosphäre.',
    category: 'Studenten-Events',
    start_datetime: '2026-10-15T21:00:00+02:00',
    location_name: 'Kulturcafé am Schloss',
    address: 'Schloßstraße 1, 36037 Fulda',
    latitude: 50.5512,
    longitude: 9.6785,
    price: '3 €',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000011',
    title: 'Altstadt Afterwork',
    description:
      'Afterwork-Treffen in der Fuldaer Altstadt – Drinks, Snacks und DJ-Set in den Gassen.',
    category: 'Partys & Nightlife',
    start_datetime: '2026-07-17T18:00:00+02:00',
    location_name: 'Altstadt Fulda',
    address: 'Kanalstraße, 36037 Fulda',
    latitude: 50.5526,
    longitude: 9.6769,
    price: 'Eintritt frei',
  },
  {
    id: 'f1a10001-0001-4000-8000-000000000012',
    title: 'Sommerkino in der Orangerie',
    description:
      'Open-Air-Kino im Schlossgarten – Kulturfilm unter freiem Himmel in der Orangerie.',
    category: 'Kultur',
    start_datetime: '2026-07-25T21:30:00+02:00',
    location_name: 'Orangerie im Schlossgarten',
    address: 'Schlossgarten, 36037 Fulda',
    latitude: 50.5516,
    longitude: 9.6798,
    price: '9 €',
  },
];

function loadEnvFromDotenv(): void {
  const envPath = resolve(__dirname, '../.env');

  if (!existsSync(envPath)) {
    return;
  }

  const content = readFileSync(envPath, 'utf8');

  for (const line of content.split('\n')) {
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

async function resolveCategoryIds(
  supabase: SupabaseClient,
): Promise<Map<SeedCategoryName, string>> {
  const { data, error } = await supabase.from('categories').select('id, name');

  if (error) {
    throw error;
  }

  const categoryIds = new Map<SeedCategoryName, string>();

  for (const category of data ?? []) {
    categoryIds.set(category.name as SeedCategoryName, category.id);
  }

  const requiredCategories: SeedCategoryName[] = [
    'Partys & Nightlife',
    'Konzerte & Live-Musik',
    'Kultur',
    'Märkte & Flohmärkte',
    'Studenten-Events',
  ];

  const missing = requiredCategories.filter((name) => !categoryIds.has(name));

  if (missing.length > 0) {
    throw new Error(
      `Fehlende Kategorien in Supabase: ${missing.join(', ')}. Bitte zuerst categories befüllen.`,
    );
  }

  return categoryIds;
}

async function seedEvents(): Promise<void> {
  const { createServiceClient } = await import('../lib/services/supabase');
  const supabase = createServiceClient();
  const categoryIds = await resolveCategoryIds(supabase);
  const created_at = new Date().toISOString();

  const rows = SEED_EVENTS.map((event) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    category_id: categoryIds.get(event.category)!,
    start_datetime: event.start_datetime,
    location_name: event.location_name,
    address: event.address,
    latitude: event.latitude,
    longitude: event.longitude,
    price: event.price,
    status: 'approved',
    created_at,
  }));

  const { data, error } = await supabase.from('events').upsert(rows, { onConflict: 'id' }).select('id, title');

  if (error) {
    throw error;
  }

  console.log(`✅ ${data?.length ?? rows.length} Events erfolgreich eingefügt/aktualisiert:`);
  for (const event of data ?? []) {
    console.log(`  • ${event.title} (${event.id})`);
  }
}

loadEnvFromDotenv();

seedEvents().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`❌ Seed fehlgeschlagen: ${message}`);
  process.exitCode = 1;
});

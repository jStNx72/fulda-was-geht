import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { CreateEventInput } from '../lib/types/domain';

type TestEventTemplate = Omit<CreateEventInput, 'category_id'> & {
  categoryName: CategoryName;
};

type CategoryName =
  | 'Partys & Nightlife'
  | 'Kultur'
  | 'Gastro-Specials'
  | 'Sport'
  | 'Studenten-Events';

const GEOCODE_DELAY_MS = 1200;

const TEST_EVENTS: TestEventTemplate[] = [
  {
    title: 'House Night @ VIVA Bar',
    description:
      'Fuldaer House-Night mit lokalen DJs – Drinks, Dancefloor und Sommerfeeling in der Innenstadt.',
    categoryName: 'Partys & Nightlife',
    start_datetime: '2026-07-25T22:00:00+02:00',
    location_name: 'VIVA Bar Fulda',
    address: 'Kanalstraße 18, 36037 Fulda',
    price: 'Ab 6 €',
    status: 'approved',
  },
  {
    title: 'Techno Terrace @ VILLA',
    description:
      'Open-Air-Terrace mit Techno und Disco Classics – eine der bekanntesten Party-Locations in Fulda.',
    categoryName: 'Partys & Nightlife',
    start_datetime: '2026-08-01T21:00:00+02:00',
    location_name: 'VILLA',
    address: 'Zieherser Weg 27, 36037 Fulda',
    price: '10 €',
    status: 'approved',
  },
  {
    title: 'Altstadt Late Night Session',
    description:
      'Spontane Late-Night-Party in den Gassen der Altstadt – wechselnde DJs und entspannte Sommernacht.',
    categoryName: 'Partys & Nightlife',
    start_datetime: '2026-08-08T23:00:00+02:00',
    location_name: 'Altstadt Fulda',
    address: 'Kanalstraße 25, 36037 Fulda',
    price: 'Eintritt frei',
    status: 'approved',
  },
  {
    title: 'Theater: Geschichten aus Fulda',
    description:
      'Premiere eines lokalen Theaterstücks über Fuldaer Stadtgeschichte im Kreiskulturzentrum Kreuz.',
    categoryName: 'Kultur',
    start_datetime: '2026-07-30T19:30:00+02:00',
    location_name: 'Kreiskulturzentrum Kreuz',
    address: 'Marie-Curie-Straße 6, 36037 Fulda',
    price: '18 €',
    status: 'approved',
  },
  {
    title: 'Sommerkonzert im Schlossgarten',
    description:
      'Klassisches Sommerkonzert unter freiem Himmel mit Blick auf das Fuldaer Stadtschloss.',
    categoryName: 'Kultur',
    start_datetime: '2026-08-15T18:00:00+02:00',
    location_name: 'Schlossgarten Fulda',
    address: 'Schloßstraße 1, 36037 Fulda',
    price: '12 €',
    status: 'approved',
  },
  {
    title: 'Street Food am Bahnhof',
    description:
      'Foodtrucks, Snacks und internationale Küche rund um den Fuldaer Hauptbahnhof.',
    categoryName: 'Gastro-Specials',
    start_datetime: '2026-08-02T17:00:00+02:00',
    location_name: 'Bahnhof Fulda',
    address: 'Bahnhofstraße 1, 36037 Fulda',
    price: 'Eintritt frei',
    status: 'approved',
  },
  {
    title: 'Afterwork Tapas in der Innenstadt',
    description:
      'Gastro-Special mit Tapas, Wein und Live-DJ in der Fuldaer Innenstadt – perfekt nach der Arbeit.',
    categoryName: 'Gastro-Specials',
    start_datetime: '2026-08-06T18:30:00+02:00',
    location_name: 'Innenstadt Fulda',
    address: 'Friedrichstraße 6, 36037 Fulda',
    price: 'Ab 5 €',
    status: 'approved',
  },
  {
    title: 'Outdoor Yoga im Esperantopark',
    description:
      'Gemeinsames Yoga im Grünen – Sport und Entspannung mitten in Fulda am Esperantopark.',
    categoryName: 'Sport',
    start_datetime: '2026-08-10T09:00:00+02:00',
    location_name: 'Esperantopark',
    address: 'Esperantoplatz, 36037 Fulda',
    price: '8 €',
    status: 'approved',
  },
  {
    title: 'Campus Picknick – Hochschule Fulda',
    description:
      'Studierenden-Treff mit Picknick, Musik und Kennenlernen auf dem Campus der Hochschule Fulda.',
    categoryName: 'Studenten-Events',
    start_datetime: '2026-08-12T16:00:00+02:00',
    location_name: 'Universitätsplatz Fulda',
    address: 'Leipziger Straße 123, 36037 Fulda',
    price: 'Eintritt frei',
    status: 'approved',
  },
];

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

function formatError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String((error as { message: unknown }).message);
  }

  return String(error);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolveSleep) => {
    setTimeout(resolveSleep, ms);
  });
}

function buildCategoryMap(
  categories: { id: string; name: string }[],
): Map<CategoryName, string> {
  const map = new Map<CategoryName, string>();

  for (const category of categories) {
    map.set(category.name as CategoryName, category.id);
  }

  return map;
}

async function createTestEvents(): Promise<void> {
  const { createEvent } = await import('../lib/services/events/create');
  const { fetchCategories } = await import('../lib/services/categories/fetch');

  const categories = await fetchCategories();
  const categoryMap = buildCategoryMap(categories);

  const requiredCategories: CategoryName[] = [
    'Partys & Nightlife',
    'Kultur',
    'Gastro-Specials',
    'Sport',
    'Studenten-Events',
  ];

  const missingCategories = requiredCategories.filter((name) => !categoryMap.has(name));

  if (missingCategories.length > 0) {
    throw new Error(`Fehlende Kategorien: ${missingCategories.join(', ')}`);
  }

  const created: Array<{
    id: string;
    title: string;
    address: string;
    latitude: number;
    longitude: number;
  }> = [];
  const failed: Array<{ title: string; error: string }> = [];

  for (const [index, template] of TEST_EVENTS.entries()) {
    const { categoryName, ...eventInput } = template;

    try {
      console.log(`\n[${index + 1}/${TEST_EVENTS.length}] Erstelle: ${template.title}`);

      const result = await createEvent({
        ...eventInput,
        category_id: categoryMap.get(categoryName)!,
      });

      created.push(result);

      console.log('✅ Erstellt:', {
        id: result.id,
        title: result.title,
        address: result.address,
        latitude: result.latitude,
        longitude: result.longitude,
      });
    } catch (error) {
      const message = formatError(error);
      failed.push({ title: template.title, error: message });
      console.error(`❌ Fehler bei "${template.title}":`, message);
    }

    if (index < TEST_EVENTS.length - 1) {
      await sleep(GEOCODE_DELAY_MS);
    }
  }

  console.log('\n--- Zusammenfassung ---');
  console.log(`Erfolgreich: ${created.length}/${TEST_EVENTS.length}`);
  console.log(`Fehlgeschlagen: ${failed.length}/${TEST_EVENTS.length}`);

  if (created.length > 0) {
    console.log('\nErstellte Events:');
    for (const event of created) {
      console.log(
        `  • ${event.title} (${event.id}) → ${event.latitude}, ${event.longitude}`,
      );
    }
  }

  if (failed.length > 0) {
    console.log('\nFehler:');
    for (const item of failed) {
      console.log(`  • ${item.title}: ${item.error}`);
    }
    process.exitCode = 1;
  }
}

loadEnvFromDotenv();

createTestEvents().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`❌ Test-Event-Erstellung abgebrochen: ${message}`);
  process.exitCode = 1;
});

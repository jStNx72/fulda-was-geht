import { Event } from '@/types/event';

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Stufenparty am Schlossgarten',
    description:
      'Die legendäre Stufenparty kehrt zurück! Live-DJs, Foodtrucks und gute Stimmung direkt am Fuldaer Schloss.',
    category: 'partys-nightlife',
    startDate: '2026-07-05T20:00:00',
    endDate: '2026-07-06T02:00:00',
    locationName: 'Schlossgarten Fulda',
    latitude: 50.5522,
    longitude: 9.6758,
    price: '12 €',
    organizer: 'Campus Crew Fulda',
    status: 'featured',
  },
  {
    id: '2',
    title: 'Flohmarkt am Domplatz',
    description:
      'Trödeln, stöbern und Schnäppchen machen. Über 80 Stände mit Vintage, Antiquitäten und Handgemachtem.',
    category: 'maerkte-flohmaerkte',
    startDate: '2026-07-06T09:00:00',
    endDate: '2026-07-06T16:00:00',
    locationName: 'Domplatz Fulda',
    latitude: 50.5514,
    longitude: 9.6775,
    price: 'Eintritt frei',
    organizer: 'Fulda Marketing',
    status: 'approved',
  },
  {
    id: '3',
    title: 'Open-Air Kino: Sommernachtstraum',
    description:
      'Film unter freiem Himmel im Stadtpark. Decke und Picknick mitbringen – Getränke vor Ort.',
    category: 'kultur',
    startDate: '2026-07-10T21:00:00',
    locationName: 'Stadtpark Fulda',
    latitude: 50.5568,
    longitude: 9.6812,
    price: '8 €',
    organizer: 'Kulturzentrum Kreuz',
    status: 'approved',
  },
  {
    id: '4',
    title: 'HS Fulda Sommerfest',
    description:
      'Campus-Party mit Live-Bands, Grillstation und Chill-Area. Für Studierende und alle Interessierten.',
    category: 'studenten-events',
    startDate: '2026-07-12T16:00:00',
    endDate: '2026-07-12T23:00:00',
    locationName: 'Hochschule Fulda, Campus',
    latitude: 50.5641,
    longitude: 9.6853,
    price: 'Eintritt frei',
    organizer: 'AStA Hochschule Fulda',
    status: 'approved',
  },
  {
    id: '5',
    title: 'Wanderung Rhön – Kaltenherberg',
    description:
      'Geführte Tageswanderung durch den Biosphärenreservat Rhön. Mittelschwere Strecke, ca. 12 km.',
    category: 'draussen-natur',
    startDate: '2026-07-13T08:30:00',
    locationName: 'Treffpunkt: Kaltenlengsfeld',
    latitude: 50.4892,
    longitude: 9.9621,
    price: '15 €',
    organizer: 'Rhönklub Fulda',
    status: 'approved',
  },
];

export function getEventById(id: string): Event | undefined {
  return MOCK_EVENTS.find((event) => event.id === id);
}

export function getApprovedEvents(): Event[] {
  return MOCK_EVENTS.filter((event) => event.status === 'approved' || event.status === 'featured');
}

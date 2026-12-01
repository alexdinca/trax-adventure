import type { CalendarEvent, Season } from './types';

/**
 * 2027: the season the calendar opens up to every adventure and off-road rider.
 *
 * Seeded 01.12.2026. Only Red Bull Romaniacs had announced its 2027 dates.
 * Everything else is listed as `tentative` in the month of its 2026 edition
 * (`datePrecision: 'month'`), so riders can see what is coming without being
 * handed a date nobody has announced. When an organiser publishes the days,
 * set the real dates, `status: 'confirmed'`, `source` and `lastVerified`.
 *
 * TRAX's own 2027 experiences are added here once their dates are set.
 */

const SEEDED = '2026-12-01';

/** An event expected in a month, carried over from its 2026 edition. */
function expected(
  e: Omit<CalendarEvent, 'status' | 'datePrecision' | 'source' | 'lastVerified' | 'startDate'> & { month: number },
): CalendarEvent {
  const { month, ...rest } = e;
  return {
    ...rest,
    startDate: `2027-${String(month).padStart(2, '0')}-01`,
    datePrecision: 'month',
    status: 'tentative',
    source: 'Month of the 2026 edition; 2027 date not announced yet',
    lastVerified: SEEDED,
  };
}

export const season2027: Season = {
  year: 2027,
  events: [
    expected({ id: 'rams-fun-ride', month: 3, name: 'RAMS Fun Ride', category: 'training', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', organizer: 'RAMS MX School' }),
    {
      id: 'expo-moto-bucuresti', name: 'EXPO MOTO București', startDate: '2027-03-18', endDate: '2027-03-21',
      category: 'expo', status: 'confirmed', location: 'Romexpo, Pavilionul Central, Bucharest', region: 'Muntenia',
      href: 'https://expomoto.ro/',
      note: 'Edition 2. Motorcycle and scooter importers, gear and accessories, a test ride zone',
      source: 'https://expomoto.ro/', lastVerified: '2026-12-01',
    },
    expected({ id: 'adventure-riders-challenge', month: 5, name: 'Adventure Riders Challenge', category: 'challenge', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', href: 'https://tcsracingpark.ro/calendar/' }),
    expected({ id: 'trails-adventure-camp', month: 5, name: 'Trails Adventure Camp', category: 'camp', location: 'Vatra Dornei', region: 'Bucovina' }),
    expected({ id: 'roadbook-experience', month: 6, name: 'Roadbook Experience', category: 'roadbook' }),
    {
      id: 'roadbook-adventure-challenge', name: 'Roadbook Adventure Challenge', startDate: '2027-06-02', endDate: '2027-06-06',
      category: 'roadbook', trax: 'joining', status: 'confirmed',
      location: 'Perla Apusenilor, Munții Apuseni', region: 'Transilvania',
      organizer: 'Roadbook Academy & CS Dust Adventures', href: 'https://www.roadbookacademy.ro/',
      note: 'Edition 9. Rally raid on digital roadbook: three special stages, a marathon stage with a night under canvas',
      source: 'https://www.roadbookacademy.ro/', lastVerified: '2026-12-01',
    },
    {
      id: 'bmw-gs-challenge', name: 'BMW Motorrad GS Challenge Romania', startDate: '2027-06-25', endDate: '2027-06-27',
      category: 'challenge', status: 'confirmed', location: 'Enduro Park MTT Merei, Buzău', region: 'Muntenia',
      organizer: 'BMW Motorrad Romania', href: 'https://rideinromania.com/gschallenge/index.html',
      note: 'Three days of training, riding and challenges for GS riders, in a new format. Details to follow',
      source: 'Save-the-date post on Facebook, late November 2026', lastVerified: '2026-12-01',
    },
    expected({ id: 'rorallymarathon', month: 7, name: 'RoRallyMarathon', category: 'race', location: 'Râmnicu Sărat', region: 'Muntenia', href: 'https://www.facebook.com/RoRallyMarathon' }),
    expected({ id: 'touratech-rally-romania', month: 7, name: 'Touratech Rally Romania', category: 'adventure', location: 'Cheile Grădiștei', region: 'Transilvania', organizer: 'Touratech Romania' }),
    {
      id: 'red-bull-romaniacs', name: 'Red Bull Romaniacs', startDate: '2027-07-27', endDate: '2027-07-31',
      category: 'race', status: 'confirmed', location: 'Sibiu', region: 'Transilvania',
      href: 'https://www.redbullromaniacs.com/',
      note: 'Edition 24. Hard enduro classes plus adventure rallye classes for big bikes',
      source: 'https://www.redbullromaniacs.com/for-competitors/register-to-race/', lastVerified: SEEDED,
    },
  ],
};

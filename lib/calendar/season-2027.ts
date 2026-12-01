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
    expected({ id: 'tenere-event', month: 4, name: 'Ténéré Event', category: 'camp', location: 'Merei, Buzău', region: 'Muntenia', organizer: 'Yamaha Motor Romania' }),
    expected({ id: 'mt-challenge-1', month: 4, name: 'CFMOTO MT Challenge: Stage 1', category: 'challenge', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/' }),
    expected({ id: 'motoride-expo', month: 5, name: 'MotoRide Expo', category: 'expo', location: 'Motor Park Romania', region: 'Muntenia', note: 'Ride tests from the major motorcycle distributors' }),
    expected({ id: 'adventure-riders-challenge', month: 5, name: 'Adventure Riders Challenge', category: 'challenge', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', href: 'https://tcsracingpark.ro/calendar/' }),
    expected({ id: 'trails-adventure-camp', month: 5, name: 'Trails Adventure Camp', category: 'camp', location: 'Vatra Dornei', region: 'Bucovina' }),
    expected({ id: 'treasure-hunt-calatele', month: 5, name: 'Treasure Hunt Țara Călățelului', category: 'roadbook', location: 'Sâncraiu, Cluj', region: 'Transilvania' }),
    expected({ id: 'moto24-adventure-camp', month: 5, name: 'Moto24 Adventure Camp', category: 'camp', location: 'Covasna', region: 'Transilvania', organizer: 'Moto24' }),
    expected({ id: 'roadbook-experience', month: 6, name: 'Roadbook Experience', category: 'roadbook' }),
    expected({ id: 'roadbook-adventure-challenge', month: 6, name: 'Roadbook Adventure Challenge', category: 'roadbook', location: 'Munții Apuseni', region: 'Transilvania' }),
    expected({ id: 'bmw-gs-challenge', month: 6, name: 'BMW GS Challenge', category: 'challenge', location: 'Merei Racing Park', region: 'Muntenia', organizer: 'BMW Motorrad Romania', href: 'https://rideinromania.com/gschallenge/index.html' }),
    expected({ id: 'mt-challenge-2', month: 6, name: 'CFMOTO MT Challenge: Stage 2', category: 'challenge', location: 'Apuseni, Cluj', region: 'Transilvania', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/' }),
    expected({ id: 'rorallymarathon', month: 7, name: 'RoRallyMarathon', category: 'race', location: 'Râmnicu Sărat', region: 'Muntenia', href: 'https://www.facebook.com/RoRallyMarathon' }),
    expected({ id: 'touratech-rally-romania', month: 7, name: 'Touratech Rally Romania', category: 'adventure', location: 'Cheile Grădiștei', region: 'Transilvania', organizer: 'Touratech Romania' }),
    {
      id: 'red-bull-romaniacs', name: 'Red Bull Romaniacs', startDate: '2027-07-27', endDate: '2027-07-31',
      category: 'race', status: 'confirmed', location: 'Sibiu', region: 'Transilvania',
      href: 'https://www.redbullromaniacs.com/',
      note: 'Edition 24. Hard enduro classes plus adventure rallye classes for big bikes',
      source: 'https://www.redbullromaniacs.com/for-competitors/register-to-race/', lastVerified: SEEDED,
    },
    expected({ id: 'dusty-lizard', month: 8, name: 'Dusty Lizard', category: 'camp', location: 'Apuseni', region: 'Transilvania', href: 'https://moskomoto.eu/products/dusty-lizard-campout-romania' }),
    expected({ id: 'hu-romania', month: 8, name: 'HU Romania', category: 'camp', location: 'Cabana Bodvaj', region: 'Transilvania', organizer: 'Horizons Unlimited' }),
    expected({ id: 'mt-challenge-3', month: 9, name: 'CFMOTO MT Challenge: Stage 3', category: 'challenge', location: 'Cheile Grădiștei, Brașov', region: 'Transilvania', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/' }),
    expected({ id: 'mt-challenge-4', month: 9, name: 'CFMOTO MT Challenge: Stage 4', category: 'challenge', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/' }),
  ],
};

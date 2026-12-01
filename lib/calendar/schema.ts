import { absoluteHref, CATEGORY_LABELS, getEvents, type CalendarEvent } from './index';

const STATUS: Record<string, string> = {
  confirmed: 'https://schema.org/EventScheduled',
  'sold-out': 'https://schema.org/EventScheduled',
  postponed: 'https://schema.org/EventPostponed',
  cancelled: 'https://schema.org/EventCancelled',
};

/**
 * JSON-LD for a season. Month-only ("date TBC") events are left out: a search
 * engine would read the first of the month as the real date.
 */
export function buildCalendarSchema(year: number) {
  const events = getEvents(year).filter((e) => e.datePrecision !== 'month');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Adventure and off-road motorcycle events in Romania, ${year}`,
    description: `Adventure rallies, roadbook events, challenges, camps, training days and races in Romania in ${year}, curated by TRAX.`,
    url: 'https://ridetrax.eu/calendar',
    numberOfItems: events.length,
    itemListElement: events.map((e: CalendarEvent, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SportsEvent',
        name: e.name,
        startDate: e.startDate,
        ...(e.endDate ? { endDate: e.endDate } : {}),
        ...(e.location ? {
          location: { '@type': 'Place', name: e.location, address: { '@type': 'PostalAddress', addressCountry: 'RO', ...(e.region ? { addressRegion: e.region } : {}) } },
        } : {}),
        url: absoluteHref(e) ?? 'https://ridetrax.eu/calendar',
        ...(e.organizer ? { organizer: { '@type': 'Organization', name: e.organizer, ...(e.trax === 'experience' ? { url: 'https://ridetrax.eu' } : {}) } } : {}),
        sport: `Motorcycle off-road: ${CATEGORY_LABELS[e.category]}`,
        eventStatus: STATUS[e.status] ?? 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      },
    })),
  };
}

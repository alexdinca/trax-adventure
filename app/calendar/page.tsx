import type { Metadata } from 'next';
import { CalendarClient } from '@/components/calendar/CalendarClient';
import { CURRENT_SEASON, getAllSeasons, getEvents } from '@/lib/calendar';
import { buildCalendarSchema } from '@/lib/calendar/schema';

const TITLE = `Calendar ${CURRENT_SEASON}: adventure & off-road events in Romania`;
const DESCRIPTION = `Every adventure and off-road motorcycle event in Romania for ${CURRENT_SEASON}: adventure rallies, roadbook events, challenges, camps, training days and races. Filter by type and region, subscribe in your phone calendar. Curated by TRAX.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://ridetrax.eu/calendar',
    types: { 'text/calendar': 'https://ridetrax.eu/calendar.ics' },
  },
  openGraph: {
    title: `${TITLE} · TRAX`,
    description: DESCRIPTION,
    url: 'https://ridetrax.eu/calendar',
    images: [{ url: '/android-chrome-512x512.png' }],
  },
};

export default function CalendarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCalendarSchema(CURRENT_SEASON)) }}
      />
      <CalendarClient
        year={CURRENT_SEASON}
        isCurrent
        events={getEvents(CURRENT_SEASON)}
        seasons={getAllSeasons()}
        currentSeason={CURRENT_SEASON}
      />
    </>
  );
}

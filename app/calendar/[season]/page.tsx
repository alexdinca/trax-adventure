import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { CalendarClient } from '@/components/calendar/CalendarClient';
import { CURRENT_SEASON, SEASONS, getAllSeasons, getEvents } from '@/lib/calendar';
import { buildCalendarSchema } from '@/lib/calendar/schema';

/** Past (and future) seasons. The current one lives at /calendar. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSeasons().map((y) => ({ season: String(y) }));
}

export function generateMetadata({ params }: { params: { season: string } }): Metadata {
  const year = Number(params.season);
  return {
    title: `Calendar ${year}: adventure & off-road events in Romania`,
    description: `The ${year} season of the TRAX calendar: adventure and off-road motorcycle events in Romania.`,
    alternates: { canonical: year === CURRENT_SEASON ? 'https://ridetrax.eu/calendar' : `https://ridetrax.eu/calendar/${year}` },
  };
}

export default function SeasonPage({ params }: { params: { season: string } }) {
  const year = Number(params.season);
  if (!SEASONS[year]) notFound();
  if (year === CURRENT_SEASON) redirect('/calendar');
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCalendarSchema(year)) }}
      />
      <CalendarClient
        year={year}
        isCurrent={false}
        events={getEvents(year)}
        seasons={getAllSeasons()}
        currentSeason={CURRENT_SEASON}
      />
    </>
  );
}

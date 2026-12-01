import { NextRequest, NextResponse } from 'next/server';
import { filterEvents, getAllSeasons, getEvents } from '@/lib/calendar';
import { buildICS } from '@/lib/calendar/ics';
import { filterFromParams } from '@/lib/calendar/query';

/**
 * The subscribable feed: webcal://ridetrax.eu/calendar.ics
 *
 * Every season in one feed, so a rider who subscribes once keeps getting each new
 * season without doing anything. Accepts the same filters as the page
 * (?category=, ?region=, ?trax=1), so a filtered view can be subscribed to as is.
 */
export async function GET(req: NextRequest) {
  const filter = filterFromParams(req.nextUrl.searchParams);
  const events = filterEvents(getAllSeasons().flatMap((y) => getEvents(y)), { ...filter, from: undefined });
  const name = filter.trax ? 'TRAX: where the collective rides' : 'Romania adventure & off-road (TRAX)';
  return new NextResponse(buildICS(events, name), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="trax-calendar.ics"',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

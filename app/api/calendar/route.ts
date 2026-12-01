import { NextRequest, NextResponse } from 'next/server';
import {
  CURRENT_SEASON, SEASONS, absoluteHref, displayDate, filterEvents, getEvents, legacyType, type CalendarEvent,
} from '@/lib/calendar';
import { filterFromParams } from '@/lib/calendar/query';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

const LEGACY: Record<string, (e: CalendarEvent) => boolean> = {
  trax: (e) => e.trax === 'experience',
  collective: (e) => e.trax === 'joining',
  radar: (e) => !e.trax,
};

/**
 * GET /api/calendar
 *   ?season=2027 (default: the current season)
 *   ?category=adventure,roadbook  ?region=Transilvania  ?trax=1  ?from=YYYY-MM-DD
 *   ?type=trax|collective|radar   (old vocabulary, still accepted)
 */
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const seasonRaw = Number(p.get('season'));
  const season = SEASONS[seasonRaw] ? seasonRaw : CURRENT_SEASON;

  let events = filterEvents(getEvents(season), filterFromParams(p));
  const legacy = p.get('type');
  if (legacy && LEGACY[legacy]) events = events.filter(LEGACY[legacy]);

  const payload = events.map((e) => ({
    id: e.id,
    name: e.name,
    category: e.category,
    trax: e.trax ?? null,
    type: legacyType(e),
    status: e.status,
    date: displayDate(e),
    datePrecision: e.datePrecision ?? 'day',
    startDate: e.startDate,
    endDate: e.endDate ?? null,
    location: e.location ?? null,
    region: e.region ?? null,
    organizer: e.organizer ?? null,
    url: absoluteHref(e),
    note: e.note ?? null,
    lastVerified: e.lastVerified ?? null,
  }));

  return NextResponse.json(
    { season, count: payload.length, subscribe: 'webcal://ridetrax.eu/calendar.ics', events: payload },
    { headers: { ...CORS_HEADERS, 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
  );
}

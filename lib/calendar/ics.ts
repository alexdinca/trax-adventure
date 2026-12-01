import type { CalendarEvent } from './types';
import { absoluteHref, CATEGORY_LABELS, hasFirmDate, TRAX_LABELS } from './index';

/**
 * iCalendar (RFC 5545) for one event or a whole subscribable feed.
 *
 * Only events with firm dates go in: a month-only "date TBC" or a postponed
 * event would sit in someone's phone as a real day. A cancelled event goes in
 * with STATUS:CANCELLED, so subscribers see it struck out instead of keeping
 * the old date forever. UIDs are stable (season + id), so a date change in the
 * data moves the event in every subscribed calendar instead of duplicating it.
 */

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** Fold lines at 75 octets, as the spec asks (counted in UTF-8 bytes). */
function fold(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const out: string[] = [];
  let cur = '';
  for (const ch of line) {
    const limit = out.length === 0 ? 75 : 74;   // continuation lines start with a space
    if (enc.encode(cur + ch).length > limit) { out.push(cur); cur = ch; } else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const ymd = (iso: string) => iso.replace(/-/g, '');

function nextDay(iso: string): string {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function eventIncluded(e: CalendarEvent): boolean {
  return hasFirmDate(e) || (e.status === 'cancelled' && e.datePrecision !== 'month');
}

function vevent(e: CalendarEvent, stamp: string): string[] {
  const url = absoluteHref(e);
  const desc = [
    e.trax ? TRAX_LABELS[e.trax] : null,
    CATEGORY_LABELS[e.category],
    e.organizer ? `Organised by ${e.organizer}` : null,
    e.note ?? null,
    url,
    'From the TRAX calendar: https://ridetrax.eu/calendar',
  ].filter(Boolean).join('\n');
  const lines = [
    'BEGIN:VEVENT',
    `UID:${e.startDate.slice(0, 4)}-${e.id}@ridetrax.eu`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ymd(e.startDate)}`,
    `DTEND;VALUE=DATE:${ymd(nextDay(e.endDate ?? e.startDate))}`,
    `SUMMARY:${esc(e.status === 'cancelled' ? `Cancelled: ${e.name}` : e.name)}`,
  ];
  if (e.location) lines.push(`LOCATION:${esc(e.location)}`);
  if (url) lines.push(`URL:${url}`);
  lines.push(`DESCRIPTION:${esc(desc)}`);
  lines.push(`CATEGORIES:${esc(CATEGORY_LABELS[e.category])}`);
  if (e.status === 'cancelled') lines.push('STATUS:CANCELLED');
  else if (e.status === 'tentative') lines.push('STATUS:TENTATIVE');
  else lines.push('STATUS:CONFIRMED');
  lines.push('TRANSP:TRANSPARENT', 'END:VEVENT');
  return lines;
}

export function buildICS(events: CalendarEvent[], name: string, now: Date = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TRAX//ridetrax.eu calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(name)}`,
    'X-WR-CALDESC:Adventure and off-road motorcycle events in Romania\\, curated by TRAX.',
    'X-WR-TIMEZONE:Europe/Bucharest',
    'REFRESH-INTERVAL;VALUE=DURATION:PT12H',
    'X-PUBLISHED-TTL:PT12H',
    ...events.filter(eventIncluded).flatMap((e) => vevent(e, stamp)),
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

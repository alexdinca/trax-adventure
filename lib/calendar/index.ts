import { season2026 } from './season-2026';
import { season2027 } from './season-2027';
import type { CalendarEvent, Category, Region, Season, Status, TraxRelation } from './types';

export type { CalendarEvent, Category, Region, Season, Status, TraxRelation } from './types';

const BASE = 'https://ridetrax.eu';

/** The season /calendar shows. Older seasons live at /calendar/<year>. */
export const CURRENT_SEASON = 2027;

export const SEASONS: Record<number, Season> = {
  2026: season2026,
  2027: season2027,
};

export const CATEGORY_LABELS: Record<Category, string> = {
  adventure: 'Adventure rides',
  challenge: 'Challenges',
  roadbook: 'Roadbook & navigation',
  camp: 'Camps & meets',
  training: 'Training & open days',
  race: 'Races',
  expo: 'Expos & test rides',
  other: 'Other',
};

export const STATUS_LABELS: Record<Status, string> = {
  confirmed: 'Confirmed',
  tentative: 'Date TBC',
  postponed: 'Postponed',
  cancelled: 'Cancelled',
  'sold-out': 'Sold out',
};

export const TRAX_LABELS: Record<TraxRelation, string> = {
  experience: 'TRAX Experience',
  joining: 'TRAX Will Join',
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December'];
const MON = MONTHS.map((m) => m.slice(0, 3));

/** Events of a season, sorted by start date then name. */
export function getEvents(year: number = CURRENT_SEASON): CalendarEvent[] {
  const season = SEASONS[year];
  if (!season) return [];
  return [...season.events].sort((a, b) =>
    a.startDate === b.startDate ? a.name.localeCompare(b.name) : a.startDate < b.startDate ? -1 : 1);
}

export function getAllSeasons(): number[] {
  return Object.keys(SEASONS).map(Number).sort((a, b) => a - b);
}

export function getTraxEvents(year: number = CURRENT_SEASON): CalendarEvent[] {
  return getEvents(year).filter((e) => e.trax === 'experience');
}

const parts = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m, d };
};

/** "21 Mar", "1–3 May", "28 Jul – 1 Aug", or "May" for a month-only date. */
export function displayDate(e: CalendarEvent): string {
  const s = parts(e.startDate);
  if (e.datePrecision === 'month') return MONTHS[s.m - 1];
  if (!e.endDate || e.endDate === e.startDate) return `${s.d} ${MON[s.m - 1]}`;
  const t = parts(e.endDate);
  if (t.m === s.m) return `${s.d}–${t.d} ${MON[s.m - 1]}`;
  return `${s.d} ${MON[s.m - 1]} – ${t.d} ${MON[t.m - 1]}`;
}

export function monthName(e: CalendarEvent): string {
  return MONTHS[parts(e.startDate).m - 1];
}

export interface MonthGroup {
  month: string;
  events: CalendarEvent[];
}

export function groupByMonth(events: CalendarEvent[]): MonthGroup[] {
  const groups: MonthGroup[] = [];
  for (const e of events) {
    const month = monthName(e);
    const last = groups[groups.length - 1];
    if (last && last.month === month) last.events.push(e);
    else groups.push({ month, events: [e] });
  }
  return groups;
}

/** A real, exportable date: days known, and the event is still happening. */
export function hasFirmDate(e: CalendarEvent): boolean {
  return e.datePrecision !== 'month' && e.status !== 'postponed' && e.status !== 'cancelled';
}

/** Last day of the event, ISO. For a month-only date: the last day of that month. */
export function lastDay(e: CalendarEvent): string {
  if (e.datePrecision === 'month') {
    const { y, m } = parts(e.startDate);
    const d = new Date(Date.UTC(y, m, 0));
    return d.toISOString().slice(0, 10);
  }
  return e.endDate ?? e.startDate;
}

export function absoluteHref(e: CalendarEvent): string | null {
  if (!e.href) return null;
  return e.href.startsWith('http') ? e.href : `${BASE}${e.href}`;
}

/** Old API vocabulary, kept so existing consumers of /api/calendar?type= keep working. */
export function legacyType(e: CalendarEvent): 'trax' | 'collective' | 'radar' {
  return e.trax === 'experience' ? 'trax' : e.trax === 'joining' ? 'collective' : 'radar';
}

export interface EventFilter {
  category?: Category[];
  region?: Region;
  trax?: boolean;           // only events TRAX runs or joins
  from?: string;            // ISO; keep events that end on or after this day
}

export function filterEvents(events: CalendarEvent[], f: EventFilter): CalendarEvent[] {
  return events.filter((e) =>
    (!f.category?.length || f.category.includes(e.category)) &&
    (!f.region || e.region === f.region) &&
    (!f.trax || !!e.trax) &&
    (!f.from || lastDay(e) >= f.from));
}

export const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];
export const ALL_REGIONS: Region[] = ['Muntenia', 'Oltenia', 'Dobrogea', 'Moldova', 'Bucovina',
  'Transilvania', 'Banat', 'Crișana', 'Maramureș'];

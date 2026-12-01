/**
 * Where an edition stands, for the briefing hero (plan §7.6). Replaces the
 * ticking countdown: a plain line that is right before, during and after.
 * Dates are YYYY-MM-DD in Romanian time; `today` comes from the server.
 */

export type EditionPhase = 'before' | 'during' | 'after';

export interface EditionStatus {
  phase: EditionPhase;
  /** Before: whole days until the first riding day. */
  daysToGo?: number;
  /** During: 1-based riding day. */
  dayNumber?: number;
  totalDays: number;
}

const toUTC = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const DAY = 86400000;

export function editionStatus(start: string, end: string, today: string): EditionStatus {
  const totalDays = Math.round((toUTC(end) - toUTC(start)) / DAY) + 1;
  if (today < start) return { phase: 'before', daysToGo: Math.round((toUTC(start) - toUTC(today)) / DAY), totalDays };
  if (today > end) return { phase: 'after', totalDays };
  return { phase: 'during', dayNumber: Math.round((toUTC(today) - toUTC(start)) / DAY) + 1, totalDays };
}

export function todayInBucharest(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(now);
}

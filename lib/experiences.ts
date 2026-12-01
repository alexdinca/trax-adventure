import { experiences, type Experience } from './experiences-data';
import type { Lang } from './i18n';

/**
 * The card layer over the one experiences list (docs/design-refresh-plan.md §7.4).
 * The home preview and /experiences both read from here, so a date or a distance
 * is written once, in lib/experiences-data.ts.
 */

export type CardStatus = 'open' | 'postponed' | 'past';

export interface ExperienceCardData {
  slug: string;
  name: string;
  href: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  dateLabel: string;
  previousDateLabel?: string;
  status: CardStatus;
  oneLine: string;
  difficulty?: Experience['difficulty'];
  analyticsId: string;
}

/** Last riding day as YYYY-MM-DD, or undefined when there is no firm date. */
function lastDay(e: Experience) {
  return e.endDate ?? e.startDate;
}

/** `today` is YYYY-MM-DD in Romanian time, so an edition counts as past the day after it ends. */
export function cardStatus(e: Experience, today: string): CardStatus {
  if (e.status === 'postponed') return 'postponed';
  const last = lastDay(e);
  if (last && last < today) return 'past';
  return 'open';
}

export function todayInRomania(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(now);
}

/**
 * Upcoming first (dated ones by date, then undated, then postponed), past
 * editions after them, most recent first. Past editions are not hidden.
 */
export function experienceCards(lang: Lang = 'en', today = todayInRomania()): ExperienceCardData[] {
  const rank: Record<CardStatus, number> = { open: 0, postponed: 1, past: 2 };
  return experiences
    .map((e) => ({ e, status: cardStatus(e, today) }))
    .sort((a, b) => {
      if (a.status !== b.status) return rank[a.status] - rank[b.status];
      const da = a.e.startDate ?? '9999';
      const db = b.e.startDate ?? '9999';
      return a.status === 'past' ? db.localeCompare(da) : da.localeCompare(db);
    })
    .map(({ e, status }) => ({
      slug: e.slug,
      name: e.name,
      href: e.href,
      photo: e.photo,
      photoAlt: lang === 'ro' ? e.ro.photoAlt : e.photoAlt,
      photoPosition: e.photoPosition,
      dateLabel: lang === 'ro' ? e.ro.dateLabel : e.dateLabel,
      previousDateLabel: lang === 'ro' ? e.ro.previousDateLabel : e.previousDateLabel,
      status,
      oneLine: lang === 'ro' ? e.ro.description : e.description,
      difficulty: e.difficulty,
      analyticsId: e.analyticsId,
    }));
}

/** The hero date and its tag for one experience page. */
export function experienceDate(slug: string, lang: Lang = 'en', today = todayInRomania()) {
  const e = experiences.find((x) => x.slug === slug);
  if (!e) throw new Error(`Unknown experience: ${slug}`);
  const status = cardStatus(e, today);
  return {
    name: e.name,
    date: lang === 'ro' ? e.ro.dateLabel : e.dateLabel,
    status,
    tag:
      status === 'past' ? (lang === 'ro' ? 'Ediție încheiată' : 'Past edition')
      : status === 'postponed' ? (lang === 'ro' ? 'Amânat' : 'Postponed')
      : undefined,
  };
}

/**
 * The nearest experience with a firm date that has not happened yet, for the
 * home page "Next ride" band (plan §8.2). Undated and postponed ones do not
 * count. Undefined when nothing is dated, and the home page shows the calendar.
 */
export function nextRide(lang: Lang = 'en', today = todayInRomania()) {
  const next = experiences
    .filter((e) => e.startDate && cardStatus(e, today) === 'open')
    .sort((a, b) => a.startDate!.localeCompare(b.startDate!))[0];
  if (!next) return undefined;
  const card = experienceCards(lang, today).find((c) => c.slug === next.slug)!;
  const length = [next.duration, next.distanceKm ? `~${next.distanceKm} km` : null].filter(Boolean).join(' · ');
  return { card, location: next.location, length };
}

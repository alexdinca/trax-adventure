import { experiences, type Experience } from './experiences-data';
import type { Lang } from './i18n';

/**
 * The card layer over the one experiences list (docs/design-refresh-plan.md §7.4).
 * The home preview and /experiences both read from here, so a date or a distance
 * is written once, in lib/experiences-data.ts.
 */

export type CardStatus = 'open' | 'postponed' | 'past';

/**
 * Cards describe the experience, not one edition (Alex, 1 Dec 2026: many run
 * again, some have no edition set yet). So a card shows no Postponed or Past
 * edition tag: it shows the date only when a dated edition is coming up, and
 * otherwise the length. Experience pages still say where an edition stands.
 */
export interface ExperienceCardData {
  slug: string;
  name: string;
  href: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  /** The coming edition's date, or the length when no edition is coming up. */
  whenLabel: string;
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

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Order of the five on cards, easy to hard; ties keep the order on /about. */
const ORDER = ['the-ground', 'dobrogea-calling', 'out-there', 'carpathian-ridge', 'long-way-in'];
const DIFFICULTY_RANK = { easy: 0, medium: 1, hard: 2 } as const;

/**
 * A dated edition that is coming up goes first (soonest first); the rest
 * follow from easy to hard. Nothing is hidden.
 */
export function experienceCards(lang: Lang = 'en', today = todayInRomania()): ExperienceCardData[] {
  const upcoming = (e: Experience) => !!e.startDate && cardStatus(e, today) === 'open';
  return experiences
    .map((e) => ({ e, status: cardStatus(e, today) }))
    .sort((a, b) => {
      const ua = upcoming(a.e), ub = upcoming(b.e);
      if (ua !== ub) return ua ? -1 : 1;
      if (ua && ub) return a.e.startDate!.localeCompare(b.e.startDate!);
      const da = a.e.difficulty ? DIFFICULTY_RANK[a.e.difficulty] : 1;
      const db = b.e.difficulty ? DIFFICULTY_RANK[b.e.difficulty] : 1;
      return da - db || ORDER.indexOf(a.e.slug) - ORDER.indexOf(b.e.slug);
    })
    .map(({ e, status }) => ({
      slug: e.slug,
      name: e.name,
      href: e.href,
      photo: e.photo,
      photoAlt: lang === 'ro' ? e.ro.photoAlt : e.photoAlt,
      photoPosition: e.photoPosition,
      whenLabel:
        status === 'open' && e.startDate
          ? (lang === 'ro' ? e.ro.dateLabel : e.dateLabel)
          : (lang === 'ro' ? e.ro.duration : capitalize(e.duration)),
      status,
      oneLine: lang === 'ro' ? e.ro.description : e.description,
      difficulty: e.difficulty,
      analyticsId: e.analyticsId,
    }));
}

/**
 * What an experience page header says under the name. Same rule as the cards
 * (Alex, 1 Dec 2026): the date only when a dated edition is coming up,
 * otherwise the length. No Postponed / Past edition tag.
 */
export function experienceDate(slug: string, lang: Lang = 'en', today = todayInRomania()) {
  const e = experiences.find((x) => x.slug === slug);
  if (!e) throw new Error(`Unknown experience: ${slug}`);
  const status = cardStatus(e, today);
  const upcoming = status === 'open' && !!e.startDate;
  return {
    name: e.name,
    date: upcoming ? (lang === 'ro' ? e.ro.dateLabel : e.dateLabel) : (lang === 'ro' ? e.ro.duration : capitalize(e.duration)),
    status,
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

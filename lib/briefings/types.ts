/**
 * The shape of a rider briefing (docs/briefing-redesign-plan.md §5). One
 * template renders every briefing from this data, so the three stop drifting.
 * Copy strings may use **emphasis** (rendered by rich() in lib/i18n).
 */

export interface BriefingFact {
  label: string;
  value: string;
  note?: string;
}

export interface BriefingDay {
  day: number;
  title: string;
  /** Per-day notes kept from the original data. Not shown yet (see plan §4). */
  stats?: { val: string; key: string }[];
  paragraphs: string[];
  gpxFile?: string;
  gpxNote?: string;
}

export interface BriefingNight {
  night: string;
  where: string;
  type: string;
  note: string;
}

export interface CheckItem {
  id: string;
  name: string;
  note?: string;
  essential?: boolean;
}

export interface CheckGroup {
  title: string;
  items: CheckItem[];
  /** "Leave behind": shown as a list, not ticked. */
  leaveBehind?: boolean;
}

export interface BriefingPhoto {
  src: string;
  alt: string;
}

export interface Briefing {
  /** Experience slug in lib/experiences-data.ts (name, level). */
  slug: string;
  name: string;
  /** First and last riding day, YYYY-MM-DD (Romanian time). */
  start: string;
  end: string;
  hero: BriefingPhoto & {
    kicker: string;
    /** Dates and route line under the name, as written in the briefing. */
    line: string;
    confidential: string;
  };
  facts: BriefingFact[];
  readFirst: { label: string; title: string; paras: string[]; photo?: BriefingPhoto };
  route: {
    label: string;
    title: string;
    allDaysNote: string;
    days: BriefingDay[];
    gpxFootnote?: string;
  };
  routeLogic?: { label: string; title: string; paras: string[]; photo?: BriefingPhoto };
  fuel?: { label: string; title: string; paras: string[] };
  sleep?: { label: string; title: string; nights: BriefingNight[]; paras: string[]; quote?: string; photo?: BriefingPhoto };
  bike?: { label: string; title: string; items: string[]; closing?: string };
  pack?: { label: string; title: string; intro: string[]; groups: CheckGroup[]; doneLine?: string; storageKey: string };
  rules?: { label: string; title: string; items: string[]; closing?: string };
  emergency?: { label: string; title: string; paras: string[] };
  footer: string;
}

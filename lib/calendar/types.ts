/**
 * The calendar: every adventure and off-road event worth knowing about in Romania.
 *
 * Two things that used to share one field are kept apart here:
 *   - what the event is (`category`), which riders filter by;
 *   - what TRAX has to do with it (`trax`), which only marks our own experiences
 *     and the events the collective rides together.
 * An event with no `trax` value is simply listed: the calendar is a resource for
 * everyone, not a list of where TRAX goes.
 */

export type Category =
  | 'adventure'   // adventure rides and rallies, multi-day, non-competitive
  | 'challenge'   // skills and team challenges for adventure bikes (brand series included)
  | 'roadbook'    // roadbook, navigation, treasure hunts
  | 'camp'        // camps, meets, traveller gatherings, brand gatherings
  | 'training'    // training days, fun rides, open days at off-road parks
  | 'race'        // races worth riding or watching: hard enduro, rally raid, motocross
  | 'expo'        // shows with test rides
  | 'other';

export type TraxRelation =
  | 'experience'  // designed and led by TRAX
  | 'joining';    // organised by others, the collective rides it together

export type Status =
  | 'confirmed'
  | 'tentative'   // expected, the organiser has not announced the date yet
  | 'postponed'   // announced, then pulled, no new date
  | 'cancelled'
  | 'sold-out';

export type Region =
  | 'Muntenia' | 'Oltenia' | 'Dobrogea' | 'Moldova' | 'Bucovina'
  | 'Transilvania' | 'Banat' | 'Crișana' | 'Maramureș';

export interface CalendarEvent {
  /** Stable slug, unique within its season. */
  id: string;
  name: string;
  /** ISO date. With `datePrecision: 'month'`, only the year and month are meaningful. */
  startDate: string;
  endDate?: string;
  /** 'month' = the organiser has not announced the days yet; shown as "May · date TBC". */
  datePrecision?: 'day' | 'month';
  category: Category;
  trax?: TraxRelation;
  status: Status;
  location?: string;
  region?: Region;
  organizer?: string;
  /** Where to read more: the organiser's page, or our own experience page. */
  href?: string;
  note?: string;
  /** Where the date came from (a URL or a short description). */
  source?: string;
  /** ISO date the date was last checked against the source. */
  lastVerified?: string;
}

export interface Season {
  year: number;
  events: CalendarEvent[];
}

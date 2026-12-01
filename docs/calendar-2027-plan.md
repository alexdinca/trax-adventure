# ridetrax.eu/calendar → the Romanian adventure & off-road calendar (plan for 2027)

Written 01.12.2026. Based on the current code (`app/calendar/page.tsx`, `components/CalendarClient.tsx`, `lib/calendar-data.ts`, `app/api/calendar/route.ts`) and a web search for comparable calendars and event sources.

## 1. What the research says

**The gap is real.** Searching in Romanian and English for an adventure / off-road event calendar for Romania returned only single-discipline or single-venue lists:

| Source | Covers | Misses |
|---|---|---|
| zonaenduro.ro, enduro21.com | Romanian hard enduro series (CNIR rounds + cup) | everything that isn't hard enduro |
| frm.ro | federation competitions (MX, enduro, rally raid) | non-federation events, hard to read |
| tcsracingpark.ro/calendar, motorparkromania.ro | their own venue | everything elsewhere |
| redbullromaniacs.com | Romaniacs (2027: 27–31 July, registration open since 1 Oct 2026) | — |
| brand pages (CFMOTO MT Challenge, BMW GS Challenge, Yamaha Ténéré Event, KTM Adventure Rally) | their own series | each other |
| Facebook events | most small events (camps, treasure hunts, roadbook) | not searchable, links rot |

Nobody puts adventure rallies, roadbook events, brand challenges, camps, training days and the big races in one place. That is exactly what the 2026 TRAX calendar already does at small scale (28 events: 4 TRAX, 10 "will join", 14 radar).

**Precedents abroad** are either magazine event lists (motorradundreisen.de/eventkalender) or a rider's paid/curated rally list (Motomis Adventures' US rally list). Their lesson: the value is curation plus completeness, and the list has to be kept current or it dies.

**Caveat:** this was a web search, not an exhaustive audit. Facebook groups and Romanian forums are not indexed well; someone may keep a list there. Worth asking in the Collective before claiming "the only one".

## 2. Positioning

- One line: *every adventure and off-road event worth knowing about in Romania, in one place, kept current.*
- TRAX is the curator, not the subject. TRAX experiences stay highlighted, but as one layer of the calendar, not its frame.
- Inclusion rule (proposed): events a rider on an adventure or dual-sport bike can attend or would want to watch, in Romania or within a day's ride. In: adventure rallies, roadbook/navigation events, brand challenges, camps and traveller meets, off-road training days, open track days at off-road parks, expos with test rides, the headline races (Romaniacs, RoRallyMarathon, hard enduro rounds). Out by default: road-only meets, circuit racing, national MX rounds (unless TRAX is going).

## 3. Data model changes (`lib/calendar-data.ts`)

Today one field (`type: trax | collective | radar`) mixes two things: what the event is and TRAX's relationship to it. Split them.

```ts
interface CalendarEvent {
  id: string;                 // slug, stable: 'romaniacs-2027'
  name: string;
  startDate: string; endDate?: string;      // ISO; the display date is derived, not typed by hand
  category: 'adventure-rally' | 'roadbook' | 'brand-challenge' | 'camp-meet' | 'training'
          | 'track-day' | 'hard-enduro' | 'rally-raid' | 'expo';
  trax?: 'experience' | 'joining';          // replaces trax / collective; absent = listed only
  status: 'confirmed' | 'tentative' | 'postponed' | 'cancelled' | 'sold-out';
  location?: string; county?: string; region?: 'Muntenia' | 'Transilvania' | ...; lat?: number; lng?: number;
  organizer?: string; href?: string; registrationHref?: string;
  level?: 'any' | 'some-offroad' | 'experienced';
  bikes?: ('adventure' | 'enduro' | 'any')[];
  price?: string; note?: string;
  source: string;             // where the date came from
  lastVerified: string;       // ISO date, shown on the page
}
```

- Files per season: `calendar-2026.ts` (archive), `calendar-2027.ts`. Routes: `/calendar` = current season, `/calendar/2026` = archive.
- Keep the data in the repo (typed, reviewed, free). A database is not needed at ~80–120 events a year.
- Fix while there: page metadata and schema hard-code "2026"; JSON-LD marks every event `EventScheduled`, including the postponed one; month names and display dates are typed by hand.

## 4. Page changes (layout and features)

Ordered by value for the effort.

1. **Subscribe to the whole calendar** (`/api/calendar.ics`, `webcal://`). One tap puts every event, and every later change, in the rider's phone calendar. Also filtered feeds (`?category=`, `?trax=1`). This is the feature that makes it a resource instead of a page.
2. **Filters**: category chips, region, "TRAX is going", "hide past". State in the URL so a filtered view can be shared.
3. **"Next up" strip** at the top: the next 3 events with a countdown; past events collapse per month.
4. **Event pages** `/calendar/[id]`: details, map pin, links, add-to-calendar, share image. Each one is a search landing page ("Touratech Rally Romania 2027 date") with proper `Event` JSON-LD.
5. **Two views**: the current list (default on phones) and a month grid on desktop. A map view is a later step.
6. **Status and freshness**: tentative / sold out / cancelled badges, and "verified on 12 Feb" per event.
7. **"Suggest an event"** form (name, date, link, contact) → an email to you or the existing admin (`app/app/admin`). Organisers and riders keep it complete for you.
8. **Copy**: the header "Where the Collective Will Be" becomes the resource's promise; the TRAX legend shrinks to one line.

## 5. Light and dark

- The site is dark-only today (`--background: #0E0F11`, Tailwind `trax-*` colours hard-coded in the component).
- Scope the theme to the calendar: define tokens (`--cal-bg`, `--cal-text`, `--cal-muted`, `--cal-line`, `--cal-accent`, `--cal-chip`) on a wrapper, with dark values = today's look and light values from the three-colour set (bone `#E8E0CC` ground, ink `#0E0F11` text, burgundy `#8C1D18`, ochre `#D0A564`).
- Default follows `prefers-color-scheme`; a toggle stores the choice in `localStorage`.
- Refactor `CalendarClient.tsx` to use the tokens instead of `text-trax-white/70` etc. The nav and footer stay dark unless you want the whole site themed (bigger job, separate decision).
- More engaging than the Bible layout allows: category colour dots, organiser logos (with permission), a hero photo per month or per TRAX event, the countdown.

## 6. Filling 2027

Sources to sweep in December–February, then monthly:

- Already on the 2026 calendar (ask each organiser for the 2027 date): RAMS Fun Ride, Yamaha Ténéré Event, CFMOTO MT Challenge (4 stages), MotoRide Expo, Adventure Riders Challenge, Trails Adventure Camp, Treasure Hunt Țara Călățelului, Moto24 Adventure Camp, Pîr-Pîr-Poc, Roadbook Experience, Roadbook Adventure Challenge, BMW GS Challenge, RoRallyMarathon, Touratech Rally Romania, Red Bull Romaniacs (27–31 July 2027, confirmed), Dusty Lizard, HU Romania.
- New to check: KTM Adventure Rally (the 2025 Europe edition was in Sibiu; no 2027 date found), hard enduro rounds (zonaenduro.ro list: Arsenal, X-Cape, Enduro Heniu, Greu Enduro Holbav, Golden Mountain…), national rally raid rounds (Baja Borsec etc.), TCS and Merei park calendars, importer events (Honda, Triumph, Ducati, Husqvarna), training schools.
- Target: 60+ events at launch, each with a source and a verified date. Mark unconfirmed ones "tentative" rather than leaving them out.

## 7. Making it known

- Launch post + a monthly "what's on this month" carousel on @ridetrax (the calendar becomes a recurring content source).
- Email every listed organiser: "you're on it, here's your link, tell us if a date changes." They share it; some link back.
- A "Listed on the TRAX calendar" badge/link organisers can use.
- PeMotoare.ro: a yearly "calendarul adventure 2027" article pointing to it.
- The calendar subscription itself: every subscriber sees TRAX in their phone all year.
- SEO: event pages + a Romanian title ("Calendar evenimente moto adventure și off-road România 2027").

## 8. Phases

| Phase | When | What |
|---|---|---|
| 1. Foundation | December | new data model, 2026 archived, 2027 file seeded, metadata/schema fixes |
| 2. Resource | January | filters, next-up, status/freshness, full-calendar subscription, light/dark |
| 3. Launch | early February (before season announcements peak) | event pages, share images, suggest-an-event form, organiser emails, launch post |
| 4. Later | spring | month grid, map view, monthly carousel routine |

## 9. Risks

- **Stale dates** are the main one: a wrong date on "the" calendar costs trust. Mitigation: `lastVerified` shown, monthly sweep, the suggest form, feed updates.
- **Workload**: ~100 events × checks. Budget an hour a month in season, or delegate a sweep to a scheduled task that flags changes for you.
- **Brand dilution**: a busy, colourful aggregator page next to the restrained TRAX pages. Keeping the theme scoped to `/calendar` contains it.
- **Logos and photos** of other organisers need their OK.

## 10. Decisions for you

1. **Language**: the site is English; the audience for a Romanian events resource is Romanian. Recommendation: Romanian-first on `/calendar`, English toggle.
2. **Theme scope**: calendar only (recommended) or the whole site.
3. **Inclusion rule**: is the list in §2 right? Especially hard enduro rounds and MX.
4. **Neighbouring countries**: include Bulgaria / Hungary / Serbia headline events or Romania only?

## Progress

**01.12.2026: phases 1 and 2 built (not committed, not deployed).** Decisions: English, theme on the calendar only, inclusion rule as in §2, Romania only.

- Data: `lib/calendar/` (`types.ts`, `season-2026.ts` archive, `season-2027.ts`, helpers in `index.ts`, `ics.ts`, `query.ts`, `schema.ts`). The old `lib/calendar-data.ts` and `components/CalendarClient.tsx` are gone.
- 2027 seeded with 19 events: Red Bull Romaniacs confirmed (27–31 Jul), the rest "Date TBC" in the month of their 2026 edition. MX rounds, the Gentleman's Ride and Pîr-Pîr-Poc were not carried over (outside the inclusion rule or unclear). TRAX's own 2027 experiences still to add.
- Pages: `/calendar` = current season (`CURRENT_SEASON` in `lib/calendar/index.ts`), `/calendar/2026` = archive.
- Feed: `webcal://ridetrax.eu/calendar.ics` (all seasons, same filters as the page; TBC and postponed events left out, cancelled ones sent as cancelled).
- API: `/api/calendar` with `?season=`, `?category=`, `?region=`, `?trax=1`, `?from=`; the old `?type=` still works.
- Page: filters in the URL, next-up strip, status badges, "verified" dates, subscribe (Apple/Outlook, Google, copy link), suggest-an-event via WhatsApp, auto/light/dark toggle.
- Still to do (phase 3): event pages, share images, a real suggest form, organiser emails, the 2027 data sweep.

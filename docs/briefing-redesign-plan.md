# Briefing pages redesign: plan

Written 1 December 2026, after the public-site refresh (`docs/design-refresh-plan.md`, phases 1–6 merged) and the calendar pass (#12) and accessibility fixes (#13). This plan brings the three rider briefings into the same system and applies every decision made along the way.

Pages: `/briefing/out-there`, `/briefing/dobrogea-calling`, `/briefing/carpathian-ridge`. Each opens only with its token (`?token=…`, set per page in the environment) and is `noindex`.

## 1. Who uses a briefing, and when

A briefing is read by a confirmed rider, on a phone, in the days before the ride and again on the morning of each day: at a fuel stop, in a cabana, sometimes outdoors in sun, sometimes with gloves on, sometimes with weak signal. It is a working document, not a sales page. That sets the bar higher than the public site:

- The answer to "where do we sleep tonight", "where is fuel", "what do I still need to pack" must be one tap away, not 17 screens down.
- Text must read in sunlight: dark-on-light reading bands, no faded text.
- Controls must work with gloves: 56px where practical, never under 48px.
- It must still work with poor signal once loaded, and GPX files must download in one tap.

## 2. What is there today (measured on the live Out There briefing, 375px)

- 207 text items; **96 under 14px**, **86 in mono**, **51 below 4.5:1 contrast**. 8 controls under 44px.
- The page is about **13,700px tall**, around 17 phone screens, with no way to jump to a section.
- The hero fades in on load (an `animate-` effect we removed everywhere else); the top of the page renders near-black for a moment.
- Typography is the frozen legacy set (`components/ui/legacy/Typography.tsx`, Inter body, mono labels with wide tracking, `text-trax-red` accents), kept on purpose during the public refresh.
- **Countdowns** to 1 May (Dobrogea) and 14 August (Out There) 2026 now show 00:00:00:00.
- Shared ideas built three times over: day tabs plus map, elevation chart, GPX list, packing checklist with progress (saved in the browser), requirement lists, rules. Out There and Dobrogea each have their own version of each; Carpathian Ridge has a simpler, list-only version.
- No analytics on briefings (correct: they are private). `noindex` on all three. Tokens checked per request (made explicit in phase 6).

## 3. Decisions already made that apply here

From the public refresh and Alex's later calls, all carried over:

1. **Design system**: IBM Plex Sans only, body 18–20px, labels 14–15px uppercase with light tracking, no mono, no faded text, no page fade-in, square corners, ink / paper / bone bands, burgundy primary buttons, ochre labels on dark and deep ochre on light.
2. **Accessibility bar**: text at least 4.5:1, controls at least 44px (48–56px here), one `<main>`, skip link, real heading order, visible focus, works at 200% and 400% zoom, nothing animates under reduced motion.
3. **English** (the site default). Romanian is built but hidden; briefings stay English unless Alex decides otherwise (see 11).
4. **No phone-call call to action.** The one exception worth asking about is the emergency section (112 and the trip contact), see 11.
5. **Experience names stay in English.** Level as set on the public pages: The Ground and Dobrogea Calling Easy, Out There Medium, Carpathian Ridge and The Long Way In Hard.
6. **No prices.** Practical money notes stay (for example "Cash: Romanian lei" for fuel and the village shop); nothing about what the experience costs.
7. **Out There nights are not filmed or photographed.** No night or fire-circle images; camp at sunset is fine.
8. **No photographer credits**, except @katanafpv if Alex names him.
9. **Weather** is framed as forecast and conditions, never as bad weather coming.
10. **Edition vs experience**: public pages describe the experience; a briefing is the one place that is about a specific edition, so it keeps dates, but must say clearly when that edition is over (see 7.6).

## 4. Facts to reconcile before building

The briefings and the public pages disagree in places. Nothing ships until Alex picks the right value:

| Item | Briefing says | Public page / data says |
|---|---|---|
| Out There nights | "2 nights, both wild" (facts) but "Cabana, village shop" (packing note) | "Cabana, then wild camp" |
| Out There distance | ~680 km, ~220 km of it mountain trail | GPX files: about 224 + 135 + 93 km (the Day 3 track probably stops at the asphalt) |
| Out There photos | Carpathian Ridge photos (IMG_6440/6444/6451) and a Bolboci drone shot | Out There's own photos (bliss-there, on-there, up-there, out-there) |
| Carpathian Ridge | Full briefing for a dated edition | Postponed, no date |
| Carpathian Ridge GPX | Tracks named "AR25" (rally tracks?) | Same files; per-day km 142 / 260 / 165 |

## 5. Approach

Build the briefing **once** as a template fed by data, the way the experience pages work now, instead of three hand-built pages.

- `lib/briefings/types.ts`: one `Briefing` shape (edition dates, facts, read-first notes, days with route and km and GPX file, fuel and water, sleeping, bike requirements, packing list, rules, emergency).
- `lib/briefings/{out-there,dobrogea-calling,carpathian-ridge}.ts`: the content, moved out of the components word for word (copy is not rewritten in this project, only moved and reordered). Name, level and photos come from `lib/experiences-data.ts` so they cannot drift again.
- `components/briefing/*`: the template and its parts (section 6).
- Each `app/[lang]/briefing/<slug>/page.tsx` keeps its own token check and just renders the template with its data.
- The three map components stay (Leaflet), wrapped in one `RouteBlock` so the day tabs, elevation chart and GPX list behave the same everywhere.
- Delete `components/ui/legacy/Typography.tsx` and the `trax-briefing` Inter override at the end; nothing else uses them.

## 6. Components

Reused from the public site: `Band`, `Container`, `Headline`/`SubHeadline`/`Body`/`Label`/`Em`, `FactGrid`, `DayBlock`, `LevelBadge`, `BulletList`, `buttonClasses`.

New, in `components/briefing/`:

- **`BriefingHero`**: ink band, photo at full strength with shade only behind the text, "Briefing · Confirmed riders" label, experience name, edition dates in large type, level badge. No countdown animation (see 7.6).
- **`SectionIndex`**: a sticky jump bar under the header on phones ("Route · Fuel · Sleep · Bike · Pack · Rules · Emergency"), horizontally scrollable, 48px targets, current section highlighted. On desktop a left-hand list. This fixes the 17-screen problem without cutting content.
- **`TodayCard`** (during the edition only): on each riding day, the top of the page shows that day: route, km, where we sleep, fuel notes, with a button to the day's GPX. Before and after the edition it is not shown.
- **`RouteBlock`**: day tabs as real buttons (56px, `aria-pressed`), the map, the day's character text, an **accessible elevation chart** (the drawing plus a one-line text summary: start, highest point, end), and GPX downloads as full-width buttons with file size.
- **`PackingChecklist`**: one shared component for all three. Rows are 56px checkboxes with the label on the row, essentials marked in words ("Essential"), progress as text and bar ("12 of 31 packed"), saved in the browser as today (same storage keys, so riders keep their ticks), a "Clear" action with confirmation.
- **`RuleList`** and **`RequirementList`**: numbered or bulleted lists at body size on paper.
- **`EmergencyBlock`**: 112 and how the trip contact is shared, on a bone band near the end and linked from the section index. Wording and whether 112 is a tap-to-call link are Alex's decision (11).
- **`Calibration`** (Dobrogea's mental-prep bars): kept as an idea, rebuilt as labelled rows with the word written out, not only a bar width.

## 7. Page template (same order on all three)

1. **Hero** (ink): name, edition dates, level, "Briefing · Confirmed riders".
2. **Section index** (sticky on phones).
3. **Today** (paper, only during the edition).
4. **Read this first** (paper): the existing "The Word" text, shortest lines first.
5. **Key facts** (paper, `FactGrid`): dates, start and finish, length (days and km), level, sleeping, group size.
6. **Route** (paper): `RouteBlock` with day tabs, map, day character, elevation, GPX.
7. **Fuel, food and water** (paper).
8. **Where we sleep** (paper), with the camp or cabana per night.
9. **The machine** (bone): bike requirements.
10. **Pack** (paper): `PackingChecklist`, then "Leave behind".
11. **How the group rides** (ink): the rules.
12. **Mental prep** (Dobrogea only, ink): calibration rows.
13. **If something goes wrong** (bone): `EmergencyBlock`.
14. **Photos** (ink): two or three, from the experience's own folder.

Sections with no content for an experience are left out. No copy is deleted; it is reordered.

### 7.6 Edition status

The countdown becomes a plain status line in the hero, computed from the edition dates (Romanian time):

- Before: "Starts in 12 days · 14–16 August 2026"
- During: "Day 2 of 3 · today: Up There"
- After: "This edition is over · 14–16 August 2026", and the Today card is hidden.

No ticking seconds (it reads as noise, costs battery and is a motion effect). Postponed editions (Carpathian Ridge) say so in the hero with the same wording as the public page's notify text.

## 8. Field-use details

- **Light reading bands by default**: paper with ink text for everything a rider reads on the road; ink bands only for the hero and the rules.
- **Print and save**: a print stylesheet (no header, no map tiles, checklists as boxes) so a rider can save the briefing as a PDF before losing signal.
- **GPX**: direct download links, one per day plus "all days" where a combined file exists; file sizes shown.
- **Images**: served through `next/image` (the public-site watermark finding applies here too); hero `priority`, the rest lazy.
- **No external fonts at build time** if Alex approves the local-fonts change; otherwise unchanged.

## 9. Phases (each one PR against `master`, merge order noted in the PR)

- **B1. Data and template.** Types, data files (copy moved verbatim), `components/briefing/*`, `RouteBlock`, `PackingChecklist`. Out There rendered with the new template behind the same URL and token. Facts left exactly as they are until 4 is decided.
- **B2. Out There review.** Alex reviews on the Vercel preview (token link in the PR, not in the description text). Fix what he finds.
- **B3. Dobrogea Calling and Carpathian Ridge** on the same template, then delete the legacy typography and the Inter override.
- **B4. Checks** (section 10) on the live site, plus the facts from section 4 applied.

## 10. Checks before each PR is handed back

- `next build`, `npm test` pass; token check tested (right token 200, none or wrong 404, for all three).
- At 375px: no text under 16px except 14–15px labels, nothing below 4.5:1, controls at least 48px, no horizontal scroll; 200% and 400% zoom.
- Keyboard: section index, day tabs, checklist and downloads reachable and visibly focused; checklist operable with Space.
- Reduced motion: nothing moves. No countdown ticking.
- Packing ticks saved before the change are still ticked after it (same storage keys).
- Print preview readable.
- Lighthouse accessibility 100 on all three (with token).

## 11. Decisions needed from Alex

1. **Facts in section 4**: which values are right (Out There nights and distance, photos; whether Carpathian Ridge keeps a briefing while postponed).
2. **Emergency section**: keep "112" and the trip-contact note as they are? Make 112 a tap-to-call link (a safety exception to the no-call rule), or text only?
3. **Today card**: wanted, or keep the page the same every day?
4. **Language**: briefings in English only, or a Romanian version later through the same hidden-Romanian setup?
5. **Editions**: when Out There runs again in 2027, replace the 2026 briefing at the same URL with a new token, or keep 2026 at its own address as an archive?
6. **Photos**: which photos per briefing (Out There currently uses Carpathian Ridge photos and a Bolboci shot).

# ridetrax.eu design refresh: plan for implementation

Written 1 December 2026. For the implementing model (Opus). Read the whole file before touching code.

## 1. Goal

The site reads like a designer's manifesto: dark, tiny uppercase mono labels, faded photos, facts at the bottom. The riders are Romanian men over 30, many over 40, on phones, not tech people, some not confident readers. They need to answer five questions in ten seconds: **what is it, when, where, how hard, how do I get in.**

Keep the TRAX look (ink, bone, burgundy, ochre, tyre mark, calm tone). Borrow the plainness of Adventure Country Tracks, Trans Euro Trail and BDR: big facts, real photos at full strength, filled buttons that say what they do.

This is a restyle and a re-ordering. It is not a rewrite of the brand voice and not a new site.

## 2. Scope

In scope: the public marketing pages.

- `app/page.tsx`, `app/experiences`, `app/dobrogea-calling`, `app/out-there`, `app/carpathian-ridge`, `app/the-ground`, `app/long-way-in`, `app/about`, `app/manifesto`, `app/contact`, `app/field-notes/**`, `app/privacy`, `app/not-found.tsx`
- `components/Navigation.tsx`, `PublicChrome.tsx`, `Footer.tsx`, `ExperiencesClient.tsx`, `ExperiencesPreviewClient.tsx`, `WhatsAppCTA.tsx`, `DobrogeaCallingCTA.tsx`, `components/ui/*`
- `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`

Out of scope, do not change:

- `app/app/**` and everything under `.trax-app` in `globals.css` (the rider product has its own design rules).
- `app/briefing/**` (bare pages, own layout).
- `app/calendar/**` and the `.cal` theme, except where the new nav needs the `html[data-cal-light]` overrides updated (see 5.2).
- All `app/api/**`, analytics event names, structured data, metadata, routes, sitemap.

## 3. What is wrong today (measured on the live site)

| Problem | Evidence |
|---|---|
| Small text everywhere | 58 uses of `text-xs` (12px), 42 of `text-[11px]`, 15 of `text-[10px]`, 94 of `text-sm`. Dates on experience cards are 12px. |
| Uppercase mono with wide tracking for labels, nav and links | 80 uses of `tracking-widest`. Nav is 14px mono caps on desktop and 12px in the phone menu. All-caps flattens word shapes and is slower to read. |
| Low contrast | Grey at 40–60% opacity (`text-trax-grey/50` ×24, `/60` ×23, `/40` ×11). `#OnTRAX` in the footer measures 3.5:1. Red `#E03030` on ink is about 4.2:1, below the 4.5:1 minimum, and it is used for 18px sub-headings and inline emphasis. |
| Photos dimmed | `.trax-image` desaturates and darkens; hero images carry `opacity-50` to `opacity-90` plus a black multiply layer. Riders want to see the terrain and the bikes. |
| Facts last | On `/dobrogea-calling` (7,255px tall on a phone) the date, distance and start point first appear near the bottom, after five sections of philosophy. No price, no level, no bike type on most pages. |
| Calls to action hard to see and hard to understand | Buttons are thin grey outlines on black. Labels are "Answer the Calling", "Show Up", "Join when ready". The copy says "There is no public booking button." Nothing says the button opens WhatsApp. |
| Header floats over content | Logo and burger are `fixed` with `mix-blend-difference` and no background. On a phone the word TRAX sits on top of body text while scrolling. |
| Tap targets too small | Burger is 32×32. Footer social links are 16px tall. |
| Dead space | `Spacer size="xl"` is 256px. A phone user scrolls an empty screen between sections. |
| Blank first paint | Pages wrap in `animate-fade-in`; the first screenshot of a page is black. |
| English only | `<html lang="en">` and all copy in English, for a Romanian audience. |
| Stale facts on cards | Home card for The Ground says "14th November", the page says 21 November 2026. Home card for Dobrogea says 650km, the page says ~738km. Footer says © 2025. |

## 4. What the reference sites do

**Adventure Country Tracks** (adventurecountrytracks.com, and its `/romania/` track page)

- Body text 17.6px with 35px line height, dark grey on white. Headings Poppins 600–800, 38–56px.
- Track page opens with a full-strength photo and a badge, then a fact block: Expertise level, Length, Track type, Recommended duration, Accommodation, Language. Each fact is a big label and a big value.
- Each day is a repeated block: Day N, Start, End, Length, Difficulty, off-road percentage, then hotel and food.
- Three filled green buttons with literal labels: "Download track", "Find out more about the route", "Notify track issues".
- Solid colour bands (green, white, charcoal) separate sections.
- Do not copy: scroll-triggered animations that leave blank screens, pages 25,000px tall, the whole menu hidden behind "Explore ACT", a full-screen cookie wall.

**Trans Euro Trail** (transeurotrail.org)

- The hero says what it is in three plain sentences: a 100,000km GPX route, made by the community, free.
- The home page is a grid of country tiles with big bold names. One tap to the thing you came for.
- Country page has a fixed order: map, a person to contact, a download button, then Route info (length, best time of year, language, currency, emergency number, camping law), Route overview, What not to miss.
- Cream and teal with orange accent: a light, warm page that still has character.
- Do not copy: burger menu on desktop, italic bold everywhere, system Arial.

**Backcountry Discovery Routes** (ridebdr.com)

- Four task tiles at the top named by what the rider wants to do: Plan your ride, Download GPS tracks, Stay current, Stay safe. Each has one sentence under it.
- Bright, unfiltered photos of riders on loaded bikes.
- One filled yellow button per block, about 67px tall.
- A visible phone number and email in the footer, plus FAQ.
- Condensed uppercase headings (Oswald) only for short titles; body is sentence case.
- Do not copy: 15px body text, a slider that loads blank.

**Common to all three:** light or solid backgrounds for reading, photos at full strength, facts as big label/value pairs, buttons that are filled and literal, a repeating structure on every route page.

## 5. Readability rules (the standard every change is checked against)

1. Body text 18px minimum on phones, 19–20px on desktop. Nothing a rider must read is below 16px. Legal small print may be 15px.
2. Contrast at least 4.5:1 for all text, 7:1 for body. No opacity modifiers on text colours; pick a solid colour.
3. Sentence case for everything longer than three words. Uppercase only for short labels of one to three words, at 14px or more, with tracking no wider than 0.06em.
4. No monospace for anything a rider reads. Mono is allowed only for numbers in a data table if wanted, and never below 16px.
5. Line length 45–70 characters (`max-w-[62ch]`), line height 1.6–1.7.
6. Tap targets at least 48×48px with 8px between them.
7. Buttons are filled, say what happens, and name the channel: "Scrie-ne pe WhatsApp" not "Answer the Calling".
8. One primary action per screen. It is the same action on every experience page.
9. Nothing important depends on hover. Phones have no hover.
10. Long reading runs sit on a light background. NN/g's review of the research found dark-on-light reads better for small text; dark mode is fine for heroes, bands and short blocks.
11. Respect `prefers-reduced-motion`. No fade-in on page load.
12. Page works at 200% browser zoom with no horizontal scroll.

## 6. Design direction

### 6.1 Colour

Add the brand palette to `tailwind.config.ts`. Keep the old names so untouched pages still compile.

| Token | Hex | Use |
|---|---|---|
| `trax-ink` | `#0E0F11` | Dark bands, text on light |
| `trax-bone` | `#E8E0CC` | Text on dark, card surface on light |
| `trax-paper` | `#F4F1E8` | Light reading background (already used by the calendar) |
| `trax-burgundy` | `#8C1D18` | Primary buttons, links and emphasis on light. 6.9:1 on bone. |
| `trax-ochre` | `#D0A564` | Accent, labels and links on dark. 8.4:1 on ink. |
| `trax-ochre-deep` | `#8A6424` | Ochre for text on light |
| `trax-stone` | `#5C5850` | Secondary text on light. Solid, no opacity. |
| `trax-ash` | `#B4B1A8` | Secondary text on dark. Solid, no opacity. Check it measures 7:1 or better on ink. |

Rules:

- Red `#E03030` stops being a text colour. On dark, emphasis is ochre or bold bone. On light, emphasis is burgundy.
- `trax-red` stays defined for the pages out of scope.
- A burgundy button with bone text is the one primary button style on both dark and light.

### 6.2 Page rhythm: dark bands and paper bands

Each page alternates:

- **Dark band** (ink): header, hero with photo, the "who it is for" statement, footer. Keeps the TRAX mood.
- **Paper band** (`trax-paper`, ink text): fact block, day-by-day, what to bring, FAQ, long copy. This is where reading happens.

Build a `Band` component in `components/ui/Band.tsx` with `tone="ink" | "paper" | "bone"`, which sets background, text colour and vertical padding (`py-16 md:py-24`). Replace `Spacer size="xl"` and `lg` between sections with band padding. No gap between sections is taller than 96px on phones.

The fixed tyre-mark watermark (`BackgroundMark`) stays on dark bands only. On paper bands the band's own background covers it. Keep it at its current strength.

### 6.3 Type

- Headings: keep **IBM Plex Sans**, weight 600–700, drop `tracking-trax-wide` on headings (set to 0). Sizes: h1 40px phone / 64px desktop, h2 30 / 44, h3 22 / 26.
- Body: move body to **IBM Plex Sans 400** too, or keep Inter; pick one and use it everywhere. One family for headings and body is simpler and still TRAX. Remove the 300 weight.
- Remove IBM Plex Mono from public pages. `MonoLabel` becomes `Label`: Plex Sans 600, 14–15px, uppercase, tracking 0.06em, ochre on dark and ochre-deep on paper. Keep exporting `MonoLabel` as an alias so nothing breaks, with the new style.
- Load fonts with `next/font/google` in `app/layout.tsx` instead of the `@import` in `globals.css` (faster first paint, no layout jump). The `/app` product still needs Plex Mono: keep it loaded and scoped to `.trax-app`.
- Both fonts must include the `latin-ext` subset for Romanian diacritics (ă â î ș ț).
- `Body` component: `text-lg md:text-xl leading-[1.65] max-w-[62ch]`, solid colour.
- Italic is for one short line at most. Remove `font-light italic` hero subtitles; make them regular weight.

### 6.4 Photos

- Remove the `.trax-image` filter from public pages, or reduce it to `contrast(1.03)`. Remove `opacity-*` from images.
- Hero: full-strength photo, with a bottom-to-top ink gradient only behind the text (bottom 55%). The title must still measure 4.5:1; if a photo is too bright there, darken the gradient, not the whole photo.
- Every hero image gets `priority` and a real `alt` that says what is in the picture.
- Prefer photos with riders and bikes in them over empty landscape.

### 6.5 Buttons and links

`components/ui/Button.tsx`:

- **Primary**: burgundy fill, bone text, Plex Sans 600, 18px, `min-h-[56px] px-7`, full width on phones. Hover and focus: slightly lighter burgundy plus a visible 3px ochre focus ring. Never `focus:outline-none` without a replacement.
- **Secondary**: 2px bone (on dark) or ink (on paper) outline, same size.
- **Text link**: underlined, ochre on dark, burgundy on paper, same size as body. Arrow glyph allowed after the text.
- WhatsApp buttons show the WhatsApp glyph (inline SVG) and say so in the label.

Keep every existing `trackEvent` call and event name exactly as it is.

## 7. Components to build or change

### 7.1 Header (`PublicChrome.tsx`, `Navigation.tsx`, `Logo.tsx`)

- One solid bar, `sticky top-0`, ink background, 64px tall on phones and 72px on desktop, thin bone/15 bottom border. Remove `fixed top-8`, remove `mix-blend-difference`.
- Left: the TRAX logo. Use the v3 logo artwork if a web-ready file is added to `public/`; otherwise keep the wordmark. Do not invent a new mark.
- Desktop: links in Plex Sans 500, 16px, sentence case, bone, active item underlined in ochre. Order: Experiences, Calendar, Field notes, About. Drop "Home" (the logo does that). Move "Manifesto" into About or the footer.
- Right, always visible on every width: one primary button, small variant (44px tall), opening WhatsApp. It replaces the "Join" item that scrolls to the footer.
- Phone: a 48×48 burger with the word "Menu" beside or under it. It opens a full-screen ink panel with links at 22px, each row 56px tall, and the WhatsApp button at the bottom. Close on route change and on Escape; trap focus; lock body scroll.
- Because the bar is now in the flow, remove the top padding hacks pages use to clear the old floating nav (`pt-32` on `ExperiencesClient`, `Spacer` at the top of contact, and so on). Check each page.
- Update the `html[data-cal-light]` rules in `globals.css` so the calendar's light theme still gets a readable header. Simplest: the header stays ink in both calendar themes, and those overrides are deleted. Verify `/calendar` in light and dark.

### 7.2 `FactGrid` (new, `components/ui/FactGrid.tsx`)

The ACT fact block in TRAX clothes. Props: `items: { label, value, note? }[]`.

- Two columns on phones, four on desktop. Each cell: label (Label style), value in Plex Sans 600 at 24–28px, optional note at 16px in stone/ash.
- Sits in a paper band directly under the hero on every experience page.
- Standard set and order, used on every experience: **When, Where (start point), Length (days and km), Level, Bike, Sleeping, Group size.** Use only facts that are already on the page or in the briefing data. Where a fact is unknown, leave the cell out and list it in the hand-back note (section 11). Never invent a level or a number.
- **No price, anywhere.** Alex's decision: TRAX is earned, not bought, and what a rider pays only covers the necessary expenses. Do not add a Price cell, a "from X lei" line, a cost section or any wording that makes an experience look like a product on sale. Cost is discussed in person on WhatsApp. The one existing figure, the TCS Racing Park circuit fee on `/the-ground` (a venue's own fee, not a TRAX price), stays exactly as it is worded today and is not promoted into the top fact grid.

### 7.3 `LevelBadge` (new)

A plain three-step difficulty marker: Easy, Medium, Hard, shown as three bars with one to three filled, plus the word. Colour is never the only signal. Used in `FactGrid` and on experience cards. Map from existing page copy only where it is stated (The Long Way In says "Advanced"; Out There says "Medium technical, loaded"; Carpathian Ridge says "Technical, sustained"). Where not stated, leave it off and flag it.

### 7.4 `ExperienceCard` (new, replaces the hand-written cards)

Today `ExperiencesClient.tsx` repeats 30 lines of JSX five times and `ExperiencesPreviewClient.tsx` has a second, different data array. That is how the dates drifted.

- Create `lib/experiences.ts`: one array, one object per experience, with `slug, name, photo, photoAlt, dateLabel, status ('open' | 'postponed' | 'past'), oneLine, facts[], level?`. Both the home preview and `/experiences` read from it. Fix the stale Ground date and Dobrogea distance by taking the values from the experience pages.
- Card layout: photo on top at full strength (4:3), name at 24px+, date at 18px in bone/ink (not grey, not 12px), one plain sentence, level badge, then a full-width "See details" row. The whole card is one link, at least 48px of tap height on the action row.
- Postponed: a solid ochre "Postponed" tag at 15px next to the date. Keep the struck-through old date on the `/experiences` version.
- Experiences whose date has passed show "Past edition" and sort after the upcoming ones. Do not hide them.
- No hover-only colour changes that carry meaning.

### 7.5 `DayBlock` (new)

For multi-day experiences: "Day 1", from → to, km, level, one short paragraph. A numbered vertical list on phones. Fill only from facts already on the page, in `briefing-data.ts`, or derivable from the GPX files in `public/assets/gpx`. If the data is not there, skip the block for that experience and flag it.

### 7.6 `HowToJoin` (new) and the CTA

Replace the "There is no public booking button" box with a numbered three-step block on a bone band:

1. Write to us on WhatsApp.
2. We reply in a day or two and ask what you ride.
3. You get the details and confirm your place.

Then the primary WhatsApp button, and under it the phone number as text (`+40 721 766 484`, as a `tel:` link) for people who prefer to call. Steps 2 and 3 paraphrase what `/contact` already says; do not promise anything beyond it.

Add a sticky bottom bar on experience pages on phones only: experience name, date, and the WhatsApp button. It appears after the hero scrolls away and hides when the `HowToJoin` block is on screen. Leave room for it so it never covers the footer links.

Keep each page's existing prefilled WhatsApp message and tracking `source`.

### 7.7 Footer

- Ink band, no background photo.
- One sentence, the primary WhatsApp button, the phone number.
- Social links as a row of 48×48 icon buttons with visible text labels under them (YouTube, Instagram, Facebook, Spotify), not 12px mono words separated by slashes.
- Second row of plain links: About, Manifesto, Contact, Privacy, Calendar.
- `© 2025–{current year}` computed, 15px, solid ash.
- Keep `id="footer"`.

## 8. Page templates

### 8.1 Experience page (all five use the same order)

1. **Hero** (dark, 60vh on phones): photo, name, one plain sentence that says what the ride is, date in large type. The poetic tagline moves below as a secondary line.
2. **FactGrid** (paper).
3. **What it is** (paper): two or three short paragraphs. Reuse existing copy, shortest and most concrete sentences first.
4. **Day by day** (paper) where data exists. Map component where one already exists (`OutThereRouteMap`, `CarpathianRidgeMap`).
5. **Who it is for / what it is not** (dark band): the existing filter lists, at 18–20px, bullets at least 6px.
6. **What to bring** (paper) where it exists.
7. **Photos** (dark): two or three full-strength images.
8. **HowToJoin** (bone).

The philosophy sections stay, but after the facts. Do not delete copy; reorder it. If a section has no content for an experience, leave it out.

### 8.2 Home

1. **Hero** (dark): keep the headline. Under it, one plain line that says what TRAX is in rider terms (adventure and off-road motorcycle rides in Romania, small groups). Then two buttons: "See the rides" (primary, to `/experiences`) and "Write on WhatsApp" (secondary). Remove the black multiply layer; keep a gradient behind text only.
2. **Next ride** (paper): the nearest upcoming experience as one large card with its FactGrid. Computed from `lib/experiences.ts` by date. If none is upcoming, show the calendar link instead.
3. **All rides** (paper): the `ExperienceCard` grid, upcoming first.
4. **Three tiles** (bone), BDR-style, named by task: "Find a ride" → `/experiences`, "See the calendar" → `/calendar`, "Read field notes" → `/field-notes`.
5. **Why TRAX** (dark): the existing Manifesto, What We Create, Who It Is For and Ethos material, condensed to one band with a "Read the manifesto" link. The long versions already live on `/manifesto` and `/about`; check nothing is lost before trimming.
6. **The Collective and founder** (paper): existing copy, portrait at 96px.
7. Footer.

### 8.3 Other pages

- `/experiences`: page title, one sentence, the card grid. The level order of the five can be shown as a simple numbered row, in plain words.
- `/about`, `/manifesto`, `/contact`, `/privacy`, `/field-notes/[slug]`: paper background for the reading column, ink header and footer, the new type scale. Field notes are long reads: paper, 20px body on desktop, `max-w-[62ch]`.
- `not-found.tsx`: plain message and two buttons (rides, home).

## 9. Language (approved: Romanian by default, English at `/en`)

The audience is Romanian; the site is English. This is the single biggest readability problem, bigger than any font size.

Alex approved this on 1 December 2026. It is a separate phase after the visual work:

- Move page copy into per-locale content files; set `<html lang>` per locale; add `hreflang` alternates; keep every existing URL working.
- Experience names stay in English (Dobrogea Calling, Out There, The Ground). They are names.
- Romanian copy is written idiomatically, never translated line by line, and is reviewed by Alex before it ships. Short sentences. Everyday words. No tour-operator clichés.
- The implementing model drafts; nothing in Romanian goes live unreviewed.

Phases 1–5 are built in English first, with button and fact labels already shortened and simplified, so the Romanian phase only swaps copy.

## 10. Phases

Each phase is one pull request against `master` in `alexdinca/trax-adventure`, reviewable on a Vercel preview. Do not push to `master` directly.

**Phase 1: foundations.** Tokens in `tailwind.config.ts`, `next/font`, new `Typography`, `Button`, `Band`, header, footer. Remove page fade-in and image dimming. No page restructuring yet. After this phase every page should already be more readable with the same content order.

**Phase 2: data and cards.** `lib/experiences.ts`, `ExperienceCard`, `LevelBadge`, `/experiences`, home preview. Stale dates fixed.

**Phase 3: experience template.** `FactGrid`, `DayBlock`, `HowToJoin`, sticky phone bar. Apply to `/the-ground` first (it has the most complete facts, including price), get it reviewed, then the other four.

**Phase 4: home page** as in 8.2.

**Phase 5: remaining pages** and a sweep: `grep` for `text-xs`, `text-[10px]`, `text-[11px]`, `text-[12px]`, `tracking-widest`, `font-mono`, `opacity-`, `text-trax-grey/`, `text-trax-white/`, `mix-blend`, `animate-fade-in`, `trax-image` across the in-scope files. Each remaining hit is either fixed or justified in the PR description.

**Phase 6: Romanian** as in section 9.

## 11. Checks before each PR is handed back

- `npm run build`, `npm run lint`, `npm test` pass.
- Viewed on the preview at 375px, 768px and 1280px: home, `/experiences`, all five experience pages, `/contact`, one field note, `/calendar` in both themes, and `/app` and one `/briefing/*` page to confirm they did not change.
- On a 375px screen, the first screen of every experience page shows name, date and a way to join.
- No readable text under 16px. No text under 4.5:1. Measure with a script in the browser, do not eyeball.
- Every link and button is at least 48px tall on phones.
- Keyboard: tab through header, menu, cards, CTA; focus is always visible.
- 200% zoom: no horizontal scroll.
- `prefers-reduced-motion`: nothing animates.
- Lighthouse accessibility 95+ on home and one experience page; performance not worse than `master`.
- Analytics events fire with the same names and `source` values as before.

Hand back with each PR: before and after screenshots at 375px and 1280px, and a list of facts that are missing per experience (level, bike type, group size, per-day distances) so Alex can supply them. Do not ask for prices.

## 12. Guardrails

- Never show a price or make an experience look purchasable: no price cells, no "book now", no "buy", no cart or checkout language. The action is always "write to us".
- Do not invent facts, numbers, dates, testimonials or photo credits. No photographer credit anywhere.
- Do not add new images from outside the repo. Use what is in `public/assets`. If a page needs a better photo, say which and why.
- Public copy never mentions internal planning documents or tier systems beyond what is already on the live site.
- Weather is always framed as conditions and forecast, never as bad weather coming.
- No stock icons pack, no emoji as icons, no gradients as decoration, no rounded "app" cards, no glass effects. Square corners stay. This is the part of the current look worth keeping.
- No new dependencies unless unavoidable; say why in the PR.
- If something in this plan conflicts with what the code or the live content shows, stop on that item, note it, and carry on with the rest.

## 13. Decisions (Alex, 1 December 2026)

1. **Language**: Romanian by default, English at `/en`. Approved.
2. **Paper bands**: light reading sections on experience pages and home. Approved.
3. **Level** on every experience page: yes. **Price: never listed.** TRAX is earned, not bought; see 7.2.
4. **Header logo**: keep the text wordmark. Ignore the v3 logo option in 7.1.

## Sources

- Live review of ridetrax.eu, adventurecountrytracks.com (home and `/romania/`), transeurotrail.org (home and `/romania/`), ridebdr.com, 1 December 2026.
- Nielsen Norman Group, "Usability for Older Adults: Challenges and Changes": https://www.nngroup.com/articles/usability-seniors-improvements/
- Nielsen Norman Group, "Dark Mode vs. Light Mode": https://www.nngroup.com/articles/dark-mode/
- Stanford accessibility guidance on all caps: https://uit.stanford.edu/accessibility/learn-about/typography/all-caps
- web.dev, accessible typography: https://web.dev/learn/accessibility/typography
- Hou et al. 2022, font size for older adults on mobile: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9376262/
- WCAG 2.2 for contrast (1.4.3), resize (1.4.4) and target size (2.5.5, 2.5.8).

'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useAptabase } from '@aptabase/react';
import { Container } from '@/components/ui/Container';
import {
  ALL_REGIONS, CATEGORY_LABELS, STATUS_LABELS, TRAX_LABELS, absoluteHref, displayDate, filterEvents,
  groupByMonth, hasFirmDate, lastDay,
  type CalendarEvent, type Category, type EventFilter, type Region,
} from '@/lib/calendar';
import { buildICS } from '@/lib/calendar/ics';
import { filterFromParams, paramsFromFilter } from '@/lib/calendar/query';
import { whatsappLink } from '@/lib/whatsapp';

/** Category dots: mid tones that read on both the paper and the ink background. */
const CATEGORY_COLOR: Record<Category, string> = {
  adventure: '#D0A564',
  challenge: '#C2453D',
  roadbook: '#5B8DB8',
  camp: '#6FA36B',
  training: '#9C7BC2',
  race: '#8E9196',
  expo: '#4FA3A0',
  other: '#A39E93',
};

type Theme = 'auto' | 'light' | 'dark';
const THEME_KEY = 'trax-cal-theme';
const FEED_HOST = 'ridetrax.eu/calendar.ics';

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function daysBetween(fromISO: string, toISO: string): number {
  return Math.round((Date.parse(toISO + 'T00:00:00Z') - Date.parse(fromISO + 'T00:00:00Z')) / 86400000);
}

function verifiedLabel(iso?: string): string | null {
  if (!iso) return null;
  const d = new Date(iso + 'T00:00:00Z');
  return `Verified ${d.getUTCDate()} ${d.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })} ${d.getUTCFullYear()}`;
}

// --- Save one event ---------------------------------------------------------

function saveICS(event: CalendarEvent) {
  const blob = new Blob([buildICS([event], event.name)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  // iOS Safari hands a link without `download` straight to Calendar.
  if (!/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    a.download = `${event.name.replace(/[^\w\s]/g, '').trim().replace(/\s+/g, '_')}.ics`;
  }
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function googleEventUrl(e: CalendarEvent): string {
  const next = new Date((e.endDate ?? e.startDate) + 'T00:00:00Z');
  next.setUTCDate(next.getUTCDate() + 1);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.name,
    dates: `${e.startDate.replace(/-/g, '')}/${next.toISOString().slice(0, 10).replace(/-/g, '')}`,
  });
  if (e.location) params.set('location', e.location);
  const details = [e.note, absoluteHref(e)].filter(Boolean).join('\n');
  if (details) params.set('details', details);
  return `https://calendar.google.com/calendar/render?${params}`;
}

function useOutsideClose(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (ev: MouseEvent) => { if (ref.current && !ref.current.contains(ev.target as Node)) close(); };
    const onKey = (ev: KeyboardEvent) => { if (ev.key === 'Escape') close(); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open, close]);
  return ref;
}

const menuItem = 'block w-full text-left px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-cal-text/75 hover:text-cal-text hover:bg-cal-text/5 transition-colors';
const menuBox = 'absolute right-0 top-full mt-1 z-50 bg-cal-bg border border-cal-line/25 min-w-[200px] py-1 shadow-lg';

function SaveEvent({ event }: { event: CalendarEvent }) {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClose(open, () => setOpen(false));
  const { trackEvent } = useAptabase();
  return (
    <div ref={ref} className="relative flex-shrink-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-cal-muted hover:text-cal-text transition-colors px-2 py-1"
        title="Add to calendar"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <rect x="1" y="2" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="1.2" />
          <path d="M1 5h12" stroke="currentColor" strokeWidth="1.2" />
          <path d="M4 1v2M10 1v2M7 8v3M5.5 9.5h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        <span className="hidden sm:inline">Save</span>
      </button>
      {open && (
        <div className={menuBox}>
          <a href={googleEventUrl(event)} target="_blank" rel="noopener noreferrer" className={menuItem}
            onClick={() => { trackEvent('calendar_save_google', { name: event.name, category: event.category }); setOpen(false); }}>
            Google Calendar
          </a>
          <button className={menuItem}
            onClick={() => { trackEvent('calendar_save_ics', { name: event.name, category: event.category }); saveICS(event); setOpen(false); }}>
            Apple / Outlook (.ics)
          </button>
        </div>
      )}
    </div>
  );
}

// --- Subscribe to the whole (filtered) calendar -------------------------------

function Subscribe({ query }: { query: string }) {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClose(open, () => setOpen(false));
  const { trackEvent } = useAptabase();
  const feed = `${FEED_HOST}${query ? `?${query}` : ''}`;
  const webcal = `webcal://${feed}`;
  const google = `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(webcal)}`;
  const [copied, setCopied] = useState(false);
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="font-mono text-xs uppercase tracking-widest bg-cal-accent text-[#F4F3EF] px-4 py-2.5 hover:opacity-90 transition-opacity"
      >
        Subscribe{query ? ' to this view' : ''}
      </button>
      {open && (
        <div className={`${menuBox} left-0 right-auto min-w-[260px]`}>
          <a href={webcal} className={menuItem} onClick={() => { trackEvent('calendar_subscribe', { via: 'webcal', query }); setOpen(false); }}>
            Apple / Outlook
          </a>
          <a href={google} target="_blank" rel="noopener noreferrer" className={menuItem}
            onClick={() => { trackEvent('calendar_subscribe', { via: 'google', query }); setOpen(false); }}>
            Google Calendar
          </a>
          <button className={menuItem} onClick={async () => {
            try { await navigator.clipboard.writeText(`https://${feed}`); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* no clipboard */ }
            trackEvent('calendar_subscribe', { via: 'copy', query });
          }}>
            {copied ? 'Link copied' : 'Copy feed link'}
          </button>
          <p className="px-4 pt-2 pb-2 font-body text-xs text-cal-muted leading-relaxed border-t border-cal-line/15 mt-1">
            Every event lands in your calendar, and date changes follow on their own.
          </p>
        </div>
      )}
    </div>
  );
}

// --- Theme ------------------------------------------------------------------

function ThemeToggle({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const opts: Theme[] = ['auto', 'light', 'dark'];
  return (
    <div role="radiogroup" aria-label="Colour theme" className="inline-flex border border-cal-line/25">
      {opts.map((t) => (
        <button key={t} role="radio" aria-checked={theme === t} onClick={() => setTheme(t)}
          className={`font-mono text-[11px] uppercase tracking-widest px-3 py-2 transition-colors ${
            theme === t ? 'bg-cal-text text-cal-bg' : 'text-cal-muted hover:text-cal-text'}`}>
          {t}
        </button>
      ))}
    </div>
  );
}

// --- Rows -------------------------------------------------------------------

function Badge({ children, tone }: { children: React.ReactNode; tone: 'accent' | 'text' | 'muted' | 'ochre' }) {
  const cls = {
    accent: 'text-cal-accent border-cal-accent/60',
    text: 'text-cal-text border-cal-text/50',
    muted: 'text-cal-muted border-cal-muted/50',
    ochre: 'text-cal-ochre border-cal-ochre/60',
  }[tone];
  return <span className={`inline-block font-mono text-[11px] uppercase tracking-widest border px-2 py-0.5 whitespace-nowrap ${cls}`}>{children}</span>;
}

function EventRow({ event, past }: { event: CalendarEvent; past: boolean }) {
  const { trackEvent } = useAptabase();
  const isTrax = event.trax === 'experience';
  const struck = event.status === 'postponed' || event.status === 'cancelled';
  const tbc = event.datePrecision === 'month';
  const href = event.href;
  const onClick = () => trackEvent('calendar_event_click', { name: event.name, category: event.category, date: event.startDate });

  const title = (
    <span className={`font-sans text-lg md:text-xl font-medium leading-snug transition-colors ${
      isTrax ? 'group-hover:text-cal-accent' : 'group-hover:text-cal-ochre'}`}>
      {event.name}
      {href && <span className="ml-2 text-cal-accent font-mono text-xs opacity-60 group-hover:opacity-100 transition-opacity">→</span>}
    </span>
  );

  return (
    <li className={`group relative flex gap-3 sm:gap-6 py-5 border-b border-cal-line/15 border-l-2 pl-4 sm:pl-6 transition-colors ${
      isTrax ? 'border-l-cal-accent bg-cal-accent/[0.04]' : event.trax === 'joining' ? 'border-l-cal-text/50' : 'border-l-transparent'
    } ${past ? 'opacity-55' : ''}`}>
      <div className="flex-shrink-0 w-24 sm:w-36 pt-1">
        <span className={`font-mono text-sm uppercase tracking-widest ${struck ? 'line-through text-cal-muted' : tbc ? 'text-cal-muted' : 'text-cal-text/85'}`}>
          {tbc ? 'Date TBC' : displayDate(event)}
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-cal-muted">
            <span className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLOR[event.category] }} aria-hidden="true" />
            {CATEGORY_LABELS[event.category]}
          </span>
          {event.trax && <Badge tone={isTrax ? 'accent' : 'text'}>{TRAX_LABELS[event.trax]}</Badge>}
          {event.status !== 'confirmed' && !(tbc && event.status === 'tentative') && (
            <Badge tone={event.status === 'tentative' ? 'muted' : event.status === 'sold-out' ? 'ochre' : 'accent'}>
              {STATUS_LABELS[event.status]}
            </Badge>
          )}
        </div>
        {href ? (
          href.startsWith('http')
            ? <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className="block">{title}</a>
            : <Link href={href} onClick={onClick} className="block">{title}</Link>
        ) : <span className="block">{title}</span>}
        {(event.location || event.region) && (
          <p className="font-mono text-xs uppercase tracking-widest text-cal-muted mt-1">
            {[event.location, event.region && event.location?.includes(event.region) ? null : event.region].filter(Boolean).join(' · ')}
          </p>
        )}
        {(event.note || event.organizer) && (
          <p className="font-body text-sm text-cal-muted mt-1">
            {[event.note, event.organizer && !event.note?.includes(event.organizer) ? `By ${event.organizer}` : null].filter(Boolean).join('. ')}
          </p>
        )}
        {verifiedLabel(event.lastVerified) && !tbc && (
          <p className="font-mono text-[10px] uppercase tracking-widest text-cal-muted/70 mt-2">{verifiedLabel(event.lastVerified)}</p>
        )}
      </div>

      {/* No export for a date that is not real: a "TBC" month, a postponed or cancelled event. */}
      {hasFirmDate(event) && !past && <SaveEvent event={event} />}
    </li>
  );
}

// --- Next up ----------------------------------------------------------------

function NextUp({ events, today }: { events: CalendarEvent[]; today: string }) {
  const next = events.filter((e) => hasFirmDate(e) && lastDay(e) >= today).slice(0, 3);
  if (!next.length) return null;
  const when = (e: CalendarEvent) => {
    const d = daysBetween(today, e.startDate);
    if (d <= 0) return 'On now';
    if (d === 1) return 'Tomorrow';
    if (d < 60) return `In ${d} days`;
    return `In ${Math.round(d / 7)} weeks`;
  };
  return (
    <section aria-label="Next up" className="mb-14">
      <p className="font-mono text-xs uppercase tracking-widest text-cal-muted mb-4">Next up</p>
      <ol className="grid gap-3 sm:grid-cols-3">
        {next.map((e) => (
          <li key={e.id} className={`p-5 bg-cal-surface border-t-2 ${e.trax === 'experience' ? 'border-cal-accent' : 'border-cal-ochre'}`}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-cal-ochre mb-2">{when(e)}</p>
            <p className="font-sans text-lg font-medium leading-snug">{e.name}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-cal-muted mt-2">
              {displayDate(e)}{e.location ? ` · ${e.location}` : ''}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

// --- Filters ----------------------------------------------------------------

function Chip({ on, onClick, children, color }: { on: boolean; onClick: () => void; children: React.ReactNode; color?: string }) {
  return (
    <button onClick={onClick} aria-pressed={on}
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest px-3 py-2 border transition-colors ${
        on ? 'bg-cal-text text-cal-bg border-cal-text' : 'border-cal-line/25 text-cal-muted hover:text-cal-text hover:border-cal-line/50'}`}>
      {color && <span className="w-2 h-2 rounded-full" style={{ background: color }} aria-hidden="true" />}
      {children}
    </button>
  );
}

// --- Page -------------------------------------------------------------------

export interface CalendarClientProps {
  year: number;
  isCurrent: boolean;
  events: CalendarEvent[];
  seasons: number[];
  currentSeason: number;
}

export function CalendarClient({ year, isCurrent, events, seasons, currentSeason }: CalendarClientProps) {
  const { trackEvent } = useAptabase();
  const [theme, setThemeState] = useState<Theme>('auto');
  const [filter, setFilter] = useState<EventFilter>({});
  const [showPast, setShowPast] = useState(false);
  const [today, setToday] = useState<string | null>(null);

  // Client-only state, read after mount so the server render stays deterministic.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark' || saved === 'auto') setThemeState(saved);
    } catch { /* storage blocked */ }
    setFilter(filterFromParams(new URLSearchParams(window.location.search)));
    setToday(todayISO());
  }, []);

  // The site nav is white-on-dark; tell globals.css when the calendar is light.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const apply = () => document.documentElement.toggleAttribute(
      'data-cal-light', theme === 'light' || (theme === 'auto' && mq.matches));
    apply();
    mq.addEventListener('change', apply);
    return () => { mq.removeEventListener('change', apply); document.documentElement.removeAttribute('data-cal-light'); };
  }, [theme]);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    try { localStorage.setItem(THEME_KEY, t); } catch { /* storage blocked */ }
    trackEvent('calendar_theme', { theme: t });
  };

  const updateFilter = (next: EventFilter) => {
    setFilter(next);
    const q = paramsFromFilter(next).toString();
    window.history.replaceState(null, '', `${window.location.pathname}${q ? `?${q}` : ''}`);
    trackEvent('calendar_filter', { query: q || 'none' });
  };

  const categories = useMemo(() => Array.from(new Set(events.map((e) => e.category))), [events]);
  const regions = useMemo(() => ALL_REGIONS.filter((r) => events.some((e) => e.region === r)), [events]);

  const filtered = filterEvents(events, filter);
  const hidePast = isCurrent && !showPast && today !== null;
  const visible = hidePast ? filtered.filter((e) => lastDay(e) >= today!) : filtered;
  const pastCount = filtered.length - visible.length;
  const groups = groupByMonth(visible);
  const query = paramsFromFilter({ ...filter, from: undefined }).toString();
  const active = !!(filter.category?.length || filter.region || filter.trax);

  const toggleCategory = (c: Category) => {
    const cur = filter.category ?? [];
    const next = cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c];
    updateFilter({ ...filter, category: next.length ? next : undefined });
  };

  const suggest = whatsappLink('Hi, I would like to add an event to the TRAX calendar:\n\nName:\nDates:\nPlace:\nLink:\n');

  return (
    <div className="cal min-h-screen pt-32 pb-24 transition-colors" data-cal-theme={theme}>
      <Container>
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="font-mono text-xs md:text-sm uppercase tracking-widest text-cal-muted mb-6">
              {year} season{!isCurrent && ' · archive'}
            </p>
            <h1 className="font-sans font-medium text-3xl md:text-4xl lg:text-5xl tracking-trax-wide leading-tight mb-6">
              {isCurrent ? 'Adventure and off-road events in Romania' : `The ${year} season`}
            </h1>
            <p className="font-body text-cal-text/75 text-lg leading-relaxed">
              {isCurrent
                ? 'Rallies, roadbook events, challenges, camps, training days and the big races, in one place and kept current. Subscribe once and every date lands in your phone calendar.'
                : `Every event on the ${year} calendar, kept as it was.`}
            </p>
          </div>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>

        {isCurrent && (
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Subscribe query={query} />
            <a href={suggest} target="_blank" rel="noopener noreferrer"
              onClick={() => trackEvent('calendar_suggest_click')}
              className="font-mono text-xs uppercase tracking-widest text-cal-muted hover:text-cal-text underline underline-offset-4 decoration-cal-line/40">
              Suggest an event
            </a>
          </div>
        )}

        {isCurrent && today && <NextUp events={events} today={today} />}

        {/* Filters */}
        <section aria-label="Filters" className="mb-6 space-y-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Chip key={c} on={!!filter.category?.includes(c)} onClick={() => toggleCategory(c)} color={CATEGORY_COLOR[c]}>
                {CATEGORY_LABELS[c]}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip on={!!filter.trax} onClick={() => updateFilter({ ...filter, trax: filter.trax ? undefined : true })}>
              TRAX is going
            </Chip>
            {regions.length > 1 && (
              <label className="inline-flex items-center">
                <span className="sr-only">Region</span>
                <select
                  value={filter.region ?? ''}
                  onChange={(ev) => updateFilter({ ...filter, region: (ev.target.value || undefined) as Region | undefined })}
                  className="font-mono text-[11px] uppercase tracking-widest px-3 py-2 bg-cal-bg border border-cal-line/25 text-cal-text"
                >
                  <option value="">All regions</option>
                  {regions.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </label>
            )}
            {active && (
              <button onClick={() => updateFilter({})}
                className="font-mono text-[11px] uppercase tracking-widest px-3 py-2 text-cal-muted hover:text-cal-text">
                Clear
              </button>
            )}
          </div>
        </section>

        <p className="font-body text-sm text-cal-muted mb-10 max-w-3xl">
          <span className="text-cal-accent">TRAX Experience</span>: designed and led by TRAX.{' '}
          <span className="text-cal-text">TRAX Will Join</span>: organised by others, the collective rides it together.
          Everything else is listed so you know it is on.
        </p>

        {/* List */}
        {groups.length === 0 ? (
          <p className="font-body text-cal-muted py-16">Nothing matches these filters.</p>
        ) : (
          <div className="space-y-14">
            {groups.map((g) => (
              <section key={g.month} aria-label={g.month}>
                <div className="flex items-center gap-6 mb-1">
                  <h2 className="font-sans text-2xl md:text-3xl font-medium text-cal-text/45 select-none flex-shrink-0">{g.month}</h2>
                  <div className="flex-1 h-px bg-cal-line/20" />
                </div>
                <ul>
                  {g.events.map((e) => (
                    <EventRow key={e.id} event={e} past={isCurrent && !!today && lastDay(e) < today} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {hidePast && pastCount > 0 && (
          <button onClick={() => setShowPast(true)}
            className="mt-10 font-mono text-xs uppercase tracking-widest text-cal-muted hover:text-cal-text underline underline-offset-4">
            Show {pastCount} past event{pastCount === 1 ? '' : 's'}
          </button>
        )}

        {/* Footer */}
        <div className="border-t border-cal-line/20 pt-10 mt-20 space-y-4">
          <p className="font-body text-sm text-cal-muted max-w-2xl leading-relaxed">
            Events not marked TRAX are run by their organisers; check details and registration with them.
            Dates marked TBC are expected from last year&apos;s edition and are confirmed here once announced.
            Know an event that is missing, or a date that changed?{' '}
            <a href={suggest} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-cal-text">Tell us</a>.
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-cal-muted">
            Seasons:{' '}
            {seasons.map((y, i) => (
              <React.Fragment key={y}>
                {i > 0 && ' · '}
                {y === year ? <span className="text-cal-text">{y}</span>
                  : <Link href={y === currentSeason ? '/calendar' : `/calendar/${y}`} className="hover:text-cal-text underline underline-offset-4">{y}</Link>}
              </React.Fragment>
            ))}
            {' · '}
            <a href="/api/calendar" className="hover:text-cal-text underline underline-offset-4">JSON</a>
          </p>
        </div>
      </Container>
    </div>
  );
}

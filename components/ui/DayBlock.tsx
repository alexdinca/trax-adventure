import React from 'react';
import { Label } from './Typography';
import { LevelBadge, type Difficulty } from './LevelBadge';
import type { Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';

/**
 * Day by day for multi-day experiences (docs/design-refresh-plan.md §7.5): a
 * numbered vertical list. Fill only from facts on the page or the GPX files in
 * public/assets/gpx; when they are missing, leave the field (or the block) out.
 */

export interface Day {
  /** The day's name as the page gives it, e.g. "The Ride In". */
  title: string;
  /** "Bucharest → Cabana Cheia", only where the page states both ends. */
  route?: string;
  /** Approximate distance from the day's GPX track. */
  km?: number;
  level?: Difficulty;
  body: React.ReactNode;
}

export function DayBlock({ days, lang = 'en' }: { days: Day[]; lang?: Lang }) {
  return (
    <ol>
      {days.map((d, i) => (
        <li key={d.title} className="grid grid-cols-[auto_1fr] gap-x-5 md:gap-x-8 border-t border-trax-ink/20 py-8 first:border-t-0 first:pt-0 last:pb-0">
          <span
            aria-hidden="true"
            className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 font-sans font-bold text-[22px] text-trax-bone bg-trax-ink"
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <Label>{ui[lang].day} {i + 1}</Label>
            <p className="font-sans font-semibold text-[22px] md:text-[26px] leading-snug mt-1">{d.title}</p>
            {(d.route || d.km || d.level) && (
              <p className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 font-sans text-lg">
                {d.route && <span>{d.route}</span>}
                {d.km && <span>~{d.km} km</span>}
                {d.level && <LevelBadge level={d.level} lang={lang} />}
              </p>
            )}
            <div className="font-body text-lg md:text-xl leading-[1.65] max-w-[62ch] mt-3">{d.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

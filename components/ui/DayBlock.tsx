import React from 'react';
import { Label } from './Typography';
import { LevelBadge, type Difficulty } from './LevelBadge';

/**
 * Day by day for multi-day experiences (docs/design-refresh-plan.md §7.5): a
 * numbered vertical list. Fill only from facts on the page, the briefing data or
 * the GPX files; when they are missing, leave the block out for that experience.
 */

export interface Day {
  from: string;
  to: string;
  km?: number;
  level?: Difficulty;
  body: React.ReactNode;
}

export function DayBlock({ days }: { days: Day[] }) {
  return (
    <ol className="space-y-0">
      {days.map((d, i) => (
        <li key={i} className="grid grid-cols-[auto_1fr] gap-x-5 md:gap-x-8 border-t border-current/20 py-8 first:border-t-0 first:pt-0">
          <span
            aria-hidden="true"
            className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 font-sans font-bold text-[22px] text-trax-bone bg-trax-ink"
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <Label>Day {i + 1}</Label>
            <p className="font-sans font-semibold text-[22px] md:text-[26px] leading-snug mt-1">
              {d.from} <span aria-label="to">→</span> {d.to}
            </p>
            {(d.km || d.level) && (
              <p className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 font-sans text-lg">
                {d.km && <span>{d.km} km</span>}
                {d.level && <LevelBadge level={d.level} />}
              </p>
            )}
            <div className="font-body text-lg md:text-xl leading-[1.65] max-w-[62ch] mt-3">{d.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

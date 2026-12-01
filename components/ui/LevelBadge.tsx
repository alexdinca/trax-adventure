import React from 'react';
import type { Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';

/**
 * Plain three-step difficulty marker (docs/design-refresh-plan.md §7.3): three
 * bars, one to three filled, always with the word, so colour is never the only
 * signal. Bars use currentColor, so it works on ink and on paper.
 */

export type Difficulty = 'easy' | 'medium' | 'hard';

const FILLED: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };

export function LevelBadge({ level, lang = 'en', className = '' }: { level: Difficulty; lang?: Lang; className?: string }) {
  const t = ui[lang].level;
  const filled = FILLED[level];
  const word = t[level];
  return (
    <span className={`inline-flex items-center gap-2.5 font-sans text-[15px] font-semibold ${className}`}>
      <span aria-hidden="true" className="flex items-end gap-[3px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`block w-[6px] border border-current ${i < filled ? 'bg-current' : 'bg-transparent'}`}
            style={{ height: `${8 + i * 4}px` }}
          />
        ))}
      </span>
      <span>
        <span className="sr-only">{t.srPrefix}</span>
        {word}
      </span>
    </span>
  );
}

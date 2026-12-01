import React from 'react';

/**
 * Plain three-step difficulty marker (docs/design-refresh-plan.md §7.3): three
 * bars, one to three filled, always with the word, so colour is never the only
 * signal. Bars use currentColor, so it works on ink and on paper.
 */

export type Difficulty = 'easy' | 'medium' | 'hard';

const STEPS: Record<Difficulty, { filled: number; word: string }> = {
  easy: { filled: 1, word: 'Easy' },
  medium: { filled: 2, word: 'Medium' },
  hard: { filled: 3, word: 'Hard' },
};

export function LevelBadge({ level, className = '' }: { level: Difficulty; className?: string }) {
  const { filled, word } = STEPS[level];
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
        <span className="sr-only">Difficulty: </span>
        {word}
      </span>
    </span>
  );
}

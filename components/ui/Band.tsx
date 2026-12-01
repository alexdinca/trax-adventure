import React from 'react';

/**
 * A full-width section with its own background (docs/design-refresh-plan.md §6.2).
 *   ink   – dark: heroes, statements, footer. The tyre-mark watermark shows through.
 *   paper – light reading ground: facts, long copy, FAQ.
 *   bone  – warm light: how to join, task tiles.
 * Sets text colour and the label colour for everything inside, and the vertical
 * rhythm that replaces the old 128–256px spacers (no gap over 96px on phones).
 */

type Tone = 'ink' | 'paper' | 'bone';

const TONES: Record<Tone, { cls: string; label: string }> = {
  ink: { cls: 'bg-trax-ink/0 text-trax-white', label: '#D0A564' },
  paper: { cls: 'bg-trax-paper text-trax-ink', label: '#8A6424' },
  // #8A6424 is 4.0:1 on bone, under the 4.5 floor; this deeper ochre is 5.6:1.
  bone: { cls: 'bg-trax-bone text-trax-ink', label: '#6F4F1A' },
};

interface BandProps {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Leave out the default vertical padding (e.g. for a hero). */
  flush?: boolean;
}

export function Band({ tone = 'ink', children, className = '', id, flush = false }: BandProps) {
  const t = TONES[tone];
  return (
    <section
      id={id}
      data-tone={tone}
      className={`relative w-full ${t.cls} ${flush ? '' : 'py-16 md:py-24'} ${className}`}
      style={{ ['--label-color' as string]: t.label }}
    >
      {children}
    </section>
  );
}

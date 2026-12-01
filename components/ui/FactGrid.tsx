import React from 'react';
import { Label } from './Typography';

/**
 * The fact block under every experience hero (docs/design-refresh-plan.md §7.2).
 * Two columns on phones, four on desktop. Order by convention: When, Where,
 * Length, Level, Bike, Sleeping, Group size. Only facts stated on the page;
 * unknown cells are left out, never guessed. Never a price.
 */

export interface Fact {
  label: string;
  value: React.ReactNode;
  note?: React.ReactNode;
  /** Take the full row on phones, for a value too long for half the width. */
  wide?: boolean;
}

export function FactGrid({ items, className = '' }: { items: Fact[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 md:gap-y-10 ${className}`}>
      {items.map((f) => (
        <div key={f.label} className={`border-t-2 pt-4 min-w-0 ${f.wide ? 'col-span-2 lg:col-span-1' : ''}`} style={{ borderColor: 'var(--label-color)' }}>
          <dt>
            <Label>{f.label}</Label>
          </dt>
          <dd className="mt-2 font-sans font-semibold text-[22px] md:text-[26px] leading-tight">{f.value}</dd>
          {f.note && <dd className="mt-2 font-body text-base leading-snug text-trax-stone">{f.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

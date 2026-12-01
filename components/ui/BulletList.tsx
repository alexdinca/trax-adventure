import React from 'react';

/** A plain list at body size with 8px square markers in the band's accent colour. */
export function BulletList({ items, className = '' }: { items: React.ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-3 font-body text-lg md:text-xl leading-snug ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span aria-hidden="true" className="w-2 h-2 mt-[0.6em] shrink-0 bg-[color:var(--label-color)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

import React from 'react';
import Link from 'next/link';

/** The text wordmark (Alex, 1 Dec 2026: keep the wordmark in the header). */
export const Logo: React.FC<{ className?: string; href?: string; label?: string }> = ({ className = '', href = '/', label = 'TRAX home' }) => (
  <Link
    href={href}
    aria-label={label}
    className={`inline-flex items-center min-h-[48px] font-sans font-bold text-2xl tracking-[0.2em] text-trax-bone select-none ${className}`}
  >
    TRAX
  </Link>
);

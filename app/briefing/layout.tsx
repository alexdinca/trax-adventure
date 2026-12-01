import type { ReactNode } from 'react';

/**
 * `trax-briefing` keeps the briefings on their original type (Inter body) while
 * the public pages move to Plex Sans. `display: contents` adds no box.
 */
export default function BriefingLayout({ children }: { children: ReactNode }) {
  return <div className="trax-briefing contents">{children}</div>;
}

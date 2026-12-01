'use client';

import dynamic from 'next/dynamic';
import { BriefingTemplate } from '@/components/briefing/BriefingTemplate';
import type { RouteMapProps } from '@/components/briefing/RouteBlock';
import type { Difficulty } from '@/components/ui/LevelBadge';
import { OUT_THERE_BRIEFING } from '@/lib/briefings/out-there';
import type { EditionStatus } from '@/lib/briefings/status';
import { ELEVATIONS, DAY_COLORS, DISTANCE_KM, ELEV_STATS } from './briefing-data';

// Leaflet needs the browser.
const OutThereRouteMap = dynamic<RouteMapProps>(() => import('@/components/OutThereRouteMap'), { ssr: false });

/** Out There on the shared briefing template (docs/briefing-redesign-plan.md, phase B1). */
export function BriefingClient({ status, level, gpxSizes }: { status: EditionStatus; level?: Difficulty; gpxSizes: Record<string, string> }) {
  return (
    <BriefingTemplate
      briefing={OUT_THERE_BRIEFING}
      status={status}
      level={level}
      RouteMap={OutThereRouteMap}
      route={{ distanceKm: DISTANCE_KM, elevStats: ELEV_STATS, elevations: ELEVATIONS, dayColors: DAY_COLORS, gpxSizes }}
    />
  );
}

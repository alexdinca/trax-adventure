'use client';
import React, { useState } from 'react';
import { Body, Label } from '@/components/ui/Typography';
import { rich } from '@/lib/i18n';
import type { BriefingDay } from '@/lib/briefings/types';
import { ElevationChart } from './ElevationChart';

/**
 * Route block (plan §6): day buttons, the map, the day's character text, the
 * elevation profile and GPX downloads. The map component is passed in, so each
 * briefing keeps its own Leaflet map and generated route data.
 */

export interface RouteMapProps {
  activeDay: number;
  fitKey: number;
}

export interface RouteNumbers {
  distanceKm: Record<number, number>;
  elevStats: Record<number, { min: number; max: number }>;
  elevations: Record<number, number[]>;
  dayColors: Record<number, string>;
  gpxSizes?: Record<string, string>;
}

interface Props extends RouteNumbers {
  days: BriefingDay[];
  allDaysNote: string;
  gpxFootnote?: string;
  RouteMap: React.ComponentType<RouteMapProps>;
}

export function RouteBlock({ days, allDaysNote, gpxFootnote, RouteMap, distanceKm, elevStats, elevations, dayColors, gpxSizes }: Props) {
  const [activeDay, setActiveDay] = useState(0);
  const [fitKey, setFitKey] = useState(0);
  const pick = (d: number) => { setActiveDay(d); setFitKey((k) => k + 1); };

  const dayNums = days.map((d) => d.day);
  const totalKm = dayNums.reduce((s, d) => s + (distanceKm[d] ?? 0), 0);
  const stats = activeDay === 0
    ? [
        { val: `${totalKm} km`, key: 'Total distance' },
        { val: `${Math.max(...dayNums.map((d) => elevStats[d].max))} m`, key: 'High point' },
        { val: `${Math.min(...dayNums.map((d) => elevStats[d].min))} m`, key: 'Low point' },
      ]
    : [
        { val: `${distanceKm[activeDay]} km`, key: 'Distance' },
        { val: `${elevStats[activeDay].max} m`, key: 'High point' },
        { val: `${elevStats[activeDay].min} m`, key: 'Low point' },
      ];
  const active = days.find((d) => d.day === activeDay);

  return (
    <div>
      <div role="group" aria-label="Show route for" className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {[...days.map((d) => ({ d: d.day, label: `Day ${d.day} · ${distanceKm[d.day]} km` })), { d: 0, label: 'All days' }].map(({ d, label }) => (
          <button
            key={d}
            type="button"
            aria-pressed={activeDay === d}
            onClick={() => pick(d)}
            className={`flex items-center justify-center gap-2 min-h-[56px] px-3 border-2 font-sans text-base font-semibold ${
              activeDay === d ? 'bg-trax-ink text-trax-bone border-trax-ink' : 'border-trax-ink/40 text-trax-ink hover:border-trax-ink'}`}
          >
            {d !== 0 && <span aria-hidden="true" className="w-3 h-3 shrink-0 border border-trax-ink/40" style={{ background: dayColors[d] }} />}
            {label}
          </button>
        ))}
      </div>

      <dl className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.key} className="border-t-2 border-trax-ink pt-3">
            <dt><Label>{s.key}</Label></dt>
            <dd className="font-sans text-[22px] md:text-[26px] font-semibold mt-1">{s.val}</dd>
          </div>
        ))}
      </dl>

      <div className="w-full h-[380px] md:h-[520px] relative border border-trax-ink/20 bg-trax-ink print:hidden">
        <RouteMap activeDay={activeDay} fitKey={fitKey} />
      </div>

      {active ? (
        <div className="mt-8 space-y-5">
          <p className="font-sans text-[22px] md:text-[26px] font-semibold">Day {active.day} · {active.title}</p>
          {active.paragraphs.map((p, i) => <Body key={i}>{rich(p)}</Body>)}
          <ElevationChart data={elevations[active.day] ?? []} color={dayColors[active.day]} dayLabel={`Day ${active.day} elevation`} />
        </div>
      ) : (
        <Body className="mt-6">{allDaysNote}</Body>
      )}

      <div className="mt-10">
        <Label className="block mb-4">Download GPX</Label>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {days.filter((d) => d.gpxFile).map((d) => (
            <li key={d.day}>
              <a
                href={`/assets/gpx/${d.gpxFile}`}
                download
                className="flex items-center gap-3 min-h-[56px] px-4 border-2 border-trax-ink font-sans text-base font-semibold hover:bg-trax-ink hover:text-trax-bone"
              >
                <svg width="18" height="18" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M6 1v7M3 5.5l3 3 3-3M1 10h10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="flex-1">Day {d.day} · {d.title}</span>
                {gpxSizes?.[d.gpxFile!] && <span className="font-body font-normal text-trax-stone">{gpxSizes[d.gpxFile!]}</span>}
              </a>
              {d.gpxNote && <p className="font-body text-base text-trax-stone mt-2">{d.gpxNote}</p>}
            </li>
          ))}
        </ul>
        {gpxFootnote && <p className="font-body text-base text-trax-stone mt-4">{gpxFootnote}</p>}
      </div>
    </div>
  );
}

import React from 'react';

/**
 * Elevation profile in riding direction. The drawing is decorative for screen
 * readers; the same information is given as text (start, highest, end).
 * Drawn on an ink panel so every day colour stays visible on light bands.
 */
export function ElevationChart({ data, color, dayLabel }: { data: number[]; color: string; dayLabel: string }) {
  if (data.length < 2) return null;
  const W = 800, H = 96, p = 4;
  const mn = Math.min(...data);
  const mx = Math.max(...data);
  const pts = data.map((e, i) => {
    const x = p + (i / (data.length - 1)) * (W - 2 * p);
    const y = H - p - ((e - mn) / (mx - mn || 1)) * (H - 2 * p);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const summary = `${dayLabel}: starts at ${data[0]} m, highest point ${mx} m, ends at ${data[data.length - 1]} m.`;
  return (
    <figure>
      <div className="bg-trax-ink p-3">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" className="block w-full h-24">
          <polygon points={[...pts, `${W - p},${H - p}`, `${p},${H - p}`].join(' ')} fill={`${color}33`} />
          <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth="2" />
        </svg>
      </div>
      <figcaption className="font-body text-base text-trax-stone mt-2">{summary}</figcaption>
    </figure>
  );
}

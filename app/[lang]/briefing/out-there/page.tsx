import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BriefingClient } from './BriefingClient';
import { OUT_THERE_BRIEFING } from '@/lib/briefings/out-there';
import { editionStatus, todayInBucharest } from '@/lib/briefings/status';
import { experiences } from '@/lib/experiences-data';

export const metadata: Metadata = {
  title: 'Out There · Briefing',
  robots: { index: false, follow: false },
};

// The access token is checked per request; never prerender (app/[lang] has static params).
export const dynamic = 'force-dynamic';

interface Props {
  searchParams: { token?: string | string[] };
}

/** "362 KB" for each GPX file the briefing offers, read from public/. */
function gpxSizes(files: string[]) {
  const out: Record<string, string> = {};
  for (const f of files) {
    try {
      const bytes = fs.statSync(path.join(process.cwd(), 'public/assets/gpx', f)).size;
      out[f] = `${Math.round(bytes / 1024)} KB`;
    } catch { /* missing file: no size shown */ }
  }
  return out;
}

export default function BriefingPage({ searchParams }: Props) {
  const token = Array.isArray(searchParams.token) ? searchParams.token[0] : searchParams.token;
  const validToken = process.env.BRIEFING_TOKEN_OUT_THERE;

  if (!validToken || token !== validToken) {
    notFound();
  }

  const b = OUT_THERE_BRIEFING;
  const status = editionStatus(b.start, b.end, todayInBucharest());
  // Level as shown on the public page, so the two never disagree.
  const level = experiences.find((e) => e.slug === b.slug)?.difficulty;
  const sizes = gpxSizes(b.route.days.flatMap((d) => (d.gpxFile ? [d.gpxFile] : [])));

  return <BriefingClient status={status} level={level} gpxSizes={sizes} />;
}

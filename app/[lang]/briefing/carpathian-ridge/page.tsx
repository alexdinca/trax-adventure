import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BriefingClient } from './BriefingClient';

export const metadata: Metadata = {
  title: 'Carpathian Ridge · Briefing',
  robots: { index: false, follow: false },
};

// The access token is checked per request; never prerender (app/[lang] has static params).
export const dynamic = 'force-dynamic';

interface Props {
  searchParams: { token?: string | string[] };
}

export default function BriefingPage({ searchParams }: Props) {
  const token = Array.isArray(searchParams.token) ? searchParams.token[0] : searchParams.token;
  const validToken = process.env.BRIEFING_TOKEN_CARPATHIAN_RIDGE;

  if (!validToken || token !== validToken) {
    notFound();
  }

  return <BriefingClient />;
}

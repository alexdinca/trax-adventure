import type { MetadataRoute } from 'next';
import { getAllFieldNotes } from '@/lib/field-notes';
import { ROMANIAN_PUBLIC } from '@/lib/locale-config';

const BASE_URL = 'https://ridetrax.eu';

type Freq = MetadataRoute.Sitemap[number]['changeFrequency'];

/**
 * English pages at their existing URLs. Once Romanian is public
 * (lib/locale-config.ts), each page also lists its /ro twin as an hreflang
 * alternate. /calendar is English-only.
 */
function page(path: string, changeFrequency: Freq, priority: number, lastModified: Date = new Date()): MetadataRoute.Sitemap {
  const en = `${BASE_URL}${path === '/' ? '' : path}`;
  if (!ROMANIAN_PUBLIC) return [{ url: en, lastModified, changeFrequency, priority }];
  const ro = `${BASE_URL}/ro${path === '/' ? '' : path}`;
  const alternates = { languages: { en, ro } };
  return [
    { url: en, lastModified, changeFrequency, priority, alternates },
    { url: ro, lastModified, changeFrequency, priority: Math.round(priority * 0.8 * 10) / 10, alternates },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const fieldNotes = getAllFieldNotes();

  return [
    ...page('/', 'weekly', 1.0),
    ...page('/experiences', 'weekly', 0.9),
    ...page('/the-ground', 'monthly', 0.8),
    ...page('/dobrogea-calling', 'weekly', 0.9),
    ...page('/out-there', 'monthly', 0.8),
    ...page('/carpathian-ridge', 'monthly', 0.8),
    ...page('/long-way-in', 'monthly', 0.8),
    { url: `${BASE_URL}/calendar`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/calendar/2026`, lastModified: new Date('2026-12-01'), changeFrequency: 'yearly', priority: 0.3 },
    ...page('/field-notes', 'weekly', 0.7),
    ...page('/manifesto', 'yearly', 0.7),
    ...page('/about', 'yearly', 0.6),
    ...page('/contact', 'yearly', 0.6),
    ...page('/privacy', 'yearly', 0.3),
    ...fieldNotes.flatMap((note) => page(`/field-notes/${note.slug}`, 'yearly', 0.6, note.date ? new Date(note.date) : new Date())),
  ];
}

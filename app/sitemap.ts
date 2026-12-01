import type { MetadataRoute } from 'next';
import { getAllFieldNotes } from '@/lib/field-notes';

const BASE_URL = 'https://ridetrax.eu';

type Freq = MetadataRoute.Sitemap[number]['changeFrequency'];

/**
 * Romanian pages at their existing URLs, English twins under /en, each listing
 * the other as an hreflang alternate. /calendar is English-only.
 */
function localized(path: string, changeFrequency: Freq, priority: number, lastModified: Date = new Date()): MetadataRoute.Sitemap {
  const ro = `${BASE_URL}${path === '/' ? '' : path}`;
  const en = `${BASE_URL}/en${path === '/' ? '' : path}`;
  const alternates = { languages: { ro, en } };
  return [
    { url: ro, lastModified, changeFrequency, priority, alternates },
    { url: en, lastModified, changeFrequency, priority: Math.round(priority * 0.8 * 10) / 10, alternates },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const fieldNotes = getAllFieldNotes();

  return [
    ...localized('/', 'weekly', 1.0),
    ...localized('/experiences', 'weekly', 0.9),
    ...localized('/dobrogea-calling', 'weekly', 0.9),
    ...localized('/carpathian-ridge', 'monthly', 0.8),
    ...localized('/the-ground', 'monthly', 0.8),
    ...localized('/long-way-in', 'monthly', 0.8),
    ...localized('/out-there', 'monthly', 0.8),
    { url: `${BASE_URL}/calendar`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/calendar/2026`, lastModified: new Date('2026-12-01'), changeFrequency: 'yearly', priority: 0.3 },
    ...localized('/field-notes', 'weekly', 0.7),
    ...localized('/manifesto', 'yearly', 0.7),
    ...localized('/about', 'yearly', 0.6),
    ...localized('/contact', 'yearly', 0.6),
    ...localized('/privacy', 'yearly', 0.3),
    ...fieldNotes.flatMap((note) =>
      localized(`/field-notes/${note.slug}`, 'yearly', 0.6, note.date ? new Date(note.date) : new Date()),
    ),
  ];
}

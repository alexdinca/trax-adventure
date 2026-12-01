import type { Metadata } from 'next';
import { ExperiencesClient } from '@/components/ExperiencesClient';
import { experiences } from '@/lib/experiences-data';
import { experienceCards } from '@/lib/experiences';
import { pageMetadata, type Lang } from '@/lib/i18n';
import { experiencesCopy } from '@/content/i18n/experiences';

// Past and upcoming are decided by today's date, so rebuild daily.
export const revalidate = 86400;

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = experiencesCopy[params.lang].meta;
  return pageMetadata(params.lang, '/experiences', { title: t.title, description: t.description, ogDescription: t.ogDescription });
}

const experiencesSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'TRAX Off-Road Motorcycle Experiences · Romania',
  description: 'Five terrain-led motorcycle experiences across Romania. Each level earned, not purchased.',
  url: 'https://ridetrax.eu/experiences',
  numberOfItems: experiences.length,
  itemListElement: experiences.map((e, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'TouristTrip',
      name: e.name,
      description: e.description,
      url: `https://ridetrax.eu${e.href}`,
      touristType: 'Off-road motorcycle rider',
      itinerary: {
        '@type': 'ItemList',
        name: e.name,
        numberOfItems: 1,
      },
      provider: { '@type': 'Organization', name: 'TRAX', url: 'https://ridetrax.eu' },
      ...(e.startDate ? { startDate: e.startDate } : {}),
      ...(e.endDate ? { endDate: e.endDate } : {}),
      location: { '@type': 'Place', name: e.location, address: { '@type': 'PostalAddress', addressCountry: 'RO' } },
    },
  })),
};

export default function ExperiencesPage({ params }: { params: { lang: Lang } }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(experiencesSchema) }}
      />
      <ExperiencesClient cards={experienceCards(params.lang)} lang={params.lang} />
    </>
  );
}

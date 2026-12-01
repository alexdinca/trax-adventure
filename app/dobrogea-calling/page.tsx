import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { BulletList } from '@/components/ui/BulletList';
import { Headline, SubHeadline, Body, Label, Em } from '@/components/ui/Typography';
import { ExperienceHero } from '@/components/ExperienceHero';
import { HowToJoin } from '@/components/HowToJoin';
import { StickyJoinBar } from '@/components/StickyJoinBar';
import { whatsappLink } from '@/lib/whatsapp';
import { experienceDate } from '@/lib/experiences';

export const metadata: Metadata = {
  title: 'Dobrogea Calling · TRAX Adventure',
  description: '~738km exploration of ancient Dobrogean terrain. 3 days of shared effort across quiet wilderness, no tour guides, no performance metrics. An exploration, not an event.',
  alternates: { canonical: 'https://ridetrax.eu/dobrogea-calling' },
  openGraph: {
    title: 'Dobrogea Calling · TRAX',
    description: 'A ~738km exploration of ancient Romanian terrain. 3 days, 38 points of interest, shared discovery.',
    url: 'https://ridetrax.eu/dobrogea-calling',
    images: [{ url: '/android-chrome-512x512.png' }],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Dobrogea Calling',
  description: '~738km exploration of ancient Dobrogean terrain. 3 days of shared effort across quiet wilderness. No tour guides, no performance metrics. An exploration, not an event.',
  startDate: '2026-05-01',
  endDate: '2026-05-03',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: { '@type': 'Place', name: 'Dobrogea, Romania', address: { '@type': 'PostalAddress', addressCountry: 'RO', addressRegion: 'Dobrogea' } },
  organizer: { '@type': 'Organization', name: 'TRAX', url: 'https://ridetrax.eu' },
  image: 'https://ridetrax.eu/android-chrome-512x512.png',
  url: 'https://ridetrax.eu/dobrogea-calling',
};

export const revalidate = 86400;

// Same message and source as the old DobrogeaCallingCTA box.
const JOIN_HREF = whatsappLink('Salut,\nVreau să mă alătur experienței din Dobrogea.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'dobrogea_calling_page';

/** Experience template (docs/design-refresh-plan.md §8.1). Copy unchanged, reordered. */
export default function DobrogeaCallingPage() {
  const when = experienceDate('dobrogea-calling');

  return (
    <div className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <ExperienceHero
        photo="/assets/dobrogea/dobrogea.jpg"
        photoAlt="Dobrogea landscapes"
        kicker="A TRAX Experience · Romania"
        name="Dobrogea Calling"
        plain="Three days across Dobrogea. No shortcuts. All terrain."
        date={when.date}
        dateTag={when.tag}
        dateTagSolid={when.status === 'postponed'}
        tagline="An exploration, not an event."
      />

      {/* Facts. Per-day distances are from the three GPX tracks in public/assets/gpx. */}
      <Band tone="paper">
        <Container>
          <h2 className="sr-only">The details</h2>
          <FactGrid
            items={[
              { label: 'When', value: '1–3 May 2026', note: '3 days' },
              { label: 'Where', value: 'Bucharest', note: 'Start & end point' },
              { label: 'Length', value: '~738 km', note: 'Off-road exploration. About 254, 230 and 254 km a day' },
              { label: 'Points of interest', value: '38', note: 'Ancient landmarks' },
            ]}
          />
        </Container>
      </Band>

      {/* What it is */}
      <Band tone="paper" className="!pt-0">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <Label className="mb-4 block">The Landscape</Label>
              <Headline className="mb-6">Why Dobrogea</Headline>
              <Body className="mb-5">Dobrogea Calling is a <Em>TRAX experience</Em> built around open terrain, quiet effort and shared discovery.</Body>
              <Body className="mb-5"><Em>This is not a tour.</Em> It&apos;s an invitation to move through one of Romania&apos;s oldest landscapes with no performance, no rush, and no spectators.</Body>
              <Body className="mb-5">Dobrogea is not dramatic at first glance. <Em>And that&apos;s exactly why it works.</Em></Body>
              <Body className="mb-5">Wide horizons. Ancient ground. Wind instead of noise.</Body>
              <Body>Here, there is nowhere to hide behind speed or skill. Only <Em>rhythm, navigation,</Em> and how you show up for the group.</Body>
            </div>
            <Image src="/assets/dobrogea/dobrogeav.jpg" alt="Dobrogea landscape" width={600} height={600} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>

          <div className="mt-16 md:mt-24">
            <Headline className="mb-8">What This Experience Is</Headline>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Terrain-Led Exploration', body: 'Routes are flexible. Conditions decide. The terrain leads. We adapt. Expect dirt roads, forgotten tracks, open fields, and long lines of sight.' },
                { title: 'Shared Effort', body: 'No racing. No hierarchy. We ride together. We stop together. We solve things together.' },
                { title: 'Presence Over Performance', body: "Phones stay mostly away. Moments aren't staged. If something is filmed, it's because it happened, not because it was planned." },
              ].map((pillar) => (
                <div key={pillar.title} className="border-t-2 border-trax-ink pt-5">
                  <SubHeadline className="!mb-3">{pillar.title}</SubHeadline>
                  <Body>{pillar.body}</Body>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 md:mt-24">
            <Label className="mb-4 block">The Flow</Label>
            <Headline className="mb-8">The Rhythm</Headline>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Days', body: "Shaped by light, weather, terrain, and group energy. There is a plan. But it's not rigid." },
                { title: 'Evenings', body: "Slow. Quiet. Stories come out naturally. Food, fire, and the kind of conversation that only happens when there's nowhere else to be." },
              ].map((r) => (
                <div key={r.title} className="border-t-2 border-trax-ink pt-5">
                  <SubHeadline className="!mb-3">{r.title}</SubHeadline>
                  <Body>{r.body}</Body>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Band>

      {/* Who it is for / what it is not */}
      <Band tone="ink">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <Label className="mb-4 block">The Filter</Label>
              <Headline className="mb-6">Who This Is For</Headline>
              <BulletList items={['are comfortable with uncertainty', 'value silence and space', 'understand group rhythm', "don't need validation to enjoy effort"]} />
              <Body className="mt-6">Skill matters less than <Em>attitude</Em>.</Body>
            </div>
            <div>
              <SubHeadline className="md:mt-12">What This Is Not</SubHeadline>
              <BulletList items={['Not a competition', 'Not a training camp', 'Not a guided tour', 'Definitely not a retreat']} />
              <Body className="mt-6">If you&apos;re looking for comfort, this isn&apos;t it.</Body>
            </div>
          </div>
        </Container>
      </Band>

      {/* Photos */}
      <Band tone="ink" className="!pt-0">
        <Container>
          <h2 className="sr-only">Photos</h2>
          <Image src="/assets/dobrogea/iacob.jpg" alt="Dobrogea explorer" width={1200} height={1400} sizes="(min-width: 1200px) 1100px, 100vw" className="w-full h-[420px] md:h-[640px] object-cover" />
        </Container>
      </Band>

      <HowToJoin
        label="Answer the Calling"
        source={JOIN_SOURCE}
        href={JOIN_HREF}
        intro={<Body>If this experience resonates, you&apos;ll feel it. If it doesn&apos;t, that&apos;s fine.</Body>}
      />

      <StickyJoinBar name="Dobrogea Calling" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} />
    </div>
  );
}

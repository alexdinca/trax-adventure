import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { BulletList } from '@/components/ui/BulletList';
import { buttonClasses } from '@/components/ui/Button';
import { Headline, SubHeadline, Body, Label, Em } from '@/components/ui/Typography';
import { HomeHeroActions } from '@/components/home/HomeHeroActions';
import { NextRide } from '@/components/home/NextRide';
import { ExperiencesPreviewClient } from '@/components/ExperiencesPreviewClient';
import { experienceCards, nextRide } from '@/lib/experiences';

// The experience cards and the next ride depend on today's date, so rebuild daily.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'TRAX. Terrain Leads.',
  description: 'A culture of intentional progression, built around terrain, presence and earned stories. Romania.',
  alternates: { canonical: 'https://ridetrax.eu' },
  // Next replaces the parent `openGraph` object rather than merging into it, so
  // `type` and `images` have to be restated here or the home page — the one
  // page every agent and crawler looks at first — ships without them.
  openGraph: {
    type: 'website',
    title: 'TRAX. Terrain Leads.',
    description: 'A culture of intentional progression, built around terrain, presence and earned stories. Romania.',
    url: 'https://ridetrax.eu',
    siteName: 'TRAX',
    locale: 'ro_RO',
    images: [{ url: '/android-chrome-512x512.png', width: 512, height: 512, alt: 'TRAX' }],
  },
};

/**
 * Home (docs/design-refresh-plan.md §8.2): hero, next ride, all rides, three
 * task tiles, Why TRAX, the collective. The Why TRAX band regroups the old
 * Manifesto, What We Create, Who and Ethos sections. That copy exists only
 * here, not on /manifesto or /about, so none of it is cut.
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <NextRide ride={nextRide()} />
      <ExperiencesPreviewClient cards={experienceCards()} />
      <Tiles />
      <WhyTrax />
      <Collective />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative w-full min-h-[85vh] md:min-h-[90vh] flex flex-col justify-end md:justify-center pt-24 pb-12 md:py-24 text-trax-bone">
      <div className="absolute inset-0 z-0">
        <Image src="/assets/hero-bg.jpg" alt="Riders with loaded adventure motorcycles on a hillside in low sun" fill priority className="object-cover object-[72%_center] md:object-center" sizes="100vw" />
        {/* Shade only behind the text: from the bottom on phones, from the left on desktop. */}
        <div className="absolute inset-0 bg-gradient-to-t from-trax-ink via-trax-ink/80 to-trax-ink/10 md:bg-gradient-to-r md:from-trax-ink/90 md:via-trax-ink/50 md:to-transparent" />
      </div>

      <Container className="relative z-10">
        <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] tracking-normal max-w-4xl">
          Real adventure doesn&apos;t entertain <br />
          <span className="text-trax-ochre">It transforms</span>
        </h1>
        <p className="font-body text-xl md:text-2xl leading-snug mt-6 max-w-[34ch]">
          Adventure and off-road motorcycle rides in Romania, in small groups.
        </p>
        <div className="mt-8">
          <HomeHeroActions />
        </div>
        <Label className="mt-8 block">Est. 2025 · Romania</Label>
      </Container>
    </section>
  );
}

const TILES = [
  { title: 'Find a ride', href: '/experiences' },
  { title: 'See the calendar', href: '/calendar' },
  { title: 'Read field notes', href: '/field-notes' },
];

function Tiles() {
  return (
    <Band tone="bone">
      <Container>
        <h2 className="sr-only">Where to go next</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {TILES.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="flex items-center justify-between min-h-[88px] md:min-h-[120px] px-6 bg-trax-ink text-trax-bone hover:bg-trax-burgundy transition-colors"
              >
                <span className="font-sans font-semibold text-[22px] md:text-[26px]">{t.title}</span>
                <span aria-hidden="true" className="text-[26px]">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Band>
  );
}

const CREATE = [
  { title: 'Experiences, Not Trips', body: 'No fixed outcomes. No guaranteed comfort. Each TRAX experience is designed around terrain, conditions and the people who show up.', line: "You don't consume it. You earn it." },
  { title: 'Shared Effort', body: 'We move together. We solve together. We slow down for the group.', line: "Ego doesn't survive long here." },
  { title: 'Earned Stories', body: 'Nothing staged. Nothing optimized for views.', line: "If there's a story, it's because something real happened." },
];

const ETHOS = [
  { first: 'Terrain', last: 'trophies' },
  { first: 'Presence', last: 'performance' },
  { first: 'Trust', last: 'ego' },
  { first: 'Experience', last: 'exposure' },
];

function WhyTrax() {
  return (
    <Band tone="ink">
      <Container>
        {/* Why TRAX exists */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-7">
            <Label className="mb-4 block">Why TRAX Exists</Label>
            <Headline className="mb-6">We don&apos;t sell trips. We create conditions.</Headline>
            <Body className="mb-5">TRAX designs real-world adventure experiences built around uncertainty, effort and shared challenging terrain.</Body>
            <Body className="mb-5">Conditions where comfort disappears, plans change and people have to pay attention.</Body>
            <Body className="mb-5">Modern life removed friction, and with it, meaning. Adventure became content. Routes replaced exploration. Comfort disguised itself as courage.</Body>
            <Body>TRAX exists to reintroduce friction on purpose. Not to escape life. To notice it again.</Body>
          </div>
          <Image src="/assets/conditions.jpg" alt="Rider looking at landscape" width={600} height={800} sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5 w-full h-[420px] md:h-[560px] object-cover" />
        </div>

        {/* What we create */}
        <div className="mt-16 md:mt-24">
          <Label className="mb-4 block">Our Output</Label>
          <Headline className="mb-8">What We Create</Headline>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CREATE.map((c) => (
              <div key={c.title} className="border-t-2 border-trax-ochre pt-5">
                <SubHeadline className="!mb-3">{c.title}</SubHeadline>
                <Body className="mb-3">{c.body}</Body>
                <Body><Em>{c.line}</Em></Body>
              </div>
            ))}
          </div>
        </div>

        {/* Who it is for / who we are not */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mt-16 md:mt-24">
          <div>
            <Label className="mb-4 block">The Filters</Label>
            <Headline className="mb-6">Who TRAX Is For</Headline>
            <BulletList
              items={[
                'understand that discomfort reveals character',
                "don't need medals to validate effort",
                'value presence over performance',
                "want stories they don't have to exaggerate",
              ]}
            />
            <Body className="mt-6">If you&apos;re looking for guarantees, itineraries or applause, this isn&apos;t it.</Body>
          </div>
          <div>
            <Headline className="mb-6 md:mt-10">Who We Are Not</Headline>
            <BulletList items={['We are not a tour operator', 'We are not a training school', 'We are not an influencer brand']} />
            <Body className="mt-6">TRAX is what&apos;s left when you <Em>remove all three.</Em></Body>
          </div>
        </div>

        {/* Ethos */}
        <div className="mt-16 md:mt-24">
          <Label className="mb-6 block">The Ethos</Label>
          <ul className="space-y-2 md:space-y-3">
            {ETHOS.map((v) => (
              <li key={v.first} className="font-sans text-[28px] md:text-[44px] font-semibold leading-tight">
                {v.first} <span className="text-trax-ochre font-normal">over</span> <span className="text-trax-ash font-normal">{v.last}</span>
              </li>
            ))}
          </ul>
          <Body className="mt-6">These are not slogans. They are filters.</Body>
        </div>

        <Link href="/manifesto" className={`${buttonClasses('secondary')} mt-12`}>
          Read the manifesto
        </Link>
      </Container>
    </Band>
  );
}

function Collective() {
  return (
    <Band tone="paper">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <Label className="mb-4 block">Community</Label>
            <Headline className="mb-6">The Collective</Headline>
            <Body className="mb-5">TRAX is not built around an audience. It&apos;s built around a collective.</Body>
            <Body className="mb-5">Riders, explorers and individuals who show up fully for the terrain, for each other and for themselves.</Body>
            <p className="font-sans text-xl md:text-2xl font-semibold mt-6">Earn the story. Share the effort. Carry it out.</p>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Label className="mb-4 block">Founder</Label>
            <div className="flex items-center gap-5 mb-6">
              <Image src="/assets/alex.jpg" alt="Alex, founder of TRAX" width={96} height={96} className="w-24 h-24 object-cover" />
              <div>
                <p className="font-sans text-xl font-semibold">@AlexOnTRAX</p>
                <p className="font-sans text-lg">Adventure Rider</p>
              </div>
            </div>
            <Body className="mb-5">Alex builds TRAX as a response to the dilution of adventure.</Body>
            <Body className="mb-5">An adventure rider, he designs environments where people are tested and connection forms naturally.</Body>
            <Body>TRAX is not his image. It&apos;s his answer.</Body>
          </div>
        </div>
      </Container>
    </Band>
  );
}

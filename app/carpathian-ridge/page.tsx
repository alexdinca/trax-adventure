import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { DayBlock } from '@/components/ui/DayBlock';
import { LevelBadge } from '@/components/ui/LevelBadge';
import { BulletList } from '@/components/ui/BulletList';
import { Headline, SubHeadline, Body, Label, Em } from '@/components/ui/Typography';
import { ExperienceHero } from '@/components/ExperienceHero';
import { HowToJoin } from '@/components/HowToJoin';
import { StickyJoinBar } from '@/components/StickyJoinBar';
import { whatsappLink } from '@/lib/whatsapp';
import { experienceDate } from '@/lib/experiences';

export const metadata: Metadata = {
  title: 'Carpathian Ridge · TRAX',
  description: 'Postponed, to be rescheduled. Three days of sustained mountain riding in the Romanian Carpathians. Technical terrain, no support, experienced riders only. An endurance, not an escape.',
  alternates: { canonical: 'https://ridetrax.eu/carpathian-ridge' },
  openGraph: {
    title: 'Carpathian Ridge · TRAX',
    description: 'Postponed, to be rescheduled. Three days of sustained mountain riding in the Romanian Carpathians. Technical terrain, no support, experienced riders only. An endurance, not an escape.',
    url: 'https://ridetrax.eu/carpathian-ridge',
    images: [{ url: '/assets/carpathian-ridge/IMG_6451.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/carpathian-ridge/IMG_6451.jpg'],
  },
};

export const revalidate = 86400;

const JOIN_HREF = whatsappLink('Salut,\nAm văzut că Carpathian Ridge a fost amânat.\nMă anunți te rog când se reprogramează?');
const JOIN_SOURCE = 'carpathian_ridge_page';
const JOIN_EVENT = 'postponed_interest_click';

/** Experience template (docs/design-refresh-plan.md §8.1). Copy unchanged, reordered. */
export default function CarpathianRidgePage() {
  const when = experienceDate('carpathian-ridge');

  return (
    <div className="relative">
      <ExperienceHero
        photo="/assets/carpathian-ridge/IMG_6451.jpg"
        photoAlt="Loaded KTM adventure motorcycle on a ridge above a mountain lake in the Carpathians"
        photoPosition="center bottom"
        kicker="A TRAX Experience · Romania"
        name="Carpathian Ridge"
        plain="Three days of sustained mountain riding in the Romanian Carpathians."
        date={when.date}
        dateTag={when.tag}
        dateTagSolid={when.status === 'postponed'}
        tagline="An endurance, not an escape."
      />

      {/* Facts */}
      <Band tone="paper">
        <Container>
          <h2 className="sr-only">The details</h2>
          <FactGrid
            items={[
              { label: 'When', value: 'Postponed', note: 'To be rescheduled' },
              { label: 'Where', value: 'Sibiu → Ranca', note: 'Cabana nights, mountain days' },
              { label: 'Length', value: '3 days / 2 nights' },
              { label: 'Level', value: <LevelBadge level="hard" className="!text-[22px] md:!text-[26px]" />, note: 'Technical, sustained' },
              { label: 'Bike', value: 'Maxitrail or enduro', note: 'Experienced riders only' },
              { label: 'Sleeping', value: 'Sibiu, then Ranca', note: 'Two nights, two roofs' },
              { label: 'Support', value: 'None', note: 'You and your bike' },
              { label: 'Group size', value: 'Small group' },
            ]}
          />
        </Container>
      </Band>

      {/* What it is */}
      <Band tone="paper" className="!pt-0">
        <Container>
          <Label className="mb-4 block">The Experience</Label>
          <Headline className="mb-8">What This Is</Headline>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Sustained Mountain Riding', body: 'Not one hard section. Three days of consistency. Forest and alpine trails, long technical climbs, changing grip and altitude. Fatigue is part of the design.' },
              { title: 'Skill Under Pressure', body: "Physical fatigue, mental load, decisions that have to be right the first time. You don't conquer this terrain. You adapt to it." },
              { title: 'Shared Responsibility', body: "The mountains don't allow shortcuts. We ride as a group, manage risk together, finish together. Strength here isn't loud. It's reliable." },
            ].map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-trax-ink pt-5">
                <SubHeadline className="!mb-3">{pillar.title}</SubHeadline>
                <Body>{pillar.body}</Body>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start mt-16 md:mt-24">
            <div>
              <Label className="mb-4 block">The Character</Label>
              <Headline className="mb-6">Why the Carpathians</Headline>
              <Body className="mb-5">The Carpathians don&apos;t impress loudly. <Em>They wear you down.</Em></Body>
              <Body className="mb-5">Long forest climbs. Narrow ridgelines. Rocky descents that punish impatience. Weather that changes the rules mid-day.</Body>
              <Body className="mb-5">These are the same trails that hosted the <Em>KTM Europe Adventure Rally</Em> in 2025. Not because they are friendly. Because they are honest.</Body>
              <Body>Here, skill matters. <Em>Judgment matters more.</Em></Body>
            </div>
            <Image src="/assets/carpathian-ridge/IMG_6440.jpg" alt="Cockpit point of view riding a rocky ridgeline trail" width={600} height={750} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>
        </Container>
      </Band>

      {/* Day by day */}
      <Band tone="paper" className="!pt-0">
        <Container>
          <Label className="mb-4 block">The Flow</Label>
          <Headline className="mb-10">Three Days</Headline>
          <DayBlock
            days={[
              { title: 'Into the Forest', route: 'Sibiu → Sibiu', km: 142, body: 'The group forms in the Sibiu area and the mountains start immediately. Forest roads first, then the terrain sharpens. The day ends back in Sibiu. A real bed, because tomorrow asks for everything.' },
              { title: 'The Ridge', route: 'Sibiu → Ranca', km: 260, body: 'The long day. The group moves south through the high country toward Ranca, climbing into alpine terrain where the trees stop and the exposure starts. You arrive at the cabana tired in a way a day ride never makes you. That was the intention.' },
              { title: 'The Way Down', km: 165, body: "The mountains don't get easier on the last day. You do the same work with less in the tank, and that is the actual test. By afternoon the trails release you back to asphalt, and everyone rides home carrying the same three days." },
            ]}
          />

          <div className="mt-16 md:mt-24 max-w-[62ch]">
            <Label className="mb-4 block">The Nights</Label>
            <Headline className="mb-6">Recovery Is Part of the Design</Headline>
            <Body className="mb-5">Two nights, two roofs. Sibiu, then a cabana in Ranca.</Body>
            <Body className="mb-5">This is not comfort. <Em>It&apos;s arithmetic.</Em> Three days of technical mountain riding require real recovery, and the terrain takes everything a camp would have asked of you.</Body>
            <Body>Evenings are quiet. Stories are short. <Em>Sleep is earned.</Em></Body>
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
              <Body className="mb-5">Carpathian Ridge is not a first TRAX experience.</Body>
              <Body className="mb-4">It requires experienced maxitrail and enduro riders who:</Body>
              <BulletList items={['are comfortable riding tired', 'can manage a heavy bike in technical terrain', 'respect mountain conditions and changing weather', 'understand group discipline']} />
              <Body className="mt-6">There is no support crew, no chase vehicle, no luggage transfer. You, your bike, and your judgment. <Em>Access is reviewed, not sold.</Em></Body>
            </div>
            <div>
              <SubHeadline className="md:mt-12">What This Is Not</SubHeadline>
              <BulletList items={['Not a race', 'Not a guided tour', 'Not a training camp', 'Not a place to learn the basics']} />
            </div>
          </div>
        </Container>
      </Band>

      {/* Photos */}
      <Band tone="ink" className="!pt-0">
        <Container>
          <h2 className="sr-only">Photos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Image src="/assets/carpathian-ridge/IMG_6411.jpg" alt="Loaded adventure motorcycle on winding gravel through the hills" width={600} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
            <Image src="/assets/carpathian-ridge/IMG_6444.jpg" alt="Loaded adventure motorcycle at the top of the ridge with mountain ranges to the horizon" width={600} height={750} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>
        </Container>
      </Band>

      {/* Postponed: no steps, because there is no place to confirm yet. */}
      <HowToJoin
        label="Tell me when it runs"
        source={JOIN_SOURCE}
        eventName={JOIN_EVENT}
        href={JOIN_HREF}
        showSteps={false}
        intro={
          <>
            <Body>Carpathian Ridge runs with a small group. The mountains set the limit, not the marketing.</Body>
            <Body>This one has been postponed. There is no new date yet, and there will not be one until it can be ridden properly.</Body>
            <Body>When it is set, it appears here first.</Body>
          </>
        }
      />

      <StickyJoinBar name="Carpathian Ridge" date={`Postponed · ${when.date}`} href={JOIN_HREF} source={JOIN_SOURCE} eventName={JOIN_EVENT} />
    </div>
  );
}

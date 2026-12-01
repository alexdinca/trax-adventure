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
  title: 'Out There · TRAX',
  description: 'Three days, two nights. A self-supported ride through Carpathian trails to a camp at the top of the wilderness. Carry what matters. Leave the rest behind.',
  alternates: { canonical: 'https://ridetrax.eu/out-there' },
  openGraph: {
    title: 'Out There · TRAX',
    description: 'Three days, two nights. A self-supported ride through Carpathian trails to a camp at the top of the wilderness. Carry what matters. Leave the rest behind.',
    url: 'https://ridetrax.eu/out-there',
    images: [{ url: '/assets/out-there/bliss-there.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/out-there/bliss-there.jpg'],
  },
};

// The hero marks a past edition by today's date, so rebuild daily.
export const revalidate = 86400;

const JOIN_HREF = whatsappLink('Salut,\nVreau să mă alătur experienței Out There.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'out_there_page';
const JOIN_EVENT = 'access_request_click';

/** Experience template (docs/design-refresh-plan.md §8.1). Copy unchanged, reordered. */
export default function OutTherePage() {
  const when = experienceDate('out-there');

  return (
    <div className="relative">
      <ExperienceHero
        photo="/assets/out-there/bliss-there.jpg"
        photoAlt="Loaded adventure motorcycle on a remote Romanian trail"
        kicker="A TRAX Experience · Romania"
        name="Out There"
        plain="Three days, two nights. A self-supported ride through Carpathian trails to a camp at the top of the wilderness."
        date={when.date}
        dateTag={when.tag}
        dateTagSolid={when.status === 'postponed'}
        tagline="Carry what matters. Leave the rest behind."
      />

      {/* Facts */}
      <Band tone="paper">
        <Container>
          <h2 className="sr-only">The details</h2>
          <FactGrid
            items={[
              { label: 'When', value: '14–16 August 2026', note: '3 days / 2 nights' },
              { label: 'Where', value: 'Bucharest & back', note: 'Self-supported, loaded' },
              { label: 'Level', value: <LevelBadge level="medium" className="!text-[22px] md:!text-[26px]" />, note: 'Medium technical, loaded' },
              { label: 'Sleeping', value: 'Cabana, then wild camp', note: 'Two nights' },
              { label: 'Terrain', value: 'Carpathian trails', note: 'Real climbs, rocks and loose surfaces' },
              { label: 'Group size', value: 'Small group', note: 'To protect safety, silence and flow' },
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
              { title: 'Self-Supported', body: "Everything you need comes on the bike. Everything you don't stays home. Packing is the first test, and it starts before the engine does." },
              { title: 'The Moving Camp', body: 'No base camp. No returning to the same spot. Each night you sleep somewhere new, and each morning the camp folds back onto the bike.' },
              { title: 'Loaded Riding', body: 'Carpathian trails with real climbs, rocks and loose surfaces. Medium technical terrain that gets a full vote on how your bike is packed.' },
            ].map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-trax-ink pt-5">
                <SubHeadline className="!mb-3">{pillar.title}</SubHeadline>
                <Body>{pillar.body}</Body>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start mt-16 md:mt-24">
            <div>
              <Label className="mb-4 block">The Threshold</Label>
              <Headline className="mb-6">Why Out There Exists</Headline>
              <Body className="mb-5">Every rider reaches a point where day rides stop being enough. Not because the riding got boring. <Em>Because coming home started feeling too easy.</Em></Body>
              <Body className="mb-5">Out There is the first threshold. Three days, two nights. You leave Bucharest with everything you need strapped to the bike, and for one weekend, <Em>home is wherever you stop.</Em></Body>
              <Body>You don&apos;t need much. <Em>Comfort is negotiable.</Em></Body>
            </div>
            <Image src="/assets/out-there/out-there.jpg" alt="Aerial view of a rider on a valley road" width={600} height={750} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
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
              { title: 'The Ride In', route: 'Bucharest → Cabana Cheia', km: 224, body: 'Bucharest fades behind you. Asphalt turns to trail, and the trail starts asking questions early. You arrive at Cabana Cheia with daylight to spare. A hot meal at the table, then a roof or a tent, your call. The first night teaches you what you forgot to pack.' },
              { title: 'Up There', km: 135, body: 'Morning coffee, then the camp disappears into the bags. A full day of trails, and by evening you climb. The second camp sits at the top of the wilderness. Away from roads, signal and noise. This is the night the experience is named after.' },
              { title: 'The Way Back', km: 93, body: "No alarm. Slow coffee, cold hands. Some exploration on the descent, easier than what you climbed, but still the Carpathians. Then the trail becomes asphalt and Bucharest returns. The ride back always feels different. That's the point." },
            ]}
          />

          <div className="mt-16 md:mt-24 max-w-[62ch]">
            <Label className="mb-4 block">The Night</Label>
            <Headline className="mb-6">Intentionally Undocumented</Headline>
            <Body className="mb-5">The high camp is wild. No infrastructure, no facilities, no backup plan parked nearby.</Body>
            <Body className="mb-5">Phones stay away. Cameras stay down. <Em>The nights are intentionally undocumented.</Em></Body>
            <Body className="border-l-4 border-trax-ink pl-5">What you remember without a camera is what you actually keep.</Body>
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
              <Body className="mb-5">Out There is a first night in the wild, not a first ride off-road.</Body>
              <Body className="mb-4">For riders who:</Body>
              <BulletList items={['have solid off-road fundamentals and want to add the overnight', 'can handle climbs, rocks and loose terrain on a loaded bike', 'value simplicity over equipment', 'can carry their own weight, literally']} />
              <Body className="mt-6">The camping is the threshold. The riding is not. <Em>Access is granted on mindset and ability, both.</Em></Body>
            </div>
            <div>
              <SubHeadline className="md:mt-12">What This Is Not</SubHeadline>
              <BulletList items={['Not a camping course', 'Not a survival test', 'Not a guided tour', 'Not glamping. Not even close.']} />
            </div>
          </div>
        </Container>
      </Band>

      {/* What to bring */}
      <Band tone="paper">
        <Container>
          <Label className="mb-4 block">Your Responsibility</Label>
          <Headline className="mb-6">Pack Light. Pack Right.</Headline>
          <Body className="mb-5">Your shelter, your gear, your essentials. A detailed packing list is provided after access is granted.</Body>
          <Body><Em>If you&apos;re questioning whether you need it, you don&apos;t.</Em> Excess becomes obvious on the first climb.</Body>
        </Container>
      </Band>

      {/* Photos */}
      <Band tone="ink">
        <Container>
          <h2 className="sr-only">Photos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Image src="/assets/out-there/on-there.jpg" alt="Loaded motorcycle in a high meadow at evening" width={600} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
            <Image src="/assets/out-there/up-there.jpg" alt="Rider standing above a lake" width={600} height={750} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>
        </Container>
      </Band>

      <HowToJoin
        label="Request Access"
        source={JOIN_SOURCE}
        eventName={JOIN_EVENT}
        href={JOIN_HREF}
        intro={
          <>
            <Body>Out There runs with a small group to protect safety, silence and flow.</Body>
            <Body>If this resonates, you&apos;ll know it.</Body>
          </>
        }
      />

      <StickyJoinBar name="Out There" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} eventName={JOIN_EVENT} />
    </div>
  );
}

import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { LevelBadge } from '@/components/ui/LevelBadge';
import { BulletList } from '@/components/ui/BulletList';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { ExperienceHero } from '@/components/ExperienceHero';
import { HowToJoin } from '@/components/HowToJoin';
import { StickyJoinBar } from '@/components/StickyJoinBar';
import { whatsappLink } from '@/lib/whatsapp';
import { experienceDate } from '@/lib/experiences';

export const metadata: Metadata = {
  title: 'The Long Way In · TRAX Adventure',
  description: 'Five days across ACT Romania. 1370km from Maramureș to the Transfăgărășan. Advanced adventure riding through tarmac, gravel, forest roads. Self-supported, group-limited, experience-filtered.',
  alternates: { canonical: 'https://ridetrax.eu/long-way-in' },
  openGraph: {
    title: 'The Long Way In · TRAX',
    description: 'A five-day traversal of Romania\'s backbone. No shortcuts. No rush. No performance.',
    url: 'https://ridetrax.eu/long-way-in',
    images: [{ url: '/android-chrome-512x512.png' }],
  },
};

export const revalidate = 86400;

const JOIN_HREF = whatsappLink('Salut,\nVreau să mă alătur experienței The Long Way In.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'the_long_way_in_page';

/**
 * Experience template (docs/design-refresh-plan.md §8.1). Copy unchanged,
 * reordered. No day-by-day block: the page has no per-day facts and there is no
 * GPX for this route yet. The two grey "Route map" placeholders are removed.
 */
export default function LongWayInPage() {
  const when = experienceDate('long-way-in');

  return (
    <div className="relative">
      <ExperienceHero
        photo="/assets/trax landscape.png"
        photoAlt="Romanian mountain landscape"
        kicker="Five days. One country."
        name="The Long Way In"
        plain="A five-day TRAX experience across ACT Romania"
        date={when.date}
        dateTag={when.tag}
        dateTagSolid={when.status === 'postponed'}
        tagline="Five days. One country. No shortcuts."
      />

      {/* Facts */}
      <Band tone="paper">
        <Container>
          <h2 className="sr-only">The details</h2>
          <FactGrid
            items={[
              { label: 'Where', wide: true, value: 'Maramureș → Transfăgărășan', note: 'Start in the Maramureș area, finish at Bâlea' },
              { label: 'Length', value: '5 days', note: '~1370 km, ~45% off-road (conditions dependent)' },
              { label: 'Level', value: <LevelBadge level="hard" className="!text-[22px] md:!text-[26px]" />, note: 'Advanced' },
              { label: 'Sleeping', wide: true, value: 'Small hotels & guesthouses', note: 'Camping optional' },
              { label: 'Bike', value: 'Adventure / dual-sport', note: 'Properly equipped' },
              { label: 'Group size', value: 'Limited', note: 'Group size is intentionally limited' },
              { label: 'Support', value: 'Self-supported', note: 'With TRAX coordination' },
              { label: 'Language', value: 'Romanian / English' },
            ]}
          />
        </Container>
      </Band>

      {/* What it is */}
      <Band tone="paper" className="!pt-0">
        <Container>
          <Label className="mb-4 block">The Purpose</Label>
          <Headline className="mb-6">This Is Not About Crossing Romania</Headline>
          <Body className="mb-5">ACT Romania already maps the land. TRAX maps the experience.</Body>
          <Body className="mb-5">The Long Way In is a deliberate five-day traversal of Romania&apos;s backbone, from Maramureș to the high ridges of the Southern Carpathians. It is designed to slow you down, stretch your endurance, and let the country work on you.</Body>
          <Body>No shortcuts. No rush. No performance.</Body>

          <div className="mt-16 md:mt-24">
            <Headline className="mb-6">From the North, Into the Spine</Headline>
            <Body className="mb-5">This experience follows the official ACT Romania track, newly scouted and refined to preserve its spirit.</Body>
            <Body className="mb-5">Wooden churches in Maramureș. Painted monasteries in Bucovina. Transylvania&apos;s farmland and citadels. The quiet ridges of the Apuseni. The route ends high, on Transalpina and Transfăgărășan.</Body>
            <Body className="mb-8"><span className="font-semibold">Terrain:</span> tarmac, gravel, forest roads, rocks, mud.</Body>
            <div className="border-l-4 border-trax-ink pl-5 max-w-[62ch]">
              <Label className="block">Note</Label>
              <Body className="mt-1">Riders must respect all local regulations and border areas. No off-track riding.</Body>
            </div>
          </div>

          <div className="mt-16 md:mt-24">
            <Headline className="mb-8">How the Days Flow</Headline>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Morning', text: 'Quiet starts. Route context. Weather and terrain notes. Coffee before noise.' },
                { label: 'Riding', text: 'Ride your rhythm. Regroup naturally. No racing, no pressure, no hierarchy.' },
                { label: 'Evening', text: 'Food, stories, rest. Phones down when it matters. Some moments stay undocumented.' },
              ].map((item) => (
                <div key={item.label} className="border-t-2 border-trax-ink pt-5">
                  <SubHeadline className="!mb-3">{item.label}</SubHeadline>
                  <Body>{item.text}</Body>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Band>

      {/* Who it is for / what it is not */}
      <Band tone="ink">
        <Container>
          <Headline className="mb-10">This Experience Has a Filter</Headline>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <SubHeadline>This Is For</SubHeadline>
              <BulletList items={['Experienced adventure riders', 'People comfortable with discomfort', 'Riders who value depth over highlights', 'Those ready for five demanding days']} />
            </div>
            <div>
              <SubHeadline>This Is Not For</SubHeadline>
              <BulletList items={['First-time off-road riders', 'Content-first mindsets', 'Those in a hurry', 'Riders looking for hand-holding']} />
            </div>
          </div>

          <div className="mt-16 md:mt-20">
            <Headline className="mb-6">How We Ride Together</Headline>
            <Body className="mb-5">Group size is intentionally limited.</Body>
            <Body className="mb-5">Everyone rides their own bike. Everyone carries their own responsibility. Once the helmet is on, everyone is equal.</Body>
            <Body>Ego stays behind. Presence comes first.</Body>
          </div>

          <p className="mt-16 md:mt-20 font-sans text-[22px] md:text-[26px] font-semibold leading-snug max-w-[40ch]">
            You won&apos;t remember every kilometer.
            <br />
            You&apos;ll remember the ones that nearly stopped you.
          </p>
        </Container>
      </Band>

      <HowToJoin
        label="Request Access"
        source={JOIN_SOURCE}
        href={JOIN_HREF}
        intro={
          <>
            <Body>The Long Way In is not a mass experience.</Body>
            <Body>Participation is limited to preserve pace, safety, and group dynamic. Access is granted based on experience and alignment, not speed or status.</Body>
          </>
        }
      />

      <StickyJoinBar name="The Long Way In" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} />
    </div>
  );
}

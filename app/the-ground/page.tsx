import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { Headline, SubHeadline, Body, Label, Em } from '@/components/ui/Typography';
import { ExperienceHero } from '@/components/ExperienceHero';
import { HowToJoin } from '@/components/HowToJoin';
import { StickyJoinBar } from '@/components/StickyJoinBar';
import { whatsappLink } from '@/lib/whatsapp';
import { experienceDate } from '@/lib/experiences';

export const metadata: Metadata = {
  title: 'The Ground · TRAX',
  description: "TRAX's foundation experience. An open training day at TCS Racing Park. Fundamentals, shared practice, honest effort. Next session: 21 November 2026.",
  alternates: { canonical: 'https://ridetrax.eu/the-ground' },
  openGraph: {
    title: 'The Ground · TRAX',
    description: "TRAX's foundation experience. An open training day at TCS Racing Park. Fundamentals, shared practice, honest effort. Next session: 21 November 2026.",
    url: 'https://ridetrax.eu/the-ground',
    images: [{ url: '/assets/the-ground/IMG_3217.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/the-ground/IMG_3217.jpg'],
  },
};

// The hero marks a past edition by today's date, so rebuild daily.
export const revalidate = 86400;

const JOIN_HREF = whatsappLink('Salut,\nVreau să particip la The Ground pe 21 noiembrie.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'the_ground_page';

/**
 * Experience template (docs/design-refresh-plan.md §8.1): hero, facts, what it
 * is, who it is for, what to bring, photos, how to join. Copy unchanged, reordered.
 */
export default function TheGroundPage() {
  const when = experienceDate('the-ground');

  return (
    <div className="relative">
      {/* 1. Hero */}
      <ExperienceHero
        photo="/assets/the-ground/IMG_3217.jpg"
        photoAlt="Rider cornering a motorcycle in golden light at TCS Racing Park"
        kicker="A TRAX Experience · TCS Racing Park"
        name="The Ground"
        plain="An open training day at TCS Racing Park."
        date={when.date}
        dateTag={when.tag}
        dateTagSolid={when.status === 'postponed'}
        tagline="Where TRAX began. Where everything starts."
      />

      {/* 2. Facts */}
      <Band tone="paper">
        <Container>
          <h2 className="sr-only">The details</h2>
          <FactGrid
            items={[
              { label: 'When', value: '21 November 2026', note: 'Moved from 14 November, for the forecast' },
              { label: 'Where', value: 'TCS Racing Park', note: 'Gorgota, Romania' },
              { label: 'Length', value: 'One day', note: 'Free flow: come and leave when it suits you' },
              { label: 'Level', value: 'All levels', note: 'Skill level is irrelevant. Attitude is not.' },
            ]}
          />
        </Container>
      </Band>

      {/* 3. What it is */}
      <Band tone="paper" className="!pt-0">
        <Container>
          <Label className="mb-4 block">The Experience</Label>
          <Headline className="mb-8">What This Is</Headline>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Open Training Day', body: 'A free-flow training environment. You decide what you work on, how hard you push, when you arrive, and when you leave. No schedule. No pressure. Just time on the bike.' },
              { title: 'Shared Practice', body: "Some ride. Some rest. Some talk. Everyone belongs. Advice is exchanged naturally. Progress happens quietly. This is not instruction. It's collective learning." },
              { title: 'Grounded Effort', body: "Conditions won't be perfect. They never are. Grip varies. Lines change. That's the point. You adapt. You stay loose. You learn." },
            ].map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-trax-ink pt-5">
                <SubHeadline className="!mb-3">{pillar.title}</SubHeadline>
                <Body>{pillar.body}</Body>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start mt-16 md:mt-24">
            <div>
              <Label className="mb-4 block">The Reference</Label>
              <Headline className="mb-6">Why The Ground</Headline>
              <Body className="mb-5">Every collective needs a reference point. <Em>Not a peak. Not a highlight.</Em> A place you can always return to.</Body>
              <Body className="mb-5">TCS Racing Park is that place for TRAX. Controlled terrain where fundamentals are exposed, habits surface, and improvement is honest.</Body>
              <Body className="mb-5"><Em>No scenery to hide behind.</Em> Just you, the bike, and repetition.</Body>
              <Body>Every TRAX experience assumes what gets built here. <Em>This is where the progression starts.</Em></Body>
            </div>
            <Image
              src="/assets/the-ground/track.jpg"
              alt="Foggy training track lined with tire barriers"
              width={600}
              height={800}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full h-[420px] md:h-[600px] object-cover"
            />
          </div>

          <div className="mt-16 md:mt-24">
            <Label className="mb-4 block">The Return</Label>
            <Headline className="mb-6">One Year On</Headline>
            <Body className="mb-5">The next Ground falls on <Em>21 November 2026.</Em> One year since the first TRAX gathering, back on the terrain where the idea stopped being a thought and became movement.</Body>
            <Body>We don&apos;t go back to celebrate. <Em>We go back to practice.</Em></Body>
          </div>
        </Container>
      </Band>

      {/* 5. Who it is for / what it is not */}
      <Band tone="ink">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <Label className="mb-4 block">The Filter</Label>
              <Headline className="mb-6">Who This Is For</Headline>
              <Body className="mb-5">The Ground is for anyone who values <Em>practice over spectacle</Em>, understands that <Em>fundamentals matter</Em>, and enjoys riding simply for the sake of riding.</Body>
              <Body>Skill level is irrelevant. <Em>Attitude is not.</Em></Body>
            </div>
            <div>
              <SubHeadline className="md:mt-12">What This Is Not</SubHeadline>
              <ul className="space-y-3 font-body text-lg md:text-xl">
                {['Not a competition', 'Not a class', 'Not a show', 'Not a performance'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span aria-hidden="true" className="w-2 h-2 bg-trax-ochre shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <Body className="mt-6">There is nothing to win here.</Body>
            </div>
          </div>
        </Container>
      </Band>

      {/* 6. What to bring */}
      <Band tone="paper">
        <Container>
          <Label className="mb-4 block">Essentials</Label>
          <Headline className="mb-6">What to Bring</Headline>
          <ul className="space-y-3 font-body text-lg md:text-xl">
            {['layered riding gear', 'patience', 'curiosity'].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span aria-hidden="true" className="w-2 h-2 bg-trax-ink shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Body className="mt-6">Weather decides how the day unfolds. Prepare accordingly.</Body>

          {/* The circuit's own fee, worded exactly as before. Not a TRAX price,
              and deliberately not in the fact grid (plan §7.2). */}
          <div className="mt-10 border-t border-trax-ink/20 pt-5 max-w-md">
            <Label className="block">Access</Label>
            <p className="font-sans text-xl font-semibold mt-1">100 lei</p>
            <p className="font-body text-base text-trax-stone mt-1">TCS Racing Park circuit fee · full day</p>
          </div>
        </Container>
      </Band>

      {/* 7. Photos */}
      <Band tone="ink">
        <Container>
          <h2 className="sr-only">Photos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Image src="/assets/the-ground/IMG_2823.jpg" alt="Muddy rider after a training session at TCS Racing Park" width={600} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
            <Image src="/assets/the-ground/IMG_3217.jpg" alt="Rider cornering a motorcycle in golden light at TCS Racing Park" width={600} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>
        </Container>
      </Band>

      {/* 8. How to join */}
      <HowToJoin
        label="Show Up"
        source={JOIN_SOURCE}
        href={JOIN_HREF}
        intro={
          <>
            <Body>This is not an anniversary party. It&apos;s a return.</Body>
            <Body>No funnel. No promises. Only an invitation. If this resonates, you&apos;ll know.</Body>
          </>
        }
      />

      <StickyJoinBar name="The Ground" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} />
    </div>
  );
}

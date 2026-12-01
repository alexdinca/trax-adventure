import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';

export const metadata: Metadata = {
  title: 'About TRAX · Who we are',
  description:
    'TRAX is an off-road motorcycle collective founded in Romania in 2025. Terrain-led experiences, participation by readiness, artifacts earned rather than sold.',
  alternates: { canonical: 'https://ridetrax.eu/about' },
  openGraph: {
    type: 'website',
    title: 'About TRAX · Who we are',
    description:
      'An off-road motorcycle collective founded in Romania in 2025. Terrain-led experiences, participation by readiness.',
    url: 'https://ridetrax.eu/about',
    images: [{ url: '/android-chrome-512x512.png', width: 512, height: 512 }],
  },
};

/** Text links on paper: underlined, burgundy, body size (plan §6.5). */
const LINK = 'font-semibold text-trax-burgundy underline underline-offset-4 hover:text-trax-burgundy-hi';

/** Reading page (docs/design-refresh-plan.md §8.3): ink title band, paper reading column. */
export default function AboutPage() {
  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">About</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] max-w-3xl">
            A collective, <span className="text-trax-ochre">not a tour operator.</span>
          </h1>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <Headline className="mb-6">What TRAX is</Headline>
              <Body className="mb-5">
                TRAX is an off-road motorcycle collective founded in Romania in 2025. It designs and
                leads multi-day, terrain-led experiences across the country — from the limestone
                plateaus of Dobrogea to the high ridges of the Carpathians.
              </Body>
              <Body className="mb-5">
                It is not a travel agency, a tour operator, a training school, or a content business.
                Nothing on this site is a product for sale. There is no checkout, no pricing page and
                no seat count, because participation is requested from a person and granted by a
                person.
              </Body>
              <Body>
                TRAX runs two divisions. <span className="font-semibold">TRAX ADV</span> covers the
                curated multi-day off-road experiences. <span className="font-semibold">TRAX MX</span>{' '}
                covers competition-oriented riding and skill development for riders who enjoy the
                competitive side without being full-time athletes.
              </Body>
            </div>

            <div>
              <Headline className="mb-6">How participation works</Headline>
              <Body className="mb-5">
                Entry to the collective is by mindset alignment rather than by payment or popularity.
                Standing is earned by participation and is recorded privately. Rank is never
                purchasable, and access is never sold.
              </Body>
              <Body className="mb-5">
                The five experiences form an order rather than a menu. The Ground, Out There, Dobrogea
                Calling, Carpathian Ridge and The Long Way In each ask something different, and they
                are meant to be taken in sequence. A rider who has not reached a tier is not below it.
                That tier is simply later.
              </Body>
              <Body>
                Objects issued at the end of an experience are earned, dated and serialised. They are
                never priced and never sold. Anyone can verify one at{' '}
                <Link href="/app/m" className={LINK}>the provenance lookup</Link>
                , which returns the object and never a person&apos;s name.
              </Body>
            </div>
          </div>

          <div className="border-t border-trax-ink/20 pt-12 mt-16">
            <SubHeadline>Where we operate</SubHeadline>
            <Body className="mb-5">
              All experiences run in Romania. The collective is based in Bucharest, and routes run
              east to the Danube delta and Dobrogea, north and west into the Carpathians, and along
              the ACT Romania route from Maramureș to the Transfăgărășan.
            </Body>
            <Body>
              Season dates are published on the <Link href="/calendar" className={LINK}>calendar</Link>,
              and each experience has its own page under{' '}
              <Link href="/experiences" className={LINK}>experiences</Link>. To reach a human, see{' '}
              <Link href="/contact" className={LINK}>contact</Link>.
            </Body>
          </div>
        </Container>
      </Band>
    </>
  );
}

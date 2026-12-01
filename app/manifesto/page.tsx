import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Label } from '@/components/ui/Typography';
import { CopyLinkButton } from '@/components/CopyLinkButton';

export const metadata: Metadata = {
  title: 'The TRAX Manifesto',
  description: 'We don\'t chase destinations. We chase presence. The TRAX Manifesto.',
  alternates: { canonical: 'https://ridetrax.eu/manifesto' },
  openGraph: {
    title: 'The TRAX Manifesto',
    description: 'We don\'t chase destinations. We chase presence.',
    url: 'https://ridetrax.eu/manifesto',
  },
};

/**
 * Reading page (docs/design-refresh-plan.md §8.3). Same words as before, set in
 * sentence case instead of letter-spaced capitals, which are slow to read.
 */
export default function ManifestoPage() {
  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">Manifesto</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] max-w-4xl">
            We don&apos;t chase destinations.
            <br />
            <span className="text-trax-ochre">We chase presence.</span>
          </h1>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <div className="max-w-[34ch] md:max-w-[40ch] space-y-8 md:space-y-10 font-sans text-[24px] md:text-[34px] leading-[1.35]">
            <p>
              We believe comfort dulls instinct,
              <br className="hidden md:block" />
              and uncertainty reveals character.
            </p>
            <p>
              We ride where maps become suggestions,
              <br className="hidden md:block" />
              where effort is shared,
              <br className="hidden md:block" />
              and ego doesn&apos;t survive long.
            </p>
            <p className="font-semibold">
              TRAX exists for those who don&apos;t need applause.
              <br className="hidden md:block" />
              Just truth, terrain and real connection.
            </p>
          </div>

          <div className="mt-14 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            <Label>TRAX, MMXXV</Label>
            <CopyLinkButton />
          </div>
        </Container>
      </Band>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { WhatsAppCTA } from '@/components/WhatsAppCTA';
import { whatsappLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact TRAX · Reach a person',
  description:
    'How to reach TRAX: WhatsApp for access requests and questions, plus Instagram, YouTube and Facebook. Requests are answered by a person, not a booking system.',
  alternates: { canonical: 'https://ridetrax.eu/contact' },
  openGraph: {
    type: 'website',
    title: 'Contact TRAX · Reach a person',
    description: 'WhatsApp, Instagram, YouTube and Facebook. Answered by a person, not a system.',
    url: 'https://ridetrax.eu/contact',
    images: [{ url: '/android-chrome-512x512.png', width: 512, height: 512 }],
  },
};

const LINK = 'font-semibold text-trax-burgundy underline underline-offset-4 hover:text-trax-burgundy-hi';

/** Reading page (docs/design-refresh-plan.md §8.3): ink title band, paper reading column. */
export default function ContactPage() {
  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">Contact</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] max-w-3xl">
            Answered by a person, <span className="text-trax-ochre">not a system.</span>
          </h1>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <Headline className="mb-6">WhatsApp</Headline>
              <Body className="mb-5">
                WhatsApp is the primary channel and the fastest way to reach TRAX. Access requests,
                questions about terrain or bike suitability, and anything about a running are all
                handled there.
              </Body>
              <p className="mb-5">
                <a href="tel:+40721766484" className="inline-flex items-center min-h-[48px] font-sans text-[24px] font-semibold text-trax-ink underline underline-offset-4">
                  +40 721 766 484
                </a>
              </p>
              <Body className="mb-8">
                There is no booking system behind this number and no automated reply. A request is
                read and answered by a person, usually within a day or two. Please say which
                experience you are asking about and what you currently ride.
              </Body>
              <WhatsAppCTA
                label="Message TRAX"
                source="contact_page"
                eventName="contact_whatsapp_click"
                href={whatsappLink('Salut,\nAm o întrebare despre TRAX.')}
              />
            </div>

            <div>
              <Headline className="mb-6">Elsewhere</Headline>
              <Body className="mb-6">
                The channels below carry the same information. None of them is monitored as closely
                as WhatsApp, so anything time-sensitive should go there.
              </Body>
              <ul className="border-t border-trax-ink/20">
                {[
                  { label: 'Instagram', href: 'https://www.instagram.com/ridetrax' },
                  { label: 'YouTube', href: 'https://www.youtube.com/@ridetrax' },
                  { label: 'Facebook', href: 'https://www.facebook.com/share/1DeGDZW2sc/' },
                ].map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between min-h-[56px] border-b border-trax-ink/20 font-sans text-xl font-semibold text-trax-burgundy hover:underline underline-offset-4"
                    >
                      {c.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>

              <SubHeadline className="mt-12">Where TRAX is</SubHeadline>
              <Body>
                Bucharest, Romania. Experiences run across the country; there is no shop, showroom or
                office open to visitors.
              </Body>
            </div>
          </div>

          <div className="border-t border-trax-ink/20 pt-12 mt-16">
            <SubHeadline>Before you write</SubHeadline>
            <Body className="mb-5">
              Two things are worth knowing, because they are the most common questions and the answers
              do not change. Experiences are not sold, so there is no price to quote and no deposit to
              take. And spots are not held on a first-come basis — a running is filled by readiness
              for that terrain, which is a judgement made by a person after a conversation.
            </Body>
            <Body>
              For what each experience asks of a rider, read its page under{' '}
              <Link href="/experiences" className={LINK}>experiences</Link>. For dates, see the{' '}
              <Link href="/calendar" className={LINK}>calendar</Link>. For how personal data is
              handled, see <Link href="/privacy" className={LINK}>privacy</Link>.
            </Body>
          </div>
        </Container>
      </Band>
    </>
  );
}

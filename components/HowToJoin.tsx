import React from 'react';
import { Container } from './ui/Container';
import { Band } from './ui/Band';
import { Headline } from './ui/Typography';
import { WhatsAppCTA } from './WhatsAppCTA';

/**
 * How to join (docs/design-refresh-plan.md §7.6): three plain steps on a bone
 * band, the page's own WhatsApp button, and the number for people who prefer to
 * call. Steps 2 and 3 paraphrase /contact; nothing beyond it is promised.
 * `id="how-to-join"` is what the phone join bar watches to hide itself.
 */

const PHONE_DISPLAY = '+40 721 766 484';
const PHONE_TEL = '+40721766484';

const STEPS = [
  'Write to us on WhatsApp.',
  'We reply in a day or two and ask what you ride.',
  'You get the details and confirm your place.',
];

interface Props {
  /** The page's existing button label, message and tracking source. */
  label: string;
  source: string;
  href: string;
  /** The page's existing analytics event name (defaults to join_button_click). */
  eventName?: string;
  /** Leave the three steps out, e.g. on a postponed edition where there is no place to confirm. */
  showSteps?: boolean;
  /** The page's own invitation copy, shown above the steps. */
  intro?: React.ReactNode;
}

export function HowToJoin({ label, source, href, eventName, showSteps = true, intro }: Props) {
  return (
    <Band tone="bone" id="how-to-join">
      <Container>
        <Headline className="mb-6">How to join</Headline>
        {intro && <div className="mb-10 space-y-4">{intro}</div>}

        {showSteps && (
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10">
          {STEPS.map((s, i) => (
            <li key={s} className="flex md:flex-col gap-4 border-t-2 border-trax-ink pt-4">
              <span className="font-sans font-bold text-[32px] leading-none">{i + 1}</span>
              <span className="font-sans text-lg md:text-xl leading-snug">{s}</span>
            </li>
          ))}
        </ol>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <WhatsAppCTA label={label} source={source} href={href} eventName={eventName} />
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center min-h-[48px] font-sans text-lg font-semibold text-trax-burgundy underline underline-offset-4"
          >
            Or call {PHONE_DISPLAY}
          </a>
        </div>
      </Container>
    </Band>
  );
}

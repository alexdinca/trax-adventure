'use client';
import React, { useEffect } from 'react';
import { useAptabase } from '@aptabase/react';
import { Container } from './ui/Container';
import { Headline, Label } from './ui/Typography';
import { Band } from './ui/Band';
import { ExperienceCard } from './ExperienceCard';
import type { ExperienceCardData } from '@/lib/experiences';

export function ExperiencesClient({ cards }: { cards: ExperienceCardData[] }) {
  const { trackEvent } = useAptabase();

  useEffect(() => {
    trackEvent('experiences_page_visit', { timestamp: new Date().toISOString() });
  }, [trackEvent]);

  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">The Index</Label>
          <Headline className="max-w-3xl">
            TRAX designs experiences, not itineraries.{' '}
            <span className="text-trax-ash block mt-2">Five levels. Each with a role. Each earned.</span>
          </Headline>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {cards.map((card, i) => (
              <li key={card.slug}>
                <ExperienceCard card={card} source="experiences_page" showPreviousDate priority={i < 2} />
              </li>
            ))}
          </ul>
        </Container>
      </Band>
    </>
  );
}

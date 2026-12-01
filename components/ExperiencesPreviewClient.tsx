'use client';
import React from 'react';
import Link from 'next/link';
import { useAptabase } from '@aptabase/react';
import { Container } from './ui/Container';
import { Headline, Body, Label } from './ui/Typography';
import { Band } from './ui/Band';
import { buttonClasses } from './ui/Button';
import { ExperienceCard } from './ExperienceCard';
import type { ExperienceCardData } from '@/lib/experiences';

/** Home preview: the same cards as /experiences, from the same list. */
export function ExperiencesPreviewClient({ cards }: { cards: ExperienceCardData[] }) {
  const { trackEvent } = useAptabase();

  const handleViewAllClick = () => {
    trackEvent('view_all_experiences_click', {
      source: 'experiences_preview',
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <Band tone="paper">
      <Container>
        <div className="mb-10 md:mb-12">
          <Label className="mb-4 block">Open Conditions</Label>
          <Headline className="mb-4 max-w-2xl">
            Terrain leads. <span className="text-trax-burgundy">Riders adapt.</span>
          </Headline>
          <Body>
            Five experiences across Romania. A progression system, not a menu. Small groups, shared responsibility.
          </Body>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-12">
          {cards.map((card) => (
            <li key={card.slug}>
              <ExperienceCard card={card} source="experiences_preview" />
            </li>
          ))}
        </ul>

        <Link href="/experiences" onClick={handleViewAllClick} className={buttonClasses('secondary-dark')}>
          View all experiences
        </Link>
      </Container>
    </Band>
  );
}

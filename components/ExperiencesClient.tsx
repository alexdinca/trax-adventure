'use client';
import React, { useEffect } from 'react';
import { useAptabase } from '@aptabase/react';
import { Container } from './ui/Container';
import { Label } from './ui/Typography';
import { Band } from './ui/Band';
import { ExperienceCard } from './ExperienceCard';
import type { ExperienceCardData } from '@/lib/experiences';
import type { Lang } from '@/lib/i18n';
import { experiencesCopy } from '@/content/i18n/experiences';

export function ExperiencesClient({ cards, lang }: { cards: ExperienceCardData[]; lang: Lang }) {
  const t = experiencesCopy[lang].index;
  const { trackEvent } = useAptabase();

  useEffect(() => {
    trackEvent('experiences_page_visit', { timestamp: new Date().toISOString() });
  }, [trackEvent]);

  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">{t.label}</Label>
          <h1 className="font-sans font-semibold text-[34px] md:text-[52px] leading-[1.1] max-w-3xl">
            {t.title}{' '}
            <span className="text-trax-ash block mt-2">{t.subtitle}</span>
          </h1>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <h2 className="sr-only">{t.listHeading}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {cards.map((card, i) => (
              <li key={card.slug}>
                <ExperienceCard card={card} source="experiences_page" priority={i < 2} lang={lang} />
              </li>
            ))}
          </ul>
        </Container>
      </Band>
    </>
  );
}

'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useAptabase } from '@aptabase/react';
import { Container } from '../ui/Container';
import { Band } from '../ui/Band';
import { FactGrid } from '../ui/FactGrid';
import { LevelBadge } from '../ui/LevelBadge';
import { Headline, Body, Label } from '../ui/Typography';
import { buttonClasses } from '../ui/Button';
import type { ExperienceCardData } from '@/lib/experiences';
import type { Lang } from '@/lib/i18n';
import { lp } from '@/lib/i18n';
import { homeCopy } from '@/content/i18n/home';

/**
 * Home "Next ride" band (docs/design-refresh-plan.md §8.2): the nearest dated
 * upcoming experience as one large card with its facts. When nothing is dated,
 * it points to the calendar instead.
 */

interface Props {
  ride?: { card: ExperienceCardData; location: string; length: string };
  lang: Lang;
}

export function NextRide({ ride, lang }: Props) {
  const t = homeCopy[lang].next;
  const { trackEvent } = useAptabase();

  if (!ride) {
    return (
      <Band tone="paper" className="!pb-0">
        <Container>
          <Label className="mb-4 block">{t.label}</Label>
          <Headline className="mb-4">{t.noneTitle}</Headline>
          <Body className="mb-8">{t.noneBody}</Body>
          <Link
            href="/calendar"
            onClick={() => trackEvent('calendar_link_click', { source: 'home_next_ride', timestamp: new Date().toISOString() })}
            className={buttonClasses('secondary-dark')}
          >
            {t.seeCalendar}
          </Link>
        </Container>
      </Band>
    );
  }

  const { card, location, length } = ride;
  return (
    <Band tone="paper" className="!pb-0">
      <Container>
        <Label className="mb-4 block">{t.label}</Label>
        <Link
          href={lp(lang, card.href)}
          onClick={() => trackEvent('experience_card_click', { experience: card.analyticsId, source: 'home_next_ride', timestamp: new Date().toISOString() })}
          className="group grid grid-cols-1 lg:grid-cols-2 bg-trax-paper border border-trax-ink/15 hover:border-trax-ink/60 transition-colors"
        >
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <Image src={card.photo} alt={card.photoAlt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" style={card.photoPosition ? { objectPosition: card.photoPosition } : undefined} />
          </div>
          <div className="p-6 md:p-10 flex flex-col">
            <h2 className="font-sans font-semibold text-[30px] md:text-[44px] leading-tight">{card.name}</h2>
            <p className="font-sans text-xl md:text-2xl font-semibold mt-2">{card.dateLabel}</p>
            <Body className="mt-4">{card.oneLine}</Body>
            <FactGrid
              className="mt-8 !grid-cols-2"
              items={[
                { label: t.where, value: location },
                { label: t.length, value: length },
                ...(card.difficulty ? [{ label: t.level, value: <LevelBadge level={card.difficulty} lang={lang} className="!text-[22px]" /> }] : []),
              ]}
            />
            <span className="mt-8 flex items-center justify-between min-h-[48px] border-t border-trax-ink/15 pt-1 font-sans text-lg font-semibold text-trax-burgundy group-hover:underline underline-offset-4">
              {lang === 'ro' ? 'Vezi detalii' : 'See details'} <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      </Container>
    </Band>
  );
}

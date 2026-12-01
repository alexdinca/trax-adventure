'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAptabase } from '@aptabase/react';
import { LevelBadge } from './ui/LevelBadge';
import type { ExperienceCardData } from '@/lib/experiences';
import { lp, type Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';

/**
 * One experience as a card (docs/design-refresh-plan.md §7.4). The whole card is
 * one link. Photo on top at full strength (4:3), name, date, one sentence, the
 * level marker, then the "See details" row. Built for paper bands (ink text).
 */

interface Props {
  card: ExperienceCardData;
  /** Analytics source, unchanged from the old cards. */
  source: 'experiences_page' | 'experiences_preview';
  /** For the first cards on a page. */
  priority?: boolean;
  lang?: Lang;
}

export function ExperienceCard({ card, source, priority = false, lang = 'en' }: Props) {
  const t = ui[lang].card;
  const { trackEvent } = useAptabase();
  const onClick = () =>
    trackEvent('experience_card_click', {
      // The old home preview derived the id from the name ("the_long_way_in"),
      // the old /experiences page used fixed ids ("long_way_in"). Both kept, so
      // each analytics series continues unbroken.
      experience: source === 'experiences_preview' ? card.name.toLowerCase().replace(/ /g, '_') : card.analyticsId,
      source,
      timestamp: new Date().toISOString(),
    });

  return (
    <Link
      href={lp(lang, card.href)}
      onClick={onClick}
      className="group flex flex-col h-full bg-trax-paper text-trax-ink border border-trax-ink/15 hover:border-trax-ink/60 transition-colors"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-trax-ink/10">
        <Image
          src={card.photo}
          alt={card.photoAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
          style={card.photoPosition ? { objectPosition: card.photoPosition } : undefined}
        />
      </div>

      <div className="flex flex-col flex-1 p-5 md:p-6">
        <h3 className="font-sans text-[24px] md:text-[26px] font-semibold leading-tight">{card.name}</h3>

        {/* The experience, not one edition: no Postponed / Past edition tag
            (Alex, 1 Dec 2026). A date only when an edition is coming up. */}
        <p className="mt-3 font-sans text-lg text-trax-ink">{card.whenLabel}</p>

        <p className="font-body text-lg leading-[1.6] mt-3 text-trax-ink">{card.oneLine}</p>

        {card.difficulty && <LevelBadge level={card.difficulty} lang={lang} className="mt-4" />}

        <span className="mt-auto pt-5">
          <span className="flex items-center justify-between min-h-[48px] border-t border-trax-ink/15 pt-1 font-sans text-lg font-semibold text-trax-burgundy group-hover:underline underline-offset-4">
            {t.seeDetails}
            <span aria-hidden="true">→</span>
          </span>
        </span>
      </div>
    </Link>
  );
}

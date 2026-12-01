import React from 'react';
import Image from 'next/image';
import { Container } from './ui/Container';
import { Label } from './ui/Typography';

/**
 * Experience page hero (docs/design-refresh-plan.md §8.1): full-strength photo,
 * name, one plain sentence that says what the ride is, the date in large type,
 * and the old tagline as a secondary line. Shade only behind the text.
 * `id="experience-hero"` is what the phone join bar watches.
 */

interface Props {
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  kicker: string;
  name: string;
  plain: string;
  date: string;
  /** e.g. "Past edition" or "Postponed", shown as a tag before the date. */
  dateTag?: string;
  /** Solid ochre tag (postponed) instead of the outline (past edition). */
  dateTagSolid?: boolean;
  tagline?: string;
}

export function ExperienceHero({ photo, photoAlt, photoPosition, kicker, name, plain, date, dateTag, dateTagSolid = false, tagline }: Props) {
  return (
    <section id="experience-hero" className="relative w-full min-h-[60vh] md:min-h-[72vh] flex flex-col justify-end pt-24 pb-12 md:pb-16 text-trax-bone">
      <div className="absolute inset-0 z-0">
        <Image
          src={photo}
          alt={photoAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={photoPosition ? { objectPosition: photoPosition } : undefined}
        />
        {/* On phones the text block fills most of the hero, so the shade runs its full height. */}
        <div className="absolute inset-x-0 bottom-0 h-full md:h-[75%] bg-gradient-to-t from-trax-ink via-trax-ink/85 to-trax-ink/0" />
      </div>
      <Container className="relative z-10">
        <Label className="mb-3 block">{kicker}</Label>
        <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.05] tracking-normal">{name}</h1>
        <p className="font-body text-lg md:text-xl leading-snug mt-3 max-w-[40ch]">{plain}</p>
        <p className="flex flex-wrap items-center gap-3 mt-5 font-sans font-semibold text-[24px] md:text-[30px] leading-tight">
          {dateTag && (
            <span
              className={`inline-block border-2 text-[15px] md:text-base font-semibold px-2 py-0.5 ${
                dateTagSolid ? 'bg-trax-ochre border-trax-ochre text-trax-ink' : 'border-trax-bone'}`}
            >
              {dateTag}
            </span>
          )}
          <span>{date}</span>
        </p>
        {tagline && <p className="font-body text-lg text-trax-ash mt-4">{tagline}</p>}
      </Container>
    </section>
  );
}

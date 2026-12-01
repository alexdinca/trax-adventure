import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { BulletList } from '@/components/ui/BulletList';
import { buttonClasses } from '@/components/ui/Button';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { HomeHeroActions } from '@/components/home/HomeHeroActions';
import { NextRide } from '@/components/home/NextRide';
import { ExperiencesPreviewClient } from '@/components/ExperiencesPreviewClient';
import { experienceCards, nextRide } from '@/lib/experiences';
import { lp, rich, pageMetadata, type Lang } from '@/lib/i18n';
import { homeCopy } from '@/content/i18n/home';

// The experience cards and the next ride depend on today's date, so rebuild daily.
export const revalidate = 86400;

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = homeCopy[params.lang].meta;
  return pageMetadata(params.lang, '/', { title: t.title, description: t.description });
}

/**
 * Home (docs/design-refresh-plan.md §8.2): hero, next ride, all rides, three
 * task tiles, Why TRAX, the collective. The Why TRAX band regroups the old
 * Manifesto, What We Create, Who and Ethos sections. That copy exists only
 * here, not on /manifesto or /about, so none of it is cut.
 */
export default function HomePage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  return (
    <main>
      <Hero lang={lang} />
      <NextRide ride={nextRide(lang)} lang={lang} />
      <ExperiencesPreviewClient cards={experienceCards(lang)} lang={lang} />
      <Tiles lang={lang} />
      <WhyTrax lang={lang} />
      <Collective lang={lang} />
    </main>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const t = homeCopy[lang].hero;
  return (
    <section className="relative w-full min-h-[85vh] md:min-h-[90vh] flex flex-col justify-end md:justify-center pt-24 pb-12 md:py-24 text-trax-bone">
      <div className="absolute inset-0 z-0">
        <Image src="/assets/hero-bg.jpg" alt={t.photoAlt} fill priority className="object-cover object-[72%_center] md:object-center" sizes="100vw" />
        {/* Shade only behind the text: from the bottom on phones, from the left on desktop. */}
        <div className="absolute inset-0 bg-gradient-to-t from-trax-ink via-trax-ink/80 to-trax-ink/10 md:bg-gradient-to-r md:from-trax-ink/90 md:via-trax-ink/50 md:to-transparent" />
      </div>

      <Container className="relative z-10">
        <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] tracking-normal max-w-4xl">
          {t.title} <br />
          <span className="text-trax-ochre">{t.titleAccent}</span>
        </h1>
        <p className="font-body text-xl md:text-2xl leading-snug mt-6 max-w-[34ch]">{t.plain}</p>
        <div className="mt-8">
          <HomeHeroActions lang={lang} />
        </div>
        <Label className="mt-8 block">{t.est}</Label>
      </Container>
    </section>
  );
}

function Tiles({ lang }: { lang: Lang }) {
  const t = homeCopy[lang].tiles;
  const tiles = [
    { title: t.findRide, href: lp(lang, '/experiences') },
    { title: t.calendar, href: '/calendar' },
    { title: t.fieldNotes, href: lp(lang, '/field-notes') },
  ];
  return (
    <Band tone="bone">
      <Container>
        <h2 className="sr-only">{t.heading}</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {tiles.map((tile) => (
            <li key={tile.href}>
              <Link
                href={tile.href}
                className="flex items-center justify-between min-h-[88px] md:min-h-[120px] px-6 bg-trax-ink text-trax-bone hover:bg-trax-burgundy transition-colors"
              >
                <span className="font-sans font-semibold text-[22px] md:text-[26px]">{tile.title}</span>
                <span aria-hidden="true" className="text-[26px]">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Band>
  );
}

function WhyTrax({ lang }: { lang: Lang }) {
  const t = homeCopy[lang].why;
  return (
    <Band tone="ink">
      <Container>
        {/* Why TRAX exists */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-7">
            <Label className="mb-4 block">{t.label}</Label>
            <Headline className="mb-6">{t.title}</Headline>
            {t.paras.map((p, i) => (
              <Body key={i} className={i < t.paras.length - 1 ? 'mb-5' : ''}>{p}</Body>
            ))}
          </div>
          <Image src="/assets/conditions.jpg" alt={t.photoAlt} width={600} height={800} sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5 w-full h-[420px] md:h-[560px] object-cover" />
        </div>

        {/* What we create */}
        <div className="mt-16 md:mt-24">
          <Label className="mb-4 block">{t.createLabel}</Label>
          <Headline className="mb-8">{t.createTitle}</Headline>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.create.map((c) => (
              <div key={c.title} className="border-t-2 border-trax-ochre pt-5">
                <SubHeadline className="!mb-3">{c.title}</SubHeadline>
                <Body className="mb-3">{c.body}</Body>
                <Body>{rich(`**${c.line}**`)}</Body>
              </div>
            ))}
          </div>
        </div>

        {/* Who it is for / who we are not */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mt-16 md:mt-24">
          <div>
            <Label className="mb-4 block">{t.forLabel}</Label>
            <Headline className="mb-6">{t.forTitle}</Headline>
            <BulletList items={t.forItems} />
            <Body className="mt-6">{t.forNote}</Body>
          </div>
          <div>
            <Headline className="mb-6 md:mt-10">{t.notTitle}</Headline>
            <BulletList items={t.notItems} />
            <Body className="mt-6">{rich(t.notNote)}</Body>
          </div>
        </div>

        {/* Ethos */}
        <div className="mt-16 md:mt-24">
          <Label className="mb-6 block">{t.ethosLabel}</Label>
          <ul className="space-y-2 md:space-y-3">
            {t.ethos.map((v) => (
              <li key={v.first} className="font-sans text-[28px] md:text-[44px] font-semibold leading-tight">
                {v.first} <span className="text-trax-ochre font-normal">{t.over}</span> <span className="text-trax-ash font-normal">{v.last}</span>
              </li>
            ))}
          </ul>
          <Body className="mt-6">{t.ethosNote}</Body>
        </div>

        <Link href={lp(lang, '/manifesto')} className={`${buttonClasses('secondary')} mt-12`}>
          {t.readManifesto}
        </Link>
      </Container>
    </Band>
  );
}

function Collective({ lang }: { lang: Lang }) {
  const t = homeCopy[lang].collective;
  return (
    <Band tone="paper">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <Label className="mb-4 block">{t.label}</Label>
            <Headline className="mb-6">{t.title}</Headline>
            {t.paras.map((p, i) => (
              <Body key={i} className="mb-5">{p}</Body>
            ))}
            <p className="font-sans text-xl md:text-2xl font-semibold mt-6">{t.line}</p>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Label className="mb-4 block">{t.founderLabel}</Label>
            <div className="flex items-center gap-5 mb-6">
              <Image src="/assets/alex.jpg" alt={t.founderAlt} width={96} height={96} className="w-24 h-24 object-cover" />
              <div>
                <p className="font-sans text-xl font-semibold">@AlexOnTRAX</p>
                <p className="font-sans text-lg">{t.founderRole}</p>
              </div>
            </div>
            {t.founder.map((p, i) => (
              <Body key={i} className={i < t.founder.length - 1 ? 'mb-5' : ''}>{p}</Body>
            ))}
          </div>
        </div>
      </Container>
    </Band>
  );
}

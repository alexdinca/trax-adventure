import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { LevelBadge } from '@/components/ui/LevelBadge';
import { BulletList } from '@/components/ui/BulletList';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { ExperienceHero } from '@/components/ExperienceHero';
import { HowToJoin } from '@/components/HowToJoin';
import { StickyJoinBar } from '@/components/StickyJoinBar';
import { whatsappLink } from '@/lib/whatsapp';
import { experienceDate } from '@/lib/experiences';
import { pageMetadata, type Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';
import { longWayInCopy } from '@/content/i18n/long-way-in';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = longWayInCopy[params.lang].meta;
  return pageMetadata(params.lang, '/long-way-in', t);
}

export const revalidate = 86400;

const JOIN_HREF = whatsappLink('Salut,\nVreau să mă alătur experienței The Long Way In.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'the_long_way_in_page';

/**
 * Experience template (docs/design-refresh-plan.md §8.1). Copy in content/i18n.
 * No day-by-day block: the page has no per-day facts and there is no GPX for
 * this route yet.
 */
export default function LongWayInPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = longWayInCopy[lang];
  const f = t.facts;
  const when = experienceDate('long-way-in', lang);

  return (
    <div className="relative">
      <ExperienceHero
        photo="/assets/trax landscape.png"
        photoAlt={t.hero.photoAlt}
        kicker={t.hero.kicker}
        name="The Long Way In"
        plain={t.hero.plain}
        date={when.date}
        dateTag={when.tag}
        dateTagSolid={when.status === 'postponed'}
        tagline={t.hero.tagline}
      />

      <Band tone="paper">
        <Container>
          <h2 className="sr-only">{ui[lang].details}</h2>
          <FactGrid
            items={[
              { ...f.where, wide: true },
              f.length,
              { label: f.level.label, value: <LevelBadge level="hard" lang={lang} className="!text-[22px] md:!text-[26px]" />, note: f.level.note },
              { ...f.sleeping, wide: true },
              f.bike,
              f.group,
              f.support,
              f.language,
            ]}
          />
        </Container>
      </Band>

      <Band tone="paper" className="!pt-0">
        <Container>
          <Label className="mb-4 block">{t.what.label}</Label>
          <Headline className="mb-6">{t.what.title}</Headline>
          {t.what.paras.map((p, i) => (
            <Body key={i} className={i < t.what.paras.length - 1 ? 'mb-5' : ''}>{p}</Body>
          ))}

          <div className="mt-16 md:mt-24">
            <Headline className="mb-6">{t.what.routeTitle}</Headline>
            {t.what.route.map((p, i) => (
              <Body key={i} className="mb-5">{p}</Body>
            ))}
            <Body className="mb-8"><span className="font-semibold">{t.what.terrainLabel}</span> {t.what.terrain}</Body>
            <div className="border-l-4 border-trax-ink pl-5 max-w-[62ch]">
              <Label className="block">{t.what.noteLabel}</Label>
              <Body className="mt-1">{t.what.note}</Body>
            </div>
          </div>

          <div className="mt-16 md:mt-24">
            <Headline className="mb-8">{t.what.daysTitle}</Headline>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.what.days.map((item) => (
                <div key={item.label} className="border-t-2 border-trax-ink pt-5">
                  <SubHeadline className="!mb-3">{item.label}</SubHeadline>
                  <Body>{item.text}</Body>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Band>

      <Band tone="ink">
        <Container>
          <Headline className="mb-10">{t.who.title}</Headline>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <SubHeadline>{t.who.forTitle}</SubHeadline>
              <BulletList items={t.who.forItems} />
            </div>
            <div>
              <SubHeadline>{t.who.notTitle}</SubHeadline>
              <BulletList items={t.who.notItems} />
            </div>
          </div>

          <div className="mt-16 md:mt-20">
            <Headline className="mb-6">{t.who.togetherTitle}</Headline>
            {t.who.together.map((p, i) => (
              <Body key={i} className={i < t.who.together.length - 1 ? 'mb-5' : ''}>{p}</Body>
            ))}
          </div>

          <p className="mt-16 md:mt-20 font-sans text-[22px] md:text-[26px] font-semibold leading-snug max-w-[40ch]">
            {t.who.closing[0]}
            <br />
            {t.who.closing[1]}
          </p>
        </Container>
      </Band>

      <HowToJoin
        lang={lang}
        label={t.join.label}
        source={JOIN_SOURCE}
        href={JOIN_HREF}
        intro={t.join.intro.map((p, i) => <Body key={i}>{p}</Body>)}
      />

      <StickyJoinBar name="The Long Way In" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} />
    </div>
  );
}

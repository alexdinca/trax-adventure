import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { DayBlock } from '@/components/ui/DayBlock';
import { LevelBadge } from '@/components/ui/LevelBadge';
import { BulletList } from '@/components/ui/BulletList';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { ExperienceHero } from '@/components/ExperienceHero';
import { HowToJoin } from '@/components/HowToJoin';
import { StickyJoinBar } from '@/components/StickyJoinBar';
import { whatsappLink } from '@/lib/whatsapp';
import { experienceDate } from '@/lib/experiences';
import { pageMetadata, rich, type Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';
import { outThereCopy } from '@/content/i18n/out-there';

const PHOTO = '/assets/out-there/bliss-there.jpg';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = outThereCopy[params.lang].meta;
  return pageMetadata(params.lang, '/out-there', { title: t.title, description: t.description, image: PHOTO });
}

// The hero marks a past edition by today's date, so rebuild daily.
export const revalidate = 86400;

const JOIN_HREF = whatsappLink('Salut,\nVreau să mă alătur experienței Out There.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'out_there_page';
const JOIN_EVENT = 'access_request_click';
/** Approximate per-day distances from public/assets/gpx/trax-out-there-day{1,2,3}.gpx. */
const DAY_KM = [224, 135, 93];

/** Experience template (docs/design-refresh-plan.md §8.1). Copy in content/i18n. */
export default function OutTherePage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = outThereCopy[lang];
  const f = t.facts;
  const when = experienceDate('out-there', lang);

  return (
    <div className="relative">
      <ExperienceHero
        photo={PHOTO}
        photoAlt={t.hero.photoAlt}
        kicker={t.hero.kicker}
        name="Out There"
        plain={t.hero.plain}
        date={when.date}
        tagline={t.hero.tagline}
      />

      <Band tone="paper">
        <Container>
          <h2 className="sr-only">{ui[lang].details}</h2>
          <FactGrid
            items={[
              // The When fact only while a dated edition is coming up.
              ...(when.upcoming ? [f.when] : []),
              f.where,
              f.length,
              { label: f.level.label, value: <LevelBadge level="medium" lang={lang} className="!text-[22px] md:!text-[26px]" />, note: f.level.note },
              f.sleeping,
              f.terrain,
              f.group,
            ]}
          />
        </Container>
      </Band>

      <Band tone="paper" className="!pt-0">
        <Container>
          <Label className="mb-4 block">{t.what.label}</Label>
          <Headline className="mb-8">{t.what.title}</Headline>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.what.pillars.map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-trax-ink pt-5">
                <SubHeadline className="!mb-3">{pillar.title}</SubHeadline>
                <Body>{pillar.body}</Body>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start mt-16 md:mt-24">
            <div>
              <Label className="mb-4 block">{t.what.whyLabel}</Label>
              <Headline className="mb-6">{t.what.whyTitle}</Headline>
              {t.what.why.map((p, i) => (
                <Body key={i} className={i < t.what.why.length - 1 ? 'mb-5' : ''}>{rich(p)}</Body>
              ))}
            </div>
            <Image src="/assets/out-there/out-there.jpg" alt={t.what.photoAlt} width={600} height={750} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>
        </Container>
      </Band>

      <Band tone="paper" className="!pt-0">
        <Container>
          <Label className="mb-4 block">{t.days.label}</Label>
          <Headline className="mb-10">{t.days.title}</Headline>
          <DayBlock lang={lang} days={t.days.items.map((d, i) => ({ ...d, km: DAY_KM[i] }))} />

          <div className="mt-16 md:mt-24 max-w-[62ch]">
            <Label className="mb-4 block">{t.days.nightLabel}</Label>
            <Headline className="mb-6">{t.days.nightTitle}</Headline>
            {t.days.night.map((p, i) => (
              <Body key={i} className="mb-5">{rich(p)}</Body>
            ))}
            <Body className="border-l-4 border-trax-ink pl-5">{t.days.nightQuote}</Body>
          </div>
        </Container>
      </Band>

      <Band tone="ink">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <Label className="mb-4 block">{t.who.label}</Label>
              <Headline className="mb-6">{t.who.title}</Headline>
              <Body className="mb-5">{t.who.intro}</Body>
              <Body className="mb-4">{t.who.forLead}</Body>
              <BulletList items={t.who.items} />
              <Body className="mt-6">{rich(t.who.note)}</Body>
            </div>
            <div>
              <SubHeadline className="md:mt-12">{t.who.notTitle}</SubHeadline>
              <BulletList items={t.who.notItems} />
            </div>
          </div>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <Label className="mb-4 block">{t.bring.label}</Label>
          <Headline className="mb-6">{t.bring.title}</Headline>
          {t.bring.paras.map((p, i) => (
            <Body key={i} className={i === 0 ? 'mb-5' : ''}>{rich(p)}</Body>
          ))}
        </Container>
      </Band>

      <Band tone="ink">
        <Container>
          <h2 className="sr-only">{ui[lang].photos}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Image src="/assets/out-there/on-there.jpg" alt={t.photos.a} width={600} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
            <Image src="/assets/out-there/up-there.jpg" alt={t.photos.b} width={600} height={750} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>
        </Container>
      </Band>

      <HowToJoin
        lang={lang}
        label={t.join.label}
        source={JOIN_SOURCE}
        eventName={JOIN_EVENT}
        href={JOIN_HREF}
        intro={t.join.intro.map((p, i) => <Body key={i}>{p}</Body>)}
      />

      <StickyJoinBar name="Out There" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} eventName={JOIN_EVENT} />
    </div>
  );
}

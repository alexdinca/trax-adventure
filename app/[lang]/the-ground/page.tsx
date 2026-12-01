import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { BulletList } from '@/components/ui/BulletList';
import { LevelBadge } from '@/components/ui/LevelBadge';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { ExperienceHero } from '@/components/ExperienceHero';
import { HowToJoin } from '@/components/HowToJoin';
import { StickyJoinBar } from '@/components/StickyJoinBar';
import { whatsappLink } from '@/lib/whatsapp';
import { experienceDate } from '@/lib/experiences';
import { pageMetadata, rich, type Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';
import { theGroundCopy } from '@/content/i18n/the-ground';

const PHOTO = '/assets/the-ground/IMG_3217.jpg';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = theGroundCopy[params.lang].meta;
  return pageMetadata(params.lang, '/the-ground', { title: t.title, description: t.description, image: PHOTO });
}

// The hero marks a past edition by today's date, so rebuild daily.
export const revalidate = 86400;

const JOIN_HREF = whatsappLink('Salut,\nVreau să particip la următorul The Ground.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'the_ground_page';

/**
 * Experience template (docs/design-refresh-plan.md §8.1): hero, facts, what it
 * is, who it is for, what to bring, photos, how to join. Copy in content/i18n.
 */
export default function TheGroundPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = theGroundCopy[lang];
  const when = experienceDate('the-ground', lang);

  return (
    <div className="relative">
      <ExperienceHero
        photo={PHOTO}
        photoAlt={t.hero.photoAlt}
        kicker={t.hero.kicker}
        name="The Ground"
        plain={t.hero.plain}
        date={when.date}
        tagline={t.hero.tagline}
      />

      <Band tone="paper">
        <Container>
          <h2 className="sr-only">{ui[lang].details}</h2>
          {/* Level: Easy (Alex, 1 Dec 2026). The value is the badge; the copy gives the note.
              The When fact (index 0) only while a dated edition is coming up. */}
          <FactGrid
            items={t.facts
              .map((f, i) => (i === 3 ? { ...f, value: <LevelBadge level="easy" lang={lang} className="!text-[22px] md:!text-[26px]" /> } : f))
              .filter((_, i) => i !== 0 || when.upcoming)}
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
            <Image
              src="/assets/the-ground/track.jpg"
              alt={t.what.trackAlt}
              width={600}
              height={800}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full h-[420px] md:h-[600px] object-cover"
            />
          </div>

          <div className="mt-16 md:mt-24">
            <Label className="mb-4 block">{t.what.returnLabel}</Label>
            <Headline className="mb-6">{t.what.returnTitle}</Headline>
            {t.what.return.map((p, i) => (
              <Body key={i} className={i === 0 ? 'mb-5' : ''}>{rich(p)}</Body>
            ))}
          </div>
        </Container>
      </Band>

      <Band tone="ink">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <Label className="mb-4 block">{t.who.label}</Label>
              <Headline className="mb-6">{t.who.title}</Headline>
              {t.who.paras.map((p, i) => (
                <Body key={i} className={i === 0 ? 'mb-5' : ''}>{rich(p)}</Body>
              ))}
            </div>
            <div>
              <SubHeadline className="md:mt-12">{t.who.notTitle}</SubHeadline>
              <BulletList items={t.who.notItems} />
              <Body className="mt-6">{t.who.notNote}</Body>
            </div>
          </div>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <Label className="mb-4 block">{t.bring.label}</Label>
          <Headline className="mb-6">{t.bring.title}</Headline>
          <BulletList items={t.bring.items} />
          <Body className="mt-6">{t.bring.note}</Body>

          {/* The circuit's own fee, worded exactly as before. Not a TRAX price,
              and deliberately not in the fact grid (plan §7.2). */}
          <div className="mt-10 border-t border-trax-ink/20 pt-5 max-w-md">
            <Label className="block">{t.bring.accessLabel}</Label>
            <p className="font-sans text-xl font-semibold mt-1">{t.bring.accessValue}</p>
            <p className="font-body text-base text-trax-stone mt-1">{t.bring.accessNote}</p>
          </div>
        </Container>
      </Band>

      <Band tone="ink">
        <Container>
          <h2 className="sr-only">{ui[lang].photos}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Image src="/assets/the-ground/IMG_2823.jpg" alt={t.photos.a} width={600} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
            <Image src={PHOTO} alt={t.photos.b} width={600} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>
        </Container>
      </Band>

      <HowToJoin
        lang={lang}
        label={t.join.label}
        source={JOIN_SOURCE}
        href={JOIN_HREF}
        intro={t.join.intro.map((p, i) => <Body key={i}>{p}</Body>)}
      />

      <StickyJoinBar name="The Ground" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} />
    </div>
  );
}

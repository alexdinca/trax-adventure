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
import { dobrogeaCopy } from '@/content/i18n/dobrogea-calling';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = dobrogeaCopy[params.lang].meta;
  return pageMetadata(params.lang, '/dobrogea-calling', t);
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Dobrogea Calling',
  description: '~738km exploration of ancient Dobrogean terrain. 3 days of shared effort across quiet wilderness. No tour guides, no performance metrics. An exploration, not an event.',
  startDate: '2026-05-01',
  endDate: '2026-05-03',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: { '@type': 'Place', name: 'Dobrogea, Romania', address: { '@type': 'PostalAddress', addressCountry: 'RO', addressRegion: 'Dobrogea' } },
  organizer: { '@type': 'Organization', name: 'TRAX', url: 'https://ridetrax.eu' },
  image: 'https://ridetrax.eu/android-chrome-512x512.png',
  url: 'https://ridetrax.eu/dobrogea-calling',
};

export const revalidate = 86400;

// Same message and source as the old DobrogeaCallingCTA box.
const JOIN_HREF = whatsappLink('Salut,\nVreau să mă alătur experienței din Dobrogea.\nÎmi dai te rog mai multe detalii?');
const JOIN_SOURCE = 'dobrogea_calling_page';

/** Experience template (docs/design-refresh-plan.md §8.1). Copy in content/i18n. */
export default function DobrogeaCallingPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = dobrogeaCopy[lang];
  const when = experienceDate('dobrogea-calling', lang);

  return (
    <div className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <ExperienceHero
        photo="/assets/dobrogea/dobrogea.jpg"
        photoAlt={t.hero.photoAlt}
        kicker={t.hero.kicker}
        name="Dobrogea Calling"
        plain={t.hero.plain}
        date={when.date}
        tagline={t.hero.tagline}
      />

      {/* Per-day distances are from the three GPX tracks in public/assets/gpx. */}
      <Band tone="paper">
        <Container>
          <h2 className="sr-only">{ui[lang].details}</h2>
          {/* Level: Easy (Alex, 1 Dec 2026). */}
          <FactGrid
            items={[
              // The When fact (index 0) only while a dated edition is coming up.
              ...t.facts.slice(0, 3).filter((_, i) => i !== 0 || when.upcoming),
              { label: t.levelLabel, value: <LevelBadge level="easy" lang={lang} className="!text-[22px] md:!text-[26px]" /> },
              ...t.facts.slice(3),
            ]}
          />
        </Container>
      </Band>

      <Band tone="paper" className="!pt-0">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <Label className="mb-4 block">{t.what.whyLabel}</Label>
              <Headline className="mb-6">{t.what.whyTitle}</Headline>
              {t.what.why.map((p, i) => (
                <Body key={i} className={i < t.what.why.length - 1 ? 'mb-5' : ''}>{rich(p)}</Body>
              ))}
            </div>
            <Image src="/assets/dobrogea/dobrogeav.jpg" alt={t.what.photoAlt} width={600} height={600} sizes="(min-width: 768px) 50vw, 100vw" className="w-full h-[420px] md:h-[600px] object-cover" />
          </div>

          <div className="mt-16 md:mt-24">
            <Headline className="mb-8">{t.what.isTitle}</Headline>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.what.pillars.map((pillar) => (
                <div key={pillar.title} className="border-t-2 border-trax-ink pt-5">
                  <SubHeadline className="!mb-3">{pillar.title}</SubHeadline>
                  <Body>{pillar.body}</Body>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 md:mt-24">
            <Label className="mb-4 block">{t.what.rhythmLabel}</Label>
            <Headline className="mb-8">{t.what.rhythmTitle}</Headline>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.what.rhythm.map((r) => (
                <div key={r.title} className="border-t-2 border-trax-ink pt-5">
                  <SubHeadline className="!mb-3">{r.title}</SubHeadline>
                  <Body>{r.body}</Body>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Band>

      <Band tone="ink">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <Label className="mb-4 block">{t.who.label}</Label>
              <Headline className="mb-6">{t.who.title}</Headline>
              <BulletList items={t.who.items} />
              <Body className="mt-6">{rich(t.who.note)}</Body>
            </div>
            <div>
              <SubHeadline className="md:mt-12">{t.who.notTitle}</SubHeadline>
              <BulletList items={t.who.notItems} />
              <Body className="mt-6">{t.who.notNote}</Body>
            </div>
          </div>
        </Container>
      </Band>

      <Band tone="ink" className="!pt-0">
        <Container>
          <h2 className="sr-only">{ui[lang].photos}</h2>
          <Image src="/assets/dobrogea/iacob.jpg" alt={t.photoAlt} width={1200} height={1400} sizes="(min-width: 1200px) 1100px, 100vw" className="w-full h-[420px] md:h-[640px] object-cover" />
        </Container>
      </Band>

      <HowToJoin lang={lang} label={t.join.label} source={JOIN_SOURCE} href={JOIN_HREF} intro={<Body>{t.join.intro}</Body>} />

      <StickyJoinBar name="Dobrogea Calling" date={when.date} href={JOIN_HREF} source={JOIN_SOURCE} />
    </div>
  );
}

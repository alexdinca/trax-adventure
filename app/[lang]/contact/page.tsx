import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { WhatsAppCTA } from '@/components/WhatsAppCTA';
import { whatsappLink } from '@/lib/whatsapp';
import { pageMetadata, rich, type Lang } from '@/lib/i18n';
import { readingCopy } from '@/content/i18n/reading';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  return pageMetadata(params.lang, '/contact', readingCopy[params.lang].contact.meta);
}

const CHANNELS = [
  { label: 'Instagram', href: 'https://www.instagram.com/ridetrax' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ridetrax' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1DeGDZW2sc/' },
];

/** Reading page (docs/design-refresh-plan.md §8.3): ink title band, paper reading column. */
export default function ContactPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = readingCopy[lang].contact;

  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">{t.label}</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] max-w-3xl">
            {t.title} <span className="text-trax-ochre">{t.titleAccent}</span>
          </h1>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <Headline className="mb-6">{t.waTitle}</Headline>
              <Body className="mb-5">{t.wa}</Body>
              <p className="mb-5">
                <a href="tel:+40721766484" className="inline-flex items-center min-h-[48px] font-sans text-[24px] font-semibold text-trax-ink underline underline-offset-4">
                  +40 721 766 484
                </a>
              </p>
              <Body className="mb-8">{t.waNote}</Body>
              <WhatsAppCTA
                label={t.waButton}
                source="contact_page"
                eventName="contact_whatsapp_click"
                href={whatsappLink('Salut,\nAm o întrebare despre TRAX.')}
              />
            </div>

            <div>
              <Headline className="mb-6">{t.elsewhereTitle}</Headline>
              <Body className="mb-6">{t.elsewhere}</Body>
              <ul className="border-t border-trax-ink/20">
                {CHANNELS.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between min-h-[56px] border-b border-trax-ink/20 font-sans text-xl font-semibold text-trax-burgundy hover:underline underline-offset-4"
                    >
                      {c.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>

              <SubHeadline className="mt-12">{t.whereTitle}</SubHeadline>
              <Body>{t.where}</Body>
            </div>
          </div>

          <div className="border-t border-trax-ink/20 pt-12 mt-16">
            <SubHeadline>{t.beforeTitle}</SubHeadline>
            {t.before.map((p, i) => (
              <Body key={i} className={i === 0 ? 'mb-5' : ''}>{rich(p, lang)}</Body>
            ))}
          </div>
        </Container>
      </Band>
    </>
  );
}

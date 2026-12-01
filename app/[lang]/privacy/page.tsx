import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { SubHeadline, Body, Label } from '@/components/ui/Typography';
import { pageMetadata, rich, type Lang } from '@/lib/i18n';
import { privacyCopy } from '@/content/i18n/privacy';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  return pageMetadata(params.lang, '/privacy', privacyCopy[params.lang].meta);
}

/** Reading page (docs/design-refresh-plan.md §8.3). Copy in content/i18n/privacy.ts. */
export default function PrivacyPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = privacyCopy[lang];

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
          <Body>{rich(t.intro, lang)}</Body>
          {t.sections.map((s) => (
            <div key={s.title} className="border-t border-trax-ink/20 pt-10 mt-10">
              <SubHeadline as="h2">{s.title}</SubHeadline>
              {s.paras.map((p, i) => (
                <Body key={i} className={i < s.paras.length - 1 ? 'mb-5' : ''}>{rich(p, lang)}</Body>
              ))}
            </div>
          ))}
        </Container>
      </Band>
    </>
  );
}

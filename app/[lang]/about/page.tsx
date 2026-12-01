import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Headline, SubHeadline, Body, Label } from '@/components/ui/Typography';
import { pageMetadata, rich, type Lang } from '@/lib/i18n';
import { readingCopy } from '@/content/i18n/reading';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  return pageMetadata(params.lang, '/about', readingCopy[params.lang].about.meta);
}

/** Reading page (docs/design-refresh-plan.md §8.3): ink title band, paper reading column. */
export default function AboutPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = readingCopy[lang].about;
  const paras = (list: string[]) =>
    list.map((p, i) => <Body key={i} className={i < list.length - 1 ? 'mb-5' : ''}>{rich(p, lang)}</Body>);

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
              <Headline className="mb-6">{t.whatTitle}</Headline>
              {paras(t.what)}
            </div>
            <div>
              <Headline className="mb-6">{t.howTitle}</Headline>
              {paras(t.how)}
            </div>
          </div>

          <div className="border-t border-trax-ink/20 pt-12 mt-16">
            <SubHeadline>{t.whereTitle}</SubHeadline>
            {paras(t.where)}
          </div>
        </Container>
      </Band>
    </>
  );
}

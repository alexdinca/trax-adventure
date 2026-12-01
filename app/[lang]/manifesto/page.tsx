import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Label } from '@/components/ui/Typography';
import { CopyLinkButton } from '@/components/CopyLinkButton';
import { pageMetadata, type Lang } from '@/lib/i18n';
import { readingCopy } from '@/content/i18n/reading';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  return pageMetadata(params.lang, '/manifesto', readingCopy[params.lang].manifesto.meta);
}

/** Lines of a stanza; the breaks only apply from tablet width up. */
function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br className="hidden md:block" />}
          {i > 0 && ' '}
          {l}
        </React.Fragment>
      ))}
    </>
  );
}

/**
 * Reading page (docs/design-refresh-plan.md §8.3). Set in sentence case
 * instead of letter-spaced capitals, which are slow to read.
 */
export default function ManifestoPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = readingCopy[lang].manifesto;
  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">{t.label}</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] max-w-4xl">
            {t.title}
            <br />
            <span className="text-trax-ochre">{t.titleAccent}</span>
          </h1>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <div className="max-w-[34ch] md:max-w-[44ch] space-y-8 md:space-y-10 font-sans text-[24px] md:text-[34px] leading-[1.35]">
            {t.stanzas.map((s, i) => (
              <p key={i}><Lines lines={s} /></p>
            ))}
            <p className="font-semibold"><Lines lines={t.closing} /></p>
          </div>

          <div className="mt-14 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            <Label>{t.signature}</Label>
            <CopyLinkButton lang={lang} />
          </div>
        </Container>
      </Band>
    </>
  );
}

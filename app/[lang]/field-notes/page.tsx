import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllFieldNotes } from '@/lib/field-notes';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Body, Label } from '@/components/ui/Typography';
import { formatDate, lp, pageMetadata, type Lang } from '@/lib/i18n';
import { fieldNotesCopy } from '@/content/i18n/field-notes';

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  return pageMetadata(params.lang, '/field-notes', fieldNotesCopy[params.lang].meta);
}

/** Field notes index (docs/design-refresh-plan.md §8.3): ink title band, paper list. */
export default function FieldNotesPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = fieldNotesCopy[lang];
  const notes = getAllFieldNotes();

  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">{t.label}</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] max-w-3xl mb-5">{t.title}</h1>
          <Body>
            {t.intro[0]}<br />
            {t.intro[1]}
          </Body>
          {t.languageNote && <Body className="mt-4 text-trax-ash">{t.languageNote}</Body>}
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <ul className="border-t border-trax-ink/20">
            {notes.map((note) => (
              <li key={note.slug} className="border-b border-trax-ink/20">
                <Link href={lp(lang, `/field-notes/${note.slug}`)} className="group flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-12 py-8">
                  <span className="flex-shrink-0 sm:w-40 font-sans text-base font-semibold text-trax-stone pt-1">
                    {formatDate(note.date, lang)}
                  </span>
                  <span className="flex-1 min-w-0 block" lang="en">
                    <span className="block font-sans text-[22px] md:text-[26px] font-semibold leading-snug text-trax-ink group-hover:underline underline-offset-4">
                      {note.title}
                    </span>
                    <span className="block font-body text-lg leading-[1.6] mt-2 max-w-[62ch]">{note.excerpt}</span>
                    {note.location && <span className="block font-sans text-base text-trax-stone mt-2">{note.location}</span>}
                  </span>
                  <span className="inline-flex items-center gap-2 min-h-[44px] font-sans text-lg font-semibold text-trax-burgundy sm:self-center">
                    {t.read} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Band>
    </>
  );
}

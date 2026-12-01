import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getFieldNote, getAllFieldNoteSlugs } from '@/lib/field-notes';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Label } from '@/components/ui/Typography';
import { alternates, formatDate, lp, ROMANIAN_PUBLIC, type Lang } from '@/lib/i18n';
import { fieldNotesCopy } from '@/content/i18n/field-notes';

interface Props {
  params: { slug: string; lang: Lang };
}

export async function generateStaticParams() {
  // The language segment comes from the [lang] layout.
  return getAllFieldNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = params;
  const note = getFieldNote(slug);
  if (!note) return {};
  const alt = alternates(lang, `/field-notes/${slug}`);
  return {
    title: `${note.title} · TRAX Field Notes`,
    description: note.excerpt,
    alternates: alt,
    ...(lang === 'ro' && !ROMANIAN_PUBLIC ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: note.title,
      description: note.excerpt,
      url: alt?.canonical as string,
      ...(note.coverImage ? { images: [{ url: note.coverImage }] } : {}),
    },
  };
}

/**
 * A long read (docs/design-refresh-plan.md §8.3): ink title band, then the text
 * on paper at 18/20px in a 62-character column.
 */
export default async function FieldNotePage({ params }: Props) {
  const { slug, lang } = params;
  const note = getFieldNote(slug);
  if (!note) notFound();
  const t = fieldNotesCopy[lang];

  return (
    <article>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <div className="max-w-[62ch]">
            <Link
              href={lp(lang, '/field-notes')}
              className="inline-flex items-center gap-2 min-h-[48px] font-sans text-lg font-semibold text-trax-ochre underline underline-offset-4 mb-8"
            >
              <span aria-hidden="true">←</span> {t.back}
            </Link>
            <Label className="block mb-4">{formatDate(note.date, lang)}{note.location ? ` · ${note.location}` : ''}</Label>
            {t.languageNote && <p className="font-body text-base text-trax-ash mb-4">{t.languageNote}</p>}
            <h1 lang="en" className="font-sans font-semibold text-[34px] md:text-[52px] leading-[1.1] tracking-normal mb-5">
              {note.title}
            </h1>
            <p lang="en" className="font-body text-lg md:text-xl leading-[1.6]">{note.excerpt}</p>
          </div>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <div className="max-w-[62ch]">
            {note.coverImage && (
              <Image
                src={note.coverImage}
                alt={note.title}
                width={1200}
                height={800}
                className="w-full object-cover mb-10"
                sizes="(max-width: 768px) 100vw, 680px"
                priority
              />
            )}
            <div lang="en" className="font-body text-lg md:text-xl leading-[1.75] whitespace-pre-line">
              {note.content.trim()}
            </div>
          </div>
        </Container>
      </Band>
    </article>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getFieldNote, getAllFieldNoteSlugs } from '@/lib/field-notes';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Label } from '@/components/ui/Typography';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllFieldNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getFieldNote(slug);
  if (!note) return {};
  return {
    title: `${note.title} · TRAX Field Notes`,
    description: note.excerpt,
    alternates: { canonical: `https://ridetrax.eu/field-notes/${slug}` },
    openGraph: {
      title: note.title,
      description: note.excerpt,
      url: `https://ridetrax.eu/field-notes/${slug}`,
      ...(note.coverImage ? { images: [{ url: note.coverImage }] } : {}),
    },
  };
}

/**
 * A long read (docs/design-refresh-plan.md §8.3): ink title band, then the text
 * on paper at 18/20px in a 62-character column.
 */
export default async function FieldNotePage({ params }: Props) {
  const { slug } = await params;
  const note = getFieldNote(slug);
  if (!note) notFound();

  return (
    <article>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <div className="max-w-[62ch]">
            <Link
              href="/field-notes"
              className="inline-flex items-center gap-2 min-h-[48px] font-sans text-lg font-semibold text-trax-ochre underline underline-offset-4 mb-8"
            >
              <span aria-hidden="true">←</span> Field Notes
            </Link>
            <Label className="block mb-4">{note.date}{note.location ? ` · ${note.location}` : ''}</Label>
            <h1 className="font-sans font-semibold text-[34px] md:text-[52px] leading-[1.1] tracking-normal mb-5">
              {note.title}
            </h1>
            <p className="font-body text-lg md:text-xl leading-[1.6]">{note.excerpt}</p>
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
            <div className="font-body text-lg md:text-xl leading-[1.75] whitespace-pre-line">
              {note.content.trim()}
            </div>
          </div>
        </Container>
      </Band>
    </article>
  );
}

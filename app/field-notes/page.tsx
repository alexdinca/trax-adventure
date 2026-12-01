import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllFieldNotes } from '@/lib/field-notes';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Body, Label } from '@/components/ui/Typography';

export const metadata: Metadata = {
  title: 'Field Notes',
  description: 'Writing from TRAX riders. Dispatches from the terrain, accounts of rides, places, and what stays after the experience.',
  alternates: { canonical: 'https://ridetrax.eu/field-notes' },
  openGraph: {
    title: 'Field Notes · TRAX',
    description: 'Writing from TRAX riders. Dispatches from the terrain, accounts of rides, places, and what stays after the experience.',
    url: 'https://ridetrax.eu/field-notes',
  },
};

/** Field notes index (docs/design-refresh-plan.md §8.3): ink title band, paper list. */
export default function FieldNotesPage() {
  const notes = getAllFieldNotes();

  return (
    <>
      <Band tone="ink" className="!pb-10 md:!pb-14">
        <Container>
          <Label className="mb-4 block">Field Notes</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.08] max-w-3xl mb-5">
            Dispatches from the Terrain
          </h1>
          <Body>
            Not reports. Not recaps.<br />
            What stays after the ride.
          </Body>
        </Container>
      </Band>

      <Band tone="paper">
        <Container>
          <ul className="border-t border-trax-ink/20">
            {notes.map((note) => (
              <li key={note.slug} className="border-b border-trax-ink/20">
                <Link
                  href={`/field-notes/${note.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-12 py-8"
                >
                  <span className="flex-shrink-0 sm:w-40 font-sans text-base font-semibold text-trax-stone pt-1">
                    {note.date}
                  </span>
                  <span className="flex-1 min-w-0 block">
                    <span className="block font-sans text-[22px] md:text-[26px] font-semibold leading-snug text-trax-ink group-hover:underline underline-offset-4">
                      {note.title}
                    </span>
                    <span className="block font-body text-lg leading-[1.6] mt-2 max-w-[62ch]">{note.excerpt}</span>
                    {note.location && (
                      <span className="block font-sans text-base text-trax-stone mt-2">{note.location}</span>
                    )}
                    <span className="inline-flex items-center gap-2 min-h-[44px] mt-2 font-sans text-lg font-semibold text-trax-burgundy">
                      Read <span aria-hidden="true">→</span>
                    </span>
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

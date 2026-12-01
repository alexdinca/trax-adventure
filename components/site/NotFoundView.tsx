'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { Label } from '@/components/ui/Typography';
import { langOfPath, lp } from '@/lib/i18n';
import { fieldNotesCopy } from '@/content/i18n/field-notes';

/**
 * Returned with a real HTTP 404 by Next.
 *
 * The recovery links are here for people and for agents alike: something that
 * followed a dead link needs somewhere to go next, and a 404 that offers only
 * a dead end forces a crawler to guess. An agent asking for `text/markdown`
 * gets the same recovery list as markdown instead (see middleware.ts).
 * A not-found page gets no params, so the language comes from the address.
 */
export function NotFoundView() {
  const lang = langOfPath(usePathname() ?? '/');
  const t = fieldNotesCopy[lang].notFound;
  const ELSEWHERE = [
    { href: lp(lang, '/experiences'), label: t.links.experiences },
    { href: '/calendar', label: t.links.calendar },
    { href: lp(lang, '/field-notes'), label: t.links.fieldNotes },
    { href: lp(lang, '/contact'), label: t.links.contact },
  ];

  return (
    <Band tone="ink" className="min-h-[70vh]">
      <Container>
        <Label className="mb-4 block">{t.label}</Label>
        <h1 className="font-sans font-semibold text-[32px] md:text-[48px] leading-tight mb-10 max-w-3xl">{t.title}</h1>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mb-12">
          {ELSEWHERE.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="flex items-center justify-between min-h-[64px] px-5 border-2 border-trax-bone font-sans text-xl font-semibold hover:bg-trax-bone hover:text-trax-ink transition-colors"
              >
                {l.label} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Machine-readable indexes, stated plainly so a crawler that lands
            here can recover without guessing at conventional paths. */}
        <p className="font-sans text-base text-trax-ash">
          <a href="/sitemap.xml" className="inline-flex items-center min-h-[48px] underline underline-offset-4 hover:text-trax-bone">
            sitemap.xml
          </a>
          <span className="mx-3" aria-hidden="true">·</span>
          <a href="/llms.txt" className="inline-flex items-center min-h-[48px] underline underline-offset-4 hover:text-trax-bone">
            llms.txt
          </a>
        </p>
      </Container>
    </Band>
  );
}

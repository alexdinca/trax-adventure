import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Em } from '@/components/ui/Typography';

/**
 * Languages. English is the default and lives at the existing URLs; Romanian
 * lives under /ro. /app, /briefing and /calendar are English-only and are never
 * prefixed.
 *
 * Alex, 1 Dec 2026: English stays the default (TRAX is for all riders, and
 * ridetrax.eu is European on purpose). The Romanian copy is not ready, so it is
 * built but hidden: no language switch, no hreflang, not in the sitemap, and
 * noindex. Set ROMANIAN_PUBLIC to true to publish it.
 */
export { ROMANIAN_PUBLIC } from './locale-config';
import { ROMANIAN_PUBLIC } from './locale-config';

export const LANGS = ['en', 'ro'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
export const BASE_URL = 'https://ridetrax.eu';

export function isLang(v: string): v is Lang {
  return (LANGS as readonly string[]).includes(v);
}

/** Paths that exist in one language only (English) and are never prefixed. */
export const UNLOCALIZED = ['/app', '/briefing', '/calendar'];
export function isUnlocalized(path: string) {
  return UNLOCALIZED.some((p) => path === p || path.startsWith(`${p}/`));
}

/** A site path in the given language: "/the-ground" → "/ro/the-ground" for Romanian. */
export function lp(lang: Lang, path: string) {
  if (lang === DEFAULT_LANG || isUnlocalized(path)) return path;
  return path === '/' ? '/ro' : `/ro${path}`;
}

/** Strip a leading /ro from a browser path. */
export function basePath(pathname: string) {
  if (pathname === '/ro') return '/';
  return pathname.startsWith('/ro/') ? pathname.slice(3) : pathname;
}

export function langOfPath(pathname: string): Lang {
  return pathname === '/ro' || pathname.startsWith('/ro/') ? 'ro' : 'en';
}

/** Text links on paper: underlined, burgundy, body size (plan §6.5). */
export const TEXT_LINK = 'font-semibold text-trax-burgundy underline underline-offset-4 hover:text-trax-burgundy-hi';

/**
 * Copy strings stay plain text, easy to review:
 *   **words**        emphasis, rendered as <Em>
 *   [words](/path)   an internal link, sent to the same language (needs `lang`)
 */
export function rich(text: string, lang?: Lang): React.ReactNode {
  const parts = text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((p, i) => {
    const em = p.match(/^\*\*(.+)\*\*$/);
    if (em) return <Em key={i}>{em[1]}</Em>;
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <Link key={i} href={lang ? lp(lang, link[2]) : link[2]} className={TEXT_LINK}>
          {link[1]}
        </Link>
      );
    }
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
}

/** Canonical, plus hreflang alternates once Romanian is public. */
export function alternates(lang: Lang, path: string): Metadata['alternates'] {
  const en = `${BASE_URL}${path === '/' ? '' : path}`;
  const ro = `${BASE_URL}${lp('ro', path)}`;
  return {
    canonical: lang === 'en' ? en : ro,
    ...(ROMANIAN_PUBLIC ? { languages: { en, ro, 'x-default': en } } : {}),
  };
}

/** Shared metadata for a localized page: title, description, alternates, Open Graph. */
export function pageMetadata(
  lang: Lang,
  path: string,
  m: { title: string; description: string; ogTitle?: string; ogDescription?: string; image?: string },
): Metadata {
  const alt = alternates(lang, path);
  return {
    title: m.title,
    description: m.description,
    alternates: alt,
    openGraph: {
      type: 'website',
      title: m.ogTitle ?? m.title,
      description: m.ogDescription ?? m.description,
      url: alt?.canonical as string,
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      siteName: 'TRAX',
      images: [{ url: m.image ?? '/android-chrome-512x512.png' }],
    },
    ...(m.image ? { twitter: { card: 'summary_large_image', images: [m.image] } } : {}),
    // Hidden Romanian drafts stay out of search results.
    ...(lang === 'ro' && !ROMANIAN_PUBLIC ? { robots: { index: false, follow: false } } : {}),
  };
}

export function langParams() {
  return LANGS.map((lang) => ({ lang }));
}

/** "2026-03-21" → "21 martie 2026" / "21 March 2026". Leaves anything else as it is. */
export function formatDate(iso: string, lang: Lang) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(lang === 'ro' ? 'ro-RO' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}

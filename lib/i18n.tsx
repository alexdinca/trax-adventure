import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Em } from '@/components/ui/Typography';

/**
 * Languages (docs/design-refresh-plan.md §9): Romanian is the default and lives
 * at the existing URLs; English lives under /en. /app, /briefing and /calendar
 * are English-only and are never prefixed.
 */

export const LANGS = ['ro', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'ro';
export const BASE_URL = 'https://ridetrax.eu';

export function isLang(v: string): v is Lang {
  return (LANGS as readonly string[]).includes(v);
}

/** Paths that exist in one language only (English) and are never prefixed. */
export const UNLOCALIZED = ['/app', '/briefing', '/calendar'];
export function isUnlocalized(path: string) {
  return UNLOCALIZED.some((p) => path === p || path.startsWith(`${p}/`));
}

/** A site path in the given language: "/the-ground" → "/en/the-ground" for English. */
export function lp(lang: Lang, path: string) {
  if (lang === DEFAULT_LANG || isUnlocalized(path)) return path;
  return path === '/' ? '/en' : `/en${path}`;
}

/** Strip a leading /en from a browser path. */
export function basePath(pathname: string) {
  if (pathname === '/en') return '/';
  return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}

export function langOfPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ro';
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

/** Canonical and hreflang alternates for a localized page. */
export function alternates(lang: Lang, path: string): Metadata['alternates'] {
  const ro = `${BASE_URL}${path === '/' ? '' : path}`;
  const en = `${BASE_URL}${lp('en', path)}`;
  return {
    canonical: lang === 'ro' ? ro : en,
    languages: { ro, en, 'x-default': ro },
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

import type { Metadata, Viewport } from 'next';
import { AptabaseProvider } from '@aptabase/react';
import { Analytics } from '@/components/Analytics';
import { PublicChrome, PublicFooter, BackgroundMark } from '@/components/PublicChrome';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { IBM_Plex_Sans, IBM_Plex_Mono, Inter } from 'next/font/google';
import '../globals.css';
import { langParams, isLang, DEFAULT_LANG, type Lang } from '@/lib/i18n';

// latin-ext carries the Romanian diacritics (ă â î ș ț).
const plexSans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-sans',
  display: 'swap',
});
// Mono and Inter only for /app and the briefings, which keep their own type.
const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
  preload: false,
});
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ridetrax.eu'),
  title: {
    default: 'TRAX. Terrain Leads.',
    template: '%s · TRAX',
  },
  description: 'A culture of intentional progression, built around terrain, presence and earned stories. Romania.',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://ridetrax.eu',
    siteName: 'TRAX',
    images: [{ url: '/android-chrome-512x512.png', width: 512, height: 512 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/android-chrome-512x512.png'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#0E0F11',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TRAX',
  url: 'https://ridetrax.eu',
  logo: 'https://ridetrax.eu/android-chrome-512x512.png',
  description: 'A culture of intentional progression, built around terrain, presence and earned stories. Romania.',
  sameAs: [
    'https://www.instagram.com/ridetrax',
    'https://www.youtube.com/@ridetrax',
    'https://www.facebook.com/share/1DeGDZW2sc/',
  ],
  areaServed: {
    '@type': 'Country',
    name: 'Romania',
  },
  foundingDate: '2025',
  // Bucharest and Romania are stated across the site and are accurate. No
  // street address is claimed here because none is published anywhere else,
  // and structured data must not assert what the site cannot back up.
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bucharest',
    addressCountry: 'RO',
  },
  // The WhatsApp number already carried by every call to action on the site.
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: '+40721766484',
      url: 'https://ridetrax.eu/contact',
      areaServed: 'RO',
      availableLanguage: ['ro', 'en'],
    },
  ],
};

// Two static copies of every public page: Romanian (default) and English.
export function generateStaticParams() {
  return langParams();
}

/**
 * The root layout sits inside [lang] so <html lang> is right for every page
 * (docs/design-refresh-plan.md §9). middleware.ts rewrites unprefixed URLs to
 * /ro/…, and /app, /briefing and /calendar to /en/… (they are English-only).
 */
export default function RootLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  // Not-found renders can reach the layout without params; middleware only ever
  // routes /ro and /en here, so anything else falls back to the default.
  const lang: Lang = params?.lang && isLang(params.lang) ? params.lang : DEFAULT_LANG;
  return (
    <html lang={lang} className={`${plexSans.variable} ${plexMono.variable} ${inter.variable}`}>
      <body className="bg-trax-ink min-h-screen w-full selection:bg-trax-burgundy selection:text-trax-bone relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <AptabaseProvider appKey={process.env.NEXT_PUBLIC_APTABASE_KEY!}>
          {/* Global background watermark (suppressed inside /app) */}
          <BackgroundMark />

          {/* Lets keyboard users jump past the header; visible only when focused. */}
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:inline-flex focus:items-center focus:min-h-[48px] focus:px-5 focus:bg-trax-bone focus:text-trax-ink focus:font-sans focus:font-semibold focus:text-lg"
          >
            {lang === 'ro' ? 'Sari la conținut' : 'Skip to content'}
          </a>

          <PublicChrome lang={lang} />

          {/* Analytics — fires page_visit on every route change */}
          <Analytics />

          {/* Main content */}
          {/* The one main landmark for every page (pages do not add their own). */}
          <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
            {children}
          </main>

          <PublicFooter lang={lang} />
          <SpeedInsights />
        </AptabaseProvider>
      </body>
    </html>
  );
}

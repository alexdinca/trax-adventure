import { NextResponse, type NextRequest } from 'next/server';
import { negotiate } from './lib/agents/accept';
import { ROMANIAN_PUBLIC } from './lib/locale-config';

/**
 * Two jobs, in this order.
 *
 * 1. Languages. Pages live under app/[lang]. English is the default and keeps
 *    every existing URL: "/the-ground" is served from /en/the-ground. Romanian
 *    is "/ro/…" (built, hidden for now: see ROMANIAN_PUBLIC in lib/i18n.tsx,
 *    and served with X-Robots-Tag: noindex). /app, /briefing and /calendar are
 *    English-only and keep their unprefixed URLs. "/en/…" and "/ro/app…" are
 *    redirected to their one public address.
 *
 * 2. Content negotiation for agents (acceptmarkdown.com). An agent asking for
 *    `text/markdown` gets markdown at the same URL the HTML lives at.
 *
 * `Vary: Accept` is APPENDED rather than set. Next.js puts its own
 * `rsc, next-router-state-tree, next-router-prefetch` on these responses and
 * the client router depends on it; overwriting that to satisfy an audit would
 * break prefetching to fix a header.
 */

/** Carries the requested path across the internal rewrite. */
export const MD_PATH_HEADER = 'x-trax-md-path';

const UNLOCALIZED = ['/app', '/briefing', '/calendar'];
const isUnlocalized = (p: string) => UNLOCALIZED.some((u) => p === u || p.startsWith(`${u}/`));

/** Next internals, the JSON API, and anything with a file extension. */
function isPassThrough(pathname: string): boolean {
  if (pathname === '/api' || pathname.startsWith('/api/')) return true;
  // Rewritten to a static file in next.config.mjs, which runs after middleware.
  if (pathname === '/show-and-tell') return true;
  // The rider app's own route handlers live outside app/[lang] (app/app/api).
  if (pathname.startsWith('/app/api/')) return true;
  if (pathname.startsWith('/_next/')) return true;
  // A dot in the last segment means a static file: robots.txt, sitemap.xml,
  // llms.txt, calendar.ics, images. Those already have correct content types.
  return pathname.split('/').pop()?.includes('.') ?? false;
}

/** The rider product is never served as markdown. */
const isRiderProduct = (p: string) => p === '/app' || p.startsWith('/app/');

function stripPrefix(pathname: string, prefix: '/ro' | '/en') {
  if (pathname === prefix) return '/';
  return pathname.slice(prefix.length);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPassThrough(pathname)) return NextResponse.next();

  // One public address per page.
  const hasRo = pathname === '/ro' || pathname.startsWith('/ro/');
  const hasEn = pathname === '/en' || pathname.startsWith('/en/');
  if (hasEn || (hasRo && isUnlocalized(stripPrefix(pathname, '/ro')))) {
    const url = request.nextUrl.clone();
    url.pathname = stripPrefix(pathname, hasEn ? '/en' : '/ro');
    return NextResponse.redirect(url, 308);
  }

  const sitePath = hasRo ? stripPrefix(pathname, '/ro') : pathname;

  if (!isRiderProduct(sitePath)) {
    const wanted = negotiate(request.headers.get('accept'));

    if (wanted === 'unacceptable') {
      return new NextResponse(
        `# 406 — Not Acceptable\n\nThis URL can be served as \`text/html\` or \`text/markdown\`.\nSee https://ridetrax.eu/llms.txt\n`,
        {
          status: 406,
          headers: {
            'content-type': 'text/markdown; charset=utf-8',
            vary: 'Accept',
          },
        }
      );
    }

    if (wanted === 'markdown') {
      const url = request.nextUrl.clone();
      url.pathname = '/api/markdown';

      // The original path travels as a request header, not a query parameter.
      // A rewritten route handler does not reliably see search params added by
      // middleware — it read them as absent and answered every unknown path with
      // the home page at 200, which is precisely the "every path exists" failure
      // this whole change exists to remove. Headers survive the rewrite.
      // The markdown is English; /ro/x and /x describe the same page.
      const headers = new Headers(request.headers);
      headers.set(MD_PATH_HEADER, sitePath);

      const res = NextResponse.rewrite(url, { request: { headers } });
      res.headers.append('Vary', 'Accept');
      return res;
    }
  }

  // Serve from the language folder: /ro/… as is, everything else as English.
  const url = request.nextUrl.clone();
  url.pathname = hasRo ? pathname : `/en${pathname === '/' ? '' : pathname}`;
  const res = NextResponse.rewrite(url);
  res.headers.append('Vary', 'Accept');
  // Romanian is not public yet (lib/i18n.tsx ROMANIAN_PUBLIC): keep it out of search.
  if (hasRo && !ROMANIAN_PUBLIC) res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return res;
}

export const config = {
  // Everything except Next's own static output. The finer exclusions are made
  // in isPassThrough, where they can be read.
  matcher: ['/((?!_next/static|_next/image).*)'],
};

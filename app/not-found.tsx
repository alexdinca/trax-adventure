import '@/app/globals.css';

/**
 * Last-resort 404, outside any language. middleware.ts routes every page
 * request into app/[lang], where app/[lang]/not-found.tsx renders the real
 * page, so this only shows if a request bypasses that. It still points
 * people and crawlers somewhere useful.
 */
export default function GlobalNotFound() {
  return (
    <html lang="ro">
      <body style={{ background: '#0E0F11', color: '#E8E0CC', fontFamily: 'system-ui, sans-serif', padding: '48px 24px' }}>
        <h1 style={{ fontSize: 32 }}>404</h1>
        <p style={{ fontSize: 20 }}>
          <a href="/" style={{ color: '#D0A564' }}>ridetrax.eu</a> · <a href="/sitemap.xml" style={{ color: '#D0A564' }}>sitemap.xml</a> · <a href="/llms.txt" style={{ color: '#D0A564' }}>llms.txt</a>
        </p>
      </body>
    </html>
  );
}

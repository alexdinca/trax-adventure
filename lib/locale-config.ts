/**
 * Whether the Romanian site is public. While false, /ro/… still works for
 * review but has no language switch, no hreflang, is left out of the sitemap
 * and is served noindex. Plain module so middleware.ts can import it too.
 *
 * Alex, 1 Dec 2026: English stays the default; Romanian is not ready yet.
 */
export const ROMANIAN_PUBLIC = false;

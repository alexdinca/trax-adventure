import { notFound } from 'next/navigation';

/**
 * Every unknown path is rewritten into a language folder by middleware.ts, so
 * it lands here and gets the real 404 page (and status) inside the layout.
 */
export default function Missing() {
  notFound();
}

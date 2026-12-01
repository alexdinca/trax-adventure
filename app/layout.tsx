/**
 * A pass-through root. The real root layout, with <html lang>, is
 * app/[lang]/layout.tsx. This file exists only so app/not-found.tsx can exist:
 * Next 14 renders the first HTML of every 404 from the top-level not-found, and
 * that file needs a layout above it. app/[lang]/not-found.tsx still renders the
 * site's own 404 inside the language layout.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}

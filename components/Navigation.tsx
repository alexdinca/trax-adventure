'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAptabase } from '@aptabase/react';
import { Logo } from '@/components/ui/Logo';
import { buttonClasses, WhatsAppIcon } from '@/components/ui/Button';
import { WHATSAPP_JOIN_URL } from '@/lib/whatsapp';
import { basePath, isUnlocalized, lp, ROMANIAN_PUBLIC, type Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';

/**
 * The public header (docs/design-refresh-plan.md §7.1): one solid ink bar in the
 * page flow, sticky. Logo left, plain links, the language switch, and the one
 * action that is always visible: ask to join TRAX Collective on WhatsApp.
 */

// Alex, 23 Dec 2026: no public group invite (it drew spam). The button opens a
// chat with Alex with a join request prefilled; he sends the group link.
const WHATSAPP_HREF = WHATSAPP_JOIN_URL;

export const Navigation: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = ui[lang].nav;
  const { trackEvent } = useAptabase();
  const pathname = usePathname();
  const here = basePath(pathname);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const LINKS = [
    { label: t.experiences, path: '/experiences' },
    { label: t.calendar, path: '/calendar' },
    { label: t.fieldNotes, path: '/field-notes' },
    { label: t.about, path: '/about' },
  ];

  const isActive = (path: string) => here.startsWith(path);

  // The same page in the other language. Hidden while Romanian is not public
  // (lib/locale-config.ts), and on English-only pages.
  const other: Lang = lang === 'ro' ? 'en' : 'ro';
  const switchHref = !ROMANIAN_PUBLIC || isUnlocalized(here) ? null : lp(other, here);

  // Same event name as the old "Join" item, so the analytics series continues.
  const onWhatsApp = () => {
    setOpen(false);
    trackEvent('join_navigation_click', {
      source: 'navigation_menu',
      url: WHATSAPP_HREF,
      timestamp: new Date().toISOString(),
    });
  };

  // Close on route change.
  useEffect(() => { setOpen(false); }, [pathname]);

  // While the phone menu is open: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>('a, button') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); burgerRef.current?.focus(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [open]);

  const rowCls = 'flex items-center min-h-[56px] font-sans text-[22px] border-b border-trax-bone/15';

  return (
    <header className="sticky top-0 z-50 w-full bg-trax-ink border-b border-trax-bone/15">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-12 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <Logo href={lp(lang, '/')} label={t.homeAria} />

        <nav aria-label={t.main} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {LINKS.map((l) => (
              <li key={l.path}>
                <Link
                  href={lp(lang, l.path)}
                  aria-current={isActive(l.path) ? 'page' : undefined}
                  className={`font-sans font-medium text-base text-trax-bone py-2 underline-offset-[10px] decoration-2 hover:underline hover:decoration-trax-bone ${
                    isActive(l.path) ? 'underline decoration-trax-ochre' : ''}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            {switchHref && (
              <li>
                <Link
                  href={switchHref}
                  hrefLang={other}
                  lang={other}
                  aria-label={t.switchToAria}
                  className="font-sans font-medium text-base text-trax-ochre py-2 underline underline-offset-[10px] decoration-2"
                >
                  {t.switchTo}
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsApp}
            className={buttonClasses('primary', 'sm')}
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>WhatsApp</span>
          </a>

          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden flex flex-col items-center justify-center min-w-[48px] min-h-[48px] text-trax-bone"
          >
            <span aria-hidden="true" className="flex flex-col gap-[5px]">
              <span className={`block w-6 h-[2px] bg-current transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`block w-6 h-[2px] bg-current ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-[2px] bg-current transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </span>
            <span className="font-sans text-[14px] font-medium mt-1">{open ? t.close : t.menu}</span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.menu}
          className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-trax-ink z-50 overflow-y-auto"
        >
          <nav aria-label={t.main} className="px-4 pt-4 pb-10">
            <ul className="border-t border-trax-bone/15">
              <li>
                <Link href={lp(lang, '/')} className={`${rowCls} text-trax-bone`}>{t.home}</Link>
              </li>
              {LINKS.map((l) => (
                <li key={l.path}>
                  <Link
                    href={lp(lang, l.path)}
                    aria-current={isActive(l.path) ? 'page' : undefined}
                    className={`${rowCls} ${isActive(l.path) ? 'text-trax-ochre' : 'text-trax-bone'}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={lp(lang, '/manifesto')} className={`${rowCls} text-trax-bone`}>{t.manifesto}</Link>
              </li>
              {switchHref && (
                <li>
                  <Link href={switchHref} hrefLang={other} lang={other} aria-label={t.switchToAria} className={`${rowCls} text-trax-ochre`}>
                    {t.switchTo}
                  </Link>
                </li>
              )}
            </ul>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsApp}
              className={`${buttonClasses('primary')} mt-8`}
            >
              <WhatsAppIcon className="w-6 h-6" />
              <span>{t.joinGroup}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAptabase } from '@aptabase/react';
import { Logo } from '@/components/ui/Logo';
import { buttonClasses, WhatsAppIcon } from '@/components/ui/Button';
import { WHATSAPP_GROUP_URL } from '@/lib/whatsapp';

/**
 * The public header (docs/design-refresh-plan.md §7.1): one solid ink bar in the
 * page flow, sticky. Logo left, plain links, and the one action that is always
 * visible: join the TRAX WhatsApp group.
 */

const LINKS = [
  { label: 'Experiences', path: '/experiences' },
  { label: 'Calendar', path: '/calendar' },
  { label: 'Field notes', path: '/field-notes' },
  { label: 'About', path: '/about' },
];

// Alex, 1 Dec 2026: the header button opens the group invite, not a personal chat.
const WHATSAPP_HREF = WHATSAPP_GROUP_URL;

export const Navigation: React.FC = () => {
  const { trackEvent } = useAptabase();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const isActive = (path: string) => pathname.startsWith(path);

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

  return (
    <header className="sticky top-0 z-50 w-full bg-trax-ink border-b border-trax-bone/15">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-12 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {LINKS.map((l) => (
              <li key={l.path}>
                <Link
                  href={l.path}
                  aria-current={isActive(l.path) ? 'page' : undefined}
                  className={`font-sans font-medium text-base text-trax-bone py-2 underline-offset-[10px] decoration-2 hover:underline hover:decoration-trax-bone ${
                    isActive(l.path) ? 'underline decoration-trax-ochre' : ''}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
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
            <span className="font-sans text-[14px] font-medium mt-1">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-trax-ink z-50 overflow-y-auto"
        >
          <nav aria-label="Main" className="px-4 pt-4 pb-10">
            <ul className="border-t border-trax-bone/15">
              <li>
                <Link href="/" className="flex items-center min-h-[56px] font-sans text-[22px] text-trax-bone border-b border-trax-bone/15">
                  Home
                </Link>
              </li>
              {LINKS.map((l) => (
                <li key={l.path}>
                  <Link
                    href={l.path}
                    aria-current={isActive(l.path) ? 'page' : undefined}
                    className={`flex items-center min-h-[56px] font-sans text-[22px] border-b border-trax-bone/15 ${
                      isActive(l.path) ? 'text-trax-ochre' : 'text-trax-bone'}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/manifesto" className="flex items-center min-h-[56px] font-sans text-[22px] text-trax-bone border-b border-trax-bone/15">
                  Manifesto
                </Link>
              </li>
            </ul>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsApp}
              className={`${buttonClasses('primary')} mt-8`}
            >
              <WhatsAppIcon className="w-6 h-6" />
              <span>Join the WhatsApp group</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

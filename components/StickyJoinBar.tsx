'use client';
import React, { useEffect, useState } from 'react';
import { useAptabase } from '@aptabase/react';
import { buttonClasses, WhatsAppIcon } from './ui/Button';

/**
 * Phone-only join bar (docs/design-refresh-plan.md §7.6): experience name, date
 * and the WhatsApp button. It shows once the hero (#experience-hero) has
 * scrolled away and only until #how-to-join reaches the screen, so it never
 * sits over the join block or the footer links below it.
 * Same event and source as the page's main button.
 */

interface Props {
  name: string;
  date: string;
  href: string;
  source: string;
  eventName?: string;
}

export function StickyJoinBar({ name, date, href, source, eventName = 'join_button_click' }: Props) {
  const { trackEvent } = useAptabase();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('experience-hero');
    const join = document.getElementById('how-to-join');
    if (!hero || !join) return;
    const update = () => {
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      const beforeJoin = join.getBoundingClientRect().top > window.innerHeight;
      setShow(pastHero && beforeJoin);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const onClick = () => trackEvent(eventName, { source, url: href, timestamp: new Date().toISOString() });

  return (
    <div
      aria-hidden={!show}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 bg-trax-ink border-t border-trax-bone/20 text-trax-bone transition-transform duration-200 ${
        show ? 'translate-y-0' : 'translate-y-full invisible'}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <p className="font-sans font-semibold text-lg leading-tight truncate">{name}</p>
          <p className="font-sans text-base text-trax-ash leading-tight truncate">{date}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          tabIndex={show ? 0 : -1}
          className={`${buttonClasses('primary', 'sm')} shrink-0 min-h-[48px]`}
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

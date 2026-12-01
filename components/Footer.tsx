'use client';
import React from 'react';
import Link from 'next/link';
import { useAptabase } from '@aptabase/react';
import { Container } from './ui/Container';
import { buttonClasses, WhatsAppIcon } from './ui/Button';
import { WHATSAPP_GROUP_URL } from '@/lib/whatsapp';
import { lp, type Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';

/**
 * Footer (docs/design-refresh-plan.md §7.7): ink band, no photo, one sentence,
 * the WhatsApp button, the phone number, labelled social buttons, plain links.
 * Analytics event names and sources are unchanged.
 */

const GROUP_URL = WHATSAPP_GROUP_URL;
const PHONE_DISPLAY = '+40 721 766 484';
const PHONE_TEL = '+40721766484';

const SOCIAL = [
  {
    id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@ridetrax',
    icon: <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z" />,
  },
  {
    id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/ridetrax',
    icon: <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />,
  },
  {
    id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1DeGDZW2sc/?mibextid=wwXIfr',
    icon: <path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4h-3v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.4l-.5 3.5h-2.9V24C19.6 23.1 24 18.1 24 12.1z" />,
  },
  {
    id: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/show/2dp5GRvXCGcLs81O7MYwP9?si=f1784cd5d59242f9',
    icon: <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.7.7 0 0 1-1 .3c-2.8-1.7-6.4-2.1-10.6-1.2a.7.7 0 1 1-.3-1.4c4.6-1 8.5-.6 11.6 1.3.4.2.5.7.3 1zm1.5-3.3a.9.9 0 0 1-1.3.3c-3.2-2-8.1-2.5-11.9-1.4a.9.9 0 1 1-.5-1.7c4.3-1.3 9.7-.7 13.4 1.6.4.2.5.8.3 1.2zm.1-3.4C15.3 8.3 8.9 8.1 5.2 9.2a1.1 1.1 0 1 1-.6-2.1c4.2-1.3 11.3-1 15.7 1.6a1.1 1.1 0 0 1-1.2 1.9z" />,
  },
];

export const Footer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = ui[lang].footer;
  const LINKS = [
    { label: t.about, href: lp(lang, '/about') },
    { label: t.manifesto, href: lp(lang, '/manifesto') },
    { label: t.contact, href: lp(lang, '/contact') },
    { label: t.privacy, href: lp(lang, '/privacy') },
    { label: t.calendar, href: '/calendar' },
  ];
  const { trackEvent } = useAptabase();

  const handleJoinClick = () => {
    trackEvent('join_button_click', {
      source: 'footer_button',
      url: GROUP_URL,
      timestamp: new Date().toISOString(),
    });
  };

  const handleSocialClick = (platform: string) => {
    trackEvent('social_media_click', {
      platform,
      source: 'footer',
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <footer id="footer" className="relative bg-trax-ink border-t border-trax-bone/15 pt-16 md:pt-24 pb-10 text-trax-bone">
      <Container>
        <div className="max-w-[62ch]">
          <p className="font-sans text-[26px] md:text-[32px] font-semibold leading-snug mb-4">
            {t.title}
          </p>
          <p className="font-body text-lg md:text-xl leading-[1.65] text-trax-ash mb-8">
            {t.body}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <a href={GROUP_URL} target="_blank" rel="noopener noreferrer" onClick={handleJoinClick} className={buttonClasses('primary')}>
              <WhatsAppIcon className="w-6 h-6" />
              <span>{t.join}</span>
            </a>
            <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center min-h-[48px] font-sans text-lg text-trax-ochre underline underline-offset-4">
              {t.call} {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-4 mt-14" aria-label={t.socialAria}>
          {SOCIAL.map((s) => (
            <li key={s.id}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleSocialClick(s.id)}
                className="flex flex-col items-center gap-2 min-w-[64px] py-1 text-trax-bone hover:text-trax-ochre"
              >
                <span className="flex items-center justify-center w-12 h-12 border border-trax-bone/30">
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">{s.icon}</svg>
                </span>
                <span className="font-sans text-[15px]">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 pt-8 border-t border-trax-bone/15 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <nav aria-label={t.footerAria}>
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex items-center min-h-[48px] font-sans text-base text-trax-bone underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:text-right">
            <p className="font-sans text-base text-trax-bone">{t.tagline} <span className="text-trax-ochre">#OnTRAX</span></p>
            <p className="font-sans text-[15px] text-trax-ash mt-1">© 2025–{new Date().getFullYear()} TRAX</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

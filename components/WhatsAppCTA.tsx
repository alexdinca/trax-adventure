'use client';
import { useAptabase } from '@aptabase/react';
import { BUTTON_CLASSES, WhatsAppIcon } from './ui/Button';

interface WhatsAppCTAProps {
  label: string;
  source: string;
  href: string;
  eventName?: string;
}

export function WhatsAppCTA({ label, source, href, eventName }: WhatsAppCTAProps) {
  const { trackEvent } = useAptabase();

  const handleClick = () => {
    trackEvent(eventName ?? 'join_button_click', { source, url: href, timestamp: new Date().toISOString() });
  };

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={handleClick} className={BUTTON_CLASSES}>
      <WhatsAppIcon className="w-6 h-6" />
      <span>{label}</span>
    </a>
  );
}

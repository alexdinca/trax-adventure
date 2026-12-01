'use client';
import { useState } from 'react';
import { buttonClasses } from './ui/Button';
import type { Lang } from '@/lib/i18n';
import { ui } from '@/content/i18n/ui';

/** Copies the page URL. An outlined button on paper; the result is announced to screen readers. */
export function CopyLinkButton({ lang = 'en' }: { lang?: Lang }) {
  const t = ui[lang].copyLink;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={handleCopy} className={buttonClasses('secondary-dark')}>
      <span aria-live="polite">{copied ? t.done : t.idle}</span>
    </button>
  );
}

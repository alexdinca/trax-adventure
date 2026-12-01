'use client';
import { useState } from 'react';
import { buttonClasses } from './ui/Button';

/** Copies the page URL. An outlined button on paper; the result is announced to screen readers. */
export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={handleCopy} className={buttonClasses('secondary-dark')}>
      <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
    </button>
  );
}

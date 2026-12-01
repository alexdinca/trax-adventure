'use client';
import Link from 'next/link';
import { useAptabase } from '@aptabase/react';
import { buttonClasses, WhatsAppIcon } from '../ui/Button';
import { WHATSAPP_GROUP_URL } from '@/lib/whatsapp';

/**
 * The two hero buttons (docs/design-refresh-plan.md §8.2). Existing event names;
 * `home_hero` is a new source value so these clicks can be told apart.
 */
export function HomeHeroActions() {
  const { trackEvent } = useAptabase();
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <Link
        href="/experiences"
        onClick={() => trackEvent('view_all_experiences_click', { source: 'home_hero', timestamp: new Date().toISOString() })}
        className={buttonClasses('primary')}
      >
        See the rides
      </Link>
      <a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('join_button_click', { source: 'home_hero', url: WHATSAPP_GROUP_URL, timestamp: new Date().toISOString() })}
        className={buttonClasses('secondary')}
      >
        <WhatsAppIcon className="w-6 h-6" />
        <span>Join the WhatsApp group</span>
      </a>
    </div>
  );
}

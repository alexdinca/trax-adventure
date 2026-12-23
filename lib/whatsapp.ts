const WHATSAPP_PHONE = '40721766484';

export function whatsappLink(message: string): string {
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
}

/**
 * Joining TRAX Collective goes through Alex, not a public group link
 * (Alex, 23 Dec 2026). The group invite on the site drew bots and spam, so the
 * join buttons open a chat with him with this message prefilled; he reviews
 * each request and sends the group link himself. Never put a chat.whatsapp.com
 * invite on the site again.
 */
export const JOIN_MESSAGE = 'Hi, I found TRAX and want to join TRAX Collective.';
export const WHATSAPP_JOIN_URL = whatsappLink(JOIN_MESSAGE);

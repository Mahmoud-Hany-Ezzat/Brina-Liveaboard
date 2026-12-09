import { lurl } from '../lib/url';

// Global site settings. Fill the TODO values before launch.
// Words that change with the language live in src/i18n/.

export const site = {
  name: 'VIP Brina Liveaboard',
  company: 'Elwasseem Red Sea Liveaboards',
  url: 'https://liveaboard-brina1-redsea.com',
  founded: 1998,
  port: 'Sharm el Sheikh',

  contact: {
    // TODO: real numbers / email from the owners. Digits only for WhatsApp, with country code (e.g. 201xxxxxxxxx).
    whatsapp: '',
    phone: '',
    email: '',
  },

  social: {
    // Official account confirmed by the client.
    instagram: 'https://www.instagram.com/brina1.sharm/',
    instagramHandle: '@brina1.sharm',
    facebook: 'https://www.facebook.com/Brinaliveaboard/',
  },

  /** Main navigation: route + key into the dictionary's `nav`. */
  nav: [
    { path: '/boat/', key: 'boat' },
    { path: '/itinerary/', key: 'itinerary' },
    { path: '/schedule/', key: 'schedule' },
    { path: '/contact/', key: 'contact' },
  ],
} as const;

/** True once a WhatsApp number is filled in above. */
export const hasWhatsapp = Boolean(site.contact.whatsapp);

/** Icon for enquiry buttons: WhatsApp only when they really open WhatsApp. */
export const contactIcon = hasWhatsapp ? ('whatsapp' as const) : ('chat' as const);

/** WhatsApp chat link with a prefilled message. Falls back to the contact page until a number is set. */
export function whatsappLink(message: string, lang = 'en') {
  if (!site.contact.whatsapp) return lurl(lang, '/contact/');
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

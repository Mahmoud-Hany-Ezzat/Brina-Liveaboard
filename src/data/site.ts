import { url } from '../lib/url';

// Global site settings. Fill the TODO values before launch.

export const site = {
  name: 'Brina Liveaboard',
  company: 'Elwasseem Red Sea Liveaboards',
  tagline: 'Red Sea diving from Sharm el Sheikh',
  description:
    'M/Y Brina 1 is a 31 m liveaboard for up to 20 divers, sailing the Classic North of the Red Sea from Sharm el Sheikh: Ras Mohammed, Thistlegorm, Tiran and Abu Nuhas.',
  url: 'https://liveaboard-brina1-redsea.com',
  founded: 1998,
  port: 'Sharm el Sheikh, Egypt',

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

  nav: [
    { href: url('/boat/'), label: 'The Boat' },
    { href: url('/itinerary/'), label: 'Itinerary' },
    { href: url('/schedule/'), label: 'Dates & Prices' },
    { href: url('/contact/'), label: 'Contact' },
  ],
} as const;

export function whatsappLink(message = 'Hello Brina 1! I would like to ask about availability.') {
  if (!site.contact.whatsapp) return url('/contact/');
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

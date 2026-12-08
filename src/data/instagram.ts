// Instagram tiles on the home page.
// Placeholders for now: boat photos that link to the account.
// When the chosen posts arrive, drop the images in src/assets/instagram/,
// import them here and set `href` to each post's URL.
// Alt text and captions are in src/i18n/<lang>.ts → instagram, same order.
import type { ImageMetadata } from 'astro';
import { site } from './site';

import exterior from '../assets/boat/underway.jpg';
import divers from '../assets/dive/itinerary-2.jpg';
import reef from '../assets/dive/reef.jpg';
import saloon from '../assets/boat/upper-deck-night.jpg';
import coast from '../assets/cabins/twin-refit.jpg';
import wreck from '../assets/dive/thistlegorm.jpg';

export const posts: { image: ImageMetadata; href: string }[] = [
  { image: exterior, href: site.social.instagram },
  { image: divers, href: site.social.instagram },
  { image: reef, href: site.social.instagram },
  { image: wreck, href: site.social.instagram },
  { image: saloon, href: site.social.instagram },
  { image: coast, href: site.social.instagram },
];

// Instagram tiles on the home page.
// Placeholders for now: boat photos that link to the account.
// When the chosen posts arrive, drop the images in src/assets/instagram/,
// import them here and set `href` to each post's URL.
import type { ImageMetadata } from 'astro';
import { site } from './site';

import exterior from '../assets/boat/underway.jpg';
import divers from '../assets/dive/itinerary-2.jpg';
import reef from '../assets/dive/reef.jpg';
import saloon from '../assets/boat/upper-deck-night.jpg';
import coast from '../assets/cabins/twin-refit.jpg';
import wreck from '../assets/dive/thistlegorm.jpg';

export type Post = { image: ImageMetadata; alt: string; href: string; caption?: string };

export const posts: Post[] = [
  { image: exterior, alt: 'Brina 1 under way, seen head-on', href: site.social.instagram, caption: 'Home for the week' },
  { image: divers, alt: 'Divers kitting up on the dive deck', href: site.social.instagram, caption: 'Dive deck, 06:30' },
  { image: reef, alt: 'Anthias over a coral reef', href: site.social.instagram, caption: 'Straits of Tiran' },
  { image: wreck, alt: 'Bow of the SS Thistlegorm', href: site.social.instagram, caption: 'SS Thistlegorm' },
  { image: saloon, alt: 'Upper deck lounge with beanbags at night', href: site.social.instagram, caption: 'Upper deck after dark' },
  { image: coast, alt: 'Refitted twin cabin by the window', href: site.social.instagram, caption: 'Twin cabin, refitted' },
];

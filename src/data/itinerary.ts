// Classic North dive areas: the facts that don't change with the language.
// Names, areas and descriptions are in src/i18n/<lang>.ts → itinerary.sites, same order.

export type SiteType = 'reef' | 'wreck' | 'wall';

export const sites: { type: SiteType; dives: string[] }[] = [
  { type: 'wall', dives: ['Shark Reef', 'Yolanda Reef'] }, // Ras Mohammed
  { type: 'wreck', dives: ['SS Thistlegorm'] }, // Sha'ab Ali
  { type: 'reef', dives: ['Gordon Reef', 'Jackson Reef', 'Thomas Canyon', 'Woodhouse Reef'] }, // Tiran
  { type: 'wreck', dives: ['Giannis D', 'Carnatic', 'Chrisoula K', 'Kimon M'] }, // Abu Nuhas
  // Name as published on the old site; confirm spelling with the guides.
  { type: 'reef', dives: [] }, // Sha'ab Um Musk: "Dolphin reef", translated
];

// Classic North itinerary — Sharm el Sheikh embark & disembark.

export const itinerary = {
  name: 'Classic North',
  port: 'Sharm el Sheikh',
  departs: 'Every Saturday',
  summary:
    'Reefs, wrecks, or a mix of both. The Classic North covers some of the most famous dives in the world, none of them too demanding. It suits a first liveaboard, a return trip or a photographer.',
  note: 'The exact route is planned each week around sea and wind conditions and the wishes of the group. Dahab can be added on request.',
};

export type Site = {
  name: string;
  area: string;
  type: 'Reef' | 'Wreck' | 'Reef & wall';
  highlight: string;
  dives: string[];
  /** One short logbook fact, shown in mono. */
  log: string;
};

export const sites: Site[] = [
  {
    name: 'Ras Mohammed National Park',
    log: 'National park since 1983',
    area: 'Southern tip of Sinai',
    type: 'Reef & wall',
    highlight:
      'Currents from the Gulfs of Suez and Aqaba meet here. Vertical walls, plateaus, schooling pelagics, and whale sharks or mantas in season.',
    dives: ['Shark Reef', 'Yolanda Reef'],
  },
  {
    name: "Sha'ab Ali",
    log: 'Sank 6 October 1941',
    area: 'Gulf of Suez',
    type: 'Wreck',
    highlight:
      'Home of the SS Thistlegorm, the WWII supply ship still loaded with motorbikes, trucks and locomotives.',
    dives: ['SS Thistlegorm'],
  },
  {
    name: 'Straits of Tiran',
    log: 'Four reefs, one strait',
    area: 'Gulf of Aqaba',
    type: 'Reef',
    highlight: 'Four reefs in a line across the straits, with drifts, hard corals and frequent sharks and turtles.',
    dives: ['Gordon Reef', 'Jackson Reef', 'Thomas Canyon', 'Woodhouse Reef'],
  },
  {
    name: 'Abu Nuhas',
    log: 'Wrecks from 1869 to 1983',
    area: 'Gulf of Suez',
    type: 'Wreck',
    highlight: 'The "ship graveyard": four wrecks on one reef, all within easy recreational depth.',
    dives: ['Giannis D', 'Carnatic', 'Chrisoula K', 'Kimon M'],
  },
  {
    // Name as published on the old site; confirm spelling with the guides.
    name: "Sha'ab Um Musk",
    log: 'Resident dolphins',
    area: 'Northern Red Sea',
    type: 'Reef',
    highlight: 'Shallow reef often visited by a resident pod of dolphins.',
    dives: ['Dolphin reef'],
  },
];

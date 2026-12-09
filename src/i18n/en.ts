// English: the source text. Every other language file has exactly this shape.
// Strings with <span class="accent"> or <em class="accent"> are rendered as HTML.

const en = {
  langName: 'English',
  dateLocale: 'en-GB',

  meta: {
    tagline: 'Red Sea diving from Sharm el Sheikh',
    description:
      'VIP Brina is a 31 m liveaboard for up to 20 divers, sailing the Classic North of the Red Sea from Sharm el Sheikh: Ras Mohammed, Thistlegorm, Tiran and Abu Nuhas.',
  },

  nav: { boat: 'The Boat', itinerary: 'Itinerary', schedule: 'Dates & Prices', contact: 'Contact' },

  header: { home: 'VIP Brina Liveaboard, home', checkDates: 'Check dates', menu: 'Menu', language: 'Language', main: 'Main', skip: 'Skip to content', depth: 'Depth' },

  footer: {
    homePort: 'Home port Sharm el Sheikh',
    pitch: (company: string, year: number) => `A 31 m liveaboard for up to 20 divers, run by ${company} since ${year}.`,
    explore: 'Explore',
    talk: 'Talk to us',
    privacy: 'Privacy',
    terms: 'Booking terms',
  },

  wa: {
    fab: 'Chat with us on WhatsApp',
    fabContact: "Contact us",
    hello: 'Hello VIP Brina! I would like to ask about availability.',
    nextSeason: 'Hello! Could you send me the next season dates and prices for VIP Brina?',
    week: (date: string) => `Hello! Is VIP Brina available for the week of ${date}?`,
    quote: 'Hello! Could you send me a charter quote for VIP Brina?',
    boatQuote: 'Hello! I would like a quote for a VIP Brina charter.',
    planNorth: 'Hello! I would like to plan a Classic North trip on VIP Brina.',
  },

  gallery: { viewer: 'Photo viewer', close: 'Close', prev: 'Previous photo', next: 'Next photo' },

  siteTypes: { reef: 'Reef', wreck: 'Wreck', wall: 'Reef & wall' },

  itinerary: {
    name: 'Classic North',
    departs: 'Every Saturday',
    summary:
      'Reefs, wrecks, or a mix of both. The Classic North covers some of the most famous dives in the world, none of them too demanding. It suits a first liveaboard, a return trip or a photographer.',
    note: 'The exact route is planned each week around sea and wind conditions and the wishes of the group. Dahab can be added on request.',
    sites: [
      {
        name: 'Ras Mohammed National Park',
        area: 'Southern tip of Sinai',
        log: 'National park since 1983',
        highlight:
          'Currents from the Gulfs of Suez and Aqaba meet here. Vertical walls, plateaus, schooling pelagics, and whale sharks or mantas in season.',
      },
      {
        name: "Sha'ab Ali",
        area: 'Gulf of Suez',
        log: 'Sank 6 October 1941',
        highlight: 'Home of the SS Thistlegorm, the WWII supply ship still loaded with motorbikes, trucks and locomotives.',
      },
      {
        name: 'Straits of Tiran',
        area: 'Gulf of Aqaba',
        log: 'Four reefs, one strait',
        highlight: 'Four reefs in a line across the straits, with drifts, hard corals and frequent sharks and turtles.',
      },
      {
        name: 'Abu Nuhas',
        area: 'Gulf of Suez',
        log: 'Wrecks from 1869 to 1983',
        highlight: 'The "ship graveyard": four wrecks on one reef, all within easy recreational depth.',
      },
      {
        name: "Sha'ab Um Musk",
        area: 'Northern Red Sea',
        log: 'Resident dolphins',
        highlight: 'Shallow reef often visited by a resident pod of dolphins.',
      },
    ],
  },

  home: {
    heroAlt: 'VIP Brina broadside on deep blue water',
    h1: 'VIP Brina, Red Sea liveaboard from Sharm el Sheikh',
    est: 'Est.',
    line: "A week on the Red Sea's Classic North, out of Sharm el Sheikh.",
    aside: 'Ras Mohammed, the Thistlegorm and the Abu Nuhas wrecks. Seven nights on a 31 m yacht with room for 20 divers.',
    seeDates: 'See dates',
    messageUs: 'Message us',
    dolphinReef: 'Dolphin reef',
    logbook: 'Logbook · Entry 01',
    logbookTitle: 'Twenty divers, ten cabins and a crew that has worked these reefs since <span class="accent">1998</span>.',
    specs: [
      { unit: 'm', label: 'Length overall' },
      { unit: '', label: 'Guests, max' },
      { unit: '', label: 'Cabins, all en-suite' },
      { unit: '/day', label: 'Dives, plus a night dive' },
    ],
    figAlt: 'VIP Brina moored in clear turquoise water',
    figCaption: 'Fig. 01 · VIP Brina alongside',
    onboard: 'On board',
    onboardTitle: 'Built for groups who want the boat to <span class="accent">themselves</span>.',
    onboardLead:
      'A refitted saloon, two sun decks, ten en-suite cabins and a dive deck laid out so three dives a day never feel like a rush.',
    saloonAlt: 'The refitted saloon aboard VIP Brina',
    saloonCap: 'Saloon · refitted 2022',
    cabinAlt: 'Refitted double cabin with wood panelling',
    cabinCap: 'Double cabin',
    deckAlt: 'Cushioned lounge on the bow',
    deckCap: 'Bow lounge',
    points: [
      { title: 'Full charter only', text: 'No mixing with strangers. Your group books the whole boat and sets the pace.' },
      { title: 'Dives that suit everyone', text: 'Famous sites, none of them demanding. Good for a first liveaboard and for photographers.' },
      { title: 'Proper food', text: 'Cooked on board every day, buffet style. Tell us about vegetarians and allergies before you sail.' },
    ],
    boatLink: 'Cabins, deck plan and specs',
    diveLog: 'Dive log',
    diveLogTitle: 'Five areas. One <span class="accent">week</span>.',
    siteAlts: [
      'Lagoon at Ras Mohammed National Park',
      'Bow of the SS Thistlegorm',
      'Anthias over hard coral',
      'Divers kitting up on the dive deck',
      'Sinai coastline from the deck',
    ],
    fullRoute: 'The full route',
    fromBoat: 'From the boat',
    instaLead: "Surface intervals, night dives, the Thistlegorm's motorbikes. We post from the boat between dives.",
    follow: 'Follow on Instagram',
    departures: 'Departures · Saturdays',
    datesTitle: 'Pick your <span class="accent">week</span>.',
    datesLead:
      'Every trip leaves Sharm el Sheikh on a Saturday and books as a full charter, for dive clubs, agencies and groups of friends.',
    datesEmptyTitle: "Back from the yard soon. Hold your <span class=\"accent\">Saturday</span>.",
    datesEmptyLead: "VIP Brina is in her winter maintenance at Safaga. Next season's departures appear here as soon as they're set.",
    allDates: 'All dates',
    ctaKicker: 'Up to 20 guests · Full charter',
    ctaTitle: "Bring your group. We'll handle the week.",
    ctaText: 'Send the week you want and how many divers. We reply with availability and a charter quote, usually within a day.',
    ctaWhatsapp: 'Message on WhatsApp',
    ctaEnquire: "Send an enquiry",
    ctaOther: 'Other ways to reach us',
  },

  instagram: [
    { alt: 'VIP Brina under way, seen head-on', caption: 'Home for the week' },
    { alt: 'Divers kitting up on the dive deck', caption: 'Dive deck, 06:30' },
    { alt: 'Anthias over a coral reef', caption: 'Straits of Tiran' },
    { alt: 'Bow of the SS Thistlegorm', caption: 'SS Thistlegorm' },
    { alt: 'Upper deck lounge with beanbags at night', caption: 'Upper deck after dark' },
    { alt: 'Refitted twin cabin by the window', caption: 'Twin cabin, refitted' },
  ],

  boat: {
    title: 'The Boat',
    description:
      'VIP Brina: 31 m wooden liveaboard with 10 en-suite cabins for 20 guests, Nitrox, two RIB tenders and a refitted saloon. Full specs, cabins and deck plan.',
    heroAlt: 'VIP Brina under way, seen head-on',
    heroTitle: 'The <em class="accent">boat</em>',
    lead: '31 metres, ten en-suite cabins, twenty guests. Comfortable, well kept, and laid out around the diving.',
    meta: ['LOA 31 m', '10 cabins', 'Nitrox on board', '2 RIB tenders', 'Refit 2021–22'],
    lifeOnBoard: 'Life on board',
    decksTitle: 'Four decks, one <span class="accent">routine</span>',
    deck: 'Deck',
    decks: [
      { name: 'Sun deck', text: 'Sunbeds and sofas in the open, with a shaded lounge for the hottest hours.' },
      { name: 'Upper deck', text: 'Bar with fridge and a shaded lounge with sofas, where most evenings end.' },
      {
        name: 'Main deck',
        text: 'Air-conditioned saloon with separate dining area, TV, Wi-Fi and sound system. Dive deck at the stern with benches, crates, tank racks and a wide boarding platform.',
      },
      { name: 'Lower deck', text: 'Six twin cabins and the double bow suite, each with its own bathroom.' },
    ],
    cabinsEyebrow: 'Cabins',
    cabinsTitle: 'Ten cabins, each with its own bathroom',
    th: { deck: 'Deck', cabin: 'Cabin', beds: 'Beds' },
    cabins: [
      { deck: 'Lower deck', name: 'Twin cabins 1–6', beds: '6 × Twin', note: '' },
      { deck: 'Lower deck', name: 'Bow suite 7', beds: '1 × Double', note: 'Forward, largest lower cabin' },
      { deck: 'Main deck', name: 'Cabin 8', beds: '1 × Twin', note: 'Behind the saloon' },
      { deck: 'Upper deck', name: 'Suites 9–10', beds: '2 × Double', note: 'Sea-view suites' },
    ],
    amenities: ['Private bathroom with shower and WC', 'Individually controlled air conditioning', 'Minibar', 'Towels provided'],
    planAlt: 'Deck plan of VIP Brina: lower, main, upper and sun deck',
    planCaption: 'Fig. 02 · Deck plan. Tap to enlarge',
    galleryEyebrow: 'Gallery',
    galleryTitle: 'Take a look around',
    galleryAlts: [
      'VIP Brina broadside on deep blue water',
      'VIP Brina moored in clear turquoise water',
      'VIP Brina at anchor in turquoise water',
      'VIP Brina in harbour on an overcast day',
      'Refitted saloon with sofas and dining tables',
      'Coffee and tea station in the saloon',
      'Cushioned lounge on the bow',
      'Upper deck lounge with beanbags at night',
      'Sun deck with sofas and sunbeds',
      'Refitted double cabin with wood panelling',
      'Refitted twin cabin by the window',
      'Private cabin bathroom with shower',
    ],
    includedTitle: 'Included',
    included: [
      'Full board: breakfast, lunch, dinner',
      'Afternoon snacks and sweets after the third dive',
      'Water, tea, coffee and soft drinks',
      '12 L aluminium tanks and weights',
      'Tender (RIB) transfers to every dive site',
      'Vegetarian and allergy menus on request',
    ],
    extrasTitle: 'Extras',
    extras: ['Nitrox', '6 L and 15 L tanks', 'Equipment rental', 'Marine park and port fees', 'Crew tips'],
    extrasNote: 'Ask us for current extra prices.',
    technical: 'Technical',
    specsTitle: 'Specifications',
    specs: [
      {
        group: 'Hull & engines',
        rows: [
          ['Length', '31 m'],
          ['Beam', '7 m'],
          ['Draft', '1.60 m'],
          ['Hull', 'Wood'],
          ['Cruising speed', '9–11 knots'],
          ['Engines', '2 × MAN, 450 HP each'],
          ['Generators', '100 kW Cummins, 60 kW John Deere'],
          ['Electricity', '220 V / 380 V'],
        ],
      },
      {
        group: 'Water & fuel',
        rows: [
          ['Fuel capacity', '8,000 L'],
          ['Fresh water', '12,000 L'],
          ['Water maker', '3.2 t / day'],
        ],
      },
      {
        group: 'Diving',
        rows: [
          ['Compressors', '2 × Bauer, 250 L/min'],
          ['Nitrox', 'Available'],
          ['Tanks', '30 × 12 L aluminium, DIN / INT'],
          ['Other tanks', '6 L and 15 L on request (extra)'],
          ['Tenders', '2 × 5.40 m, Yamaha 40 HP'],
        ],
      },
      {
        group: 'Navigation & safety',
        rows: [
          ['Navigation', 'GPS, radar, echo sounder, chartplotter, VHF radio'],
          ['Life rafts', '2 × 25 persons'],
          ['Medical', 'First aid kit, oxygen 50 L + 7 L'],
          ['Licences', 'Egyptian maritime licence, CDWS permit'],
        ],
      },
    ] as { group: string; rows: [string, string][] }[],
    refit:
      'Annual maintenance every December at the Safaga shipyard. Saloon, dining area and decks rebuilt in the 2021–22 refit.',
    askQuote: 'Ask for a quote',
  },

  itineraryPage: {
    title: 'Classic North Itinerary',
    description:
      'Classic North liveaboard from Sharm el Sheikh: Ras Mohammed, SS Thistlegorm, Straits of Tiran and the Abu Nuhas wrecks, aboard VIP Brina.',
    heroAlt: 'Coral reef with schools of anthias in the northern Red Sea',
    heroTitle: 'The <em class="accent">Classic North</em>',
    meta: ['7 nights', 'Up to 3 dives a day', '5 areas', 'Reefs & wrecks'],
    imageAlts: [
      'Turquoise lagoon at Ras Mohammed National Park',
      'Bow of the SS Thistlegorm wreck',
      'Coral reef with schools of anthias',
      'Divers kitting up on the dive deck of VIP Brina',
      'Sinai coastline seen from the deck of VIP Brina',
    ],
    planWeek: 'Plan your week',
  },

  schedule: {
    title: 'Dates & Prices',
    description:
      'VIP Brina departure dates and availability. Weekly Saturday departures from Sharm el Sheikh, full charter for up to 20 guests.',
    eyebrow: 'Every Saturday · Sharm el Sheikh',
    heading: 'Dates & <span class="accent">availability</span>',
    lead: 'VIP Brina sails as a full charter for groups of up to 20: dive clubs, agencies and friends. A week marked "on hold" is optioned by another group and may still come free.',
    pricesEyebrow: 'Prices',
    pricesTitle: 'One price for the whole boat',
    pricesLead: "Charter prices depend on the season and the size of your group. Send us your dates and we'll send a quote.",
    askQuote: 'Ask for a quote',
    legend: 'Legend',
    available: 'Available',
    onHold: 'On hold',
    onHoldLegend: 'On hold (may free up)',
    booked: 'Chartered',
    lowSeason: 'Low season',
    enquire: 'Enquire',
    emptyTitle: "Next season's Saturdays open soon",
    emptyText: "Tell us the week you want and how many divers. We'll pencil your group in before the calendar goes public, and reply within a day.",
    askDates: "Ask to hold a week",
    ghostRow: "Sat → Sat · 7 nights",
    opening: "Opening soon",
  },

  contact: {
    title: 'Contact & Booking',
    description: 'Ask about dates and full-charter prices for VIP Brina: dive clubs, agencies and groups of up to 20 guests.',
    eyebrow: 'Contact & booking',
    heading: 'Tell us about <span class="accent">your group</span>',
    lead: "VIP Brina books as a full charter, for dive clubs, agencies and groups of friends of up to 20. Send your week and group size and we'll come back with availability and a quote.",
    whatToSend: 'What to send us',
    tips: [
      'The week you want. Every trip leaves Sharm el Sheikh on a Saturday.',
      'How many guests, up to 20.',
      'Roughly how experienced the group is.',
    ],
    whatsappValue: 'Fastest reply',
    email: 'Email',
    phone: 'Phone',
    instagramValue: (handle: string) => `DM ${handle}`,
    facebookValue: 'Message the VIP Brina page',
  },

  legal: {
    eyebrow: 'Legal',
    privacyTitle: 'Privacy policy',
    privacyDescription: 'Privacy policy for the VIP Brina Liveaboard website.',
    privacyText: 'Placeholder. The final privacy policy will be published here before launch.',
    termsTitle: 'Booking terms',
    termsDescription: 'Booking terms and cancellation policy for VIP Brina charters.',
    termsText: 'Placeholder. Deposit, cancellation and diving requirements will be published here before launch.',
  },
};

export default en;
export type Dict = typeof en;

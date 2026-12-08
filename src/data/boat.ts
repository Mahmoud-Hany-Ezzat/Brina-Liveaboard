// M/Y Brina 1 facts, taken from the old site and the 2024 deck plan.

export const keyFacts = [
  { value: '31 m', label: 'Length' },
  { value: '20', label: 'Guests max' },
  { value: '10', label: 'En-suite cabins' },
  { value: 'Nitrox', label: 'On board' },
];

export const specs: { group: string; rows: [string, string][] }[] = [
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
];

export type Cabin = {
  deck: 'Lower deck' | 'Main deck' | 'Upper deck';
  name: string;
  beds: 'Twin' | 'Double';
  count: number;
  note?: string;
};

// From the deck plan: rooms 1–6 twin (lower), 7 double suite (lower bow),
// 8 twin (main deck), 9–10 double suites (upper deck).
export const cabins: Cabin[] = [
  { deck: 'Lower deck', name: 'Twin cabins 1–6', beds: 'Twin', count: 6 },
  { deck: 'Lower deck', name: 'Bow suite 7', beds: 'Double', count: 1, note: 'Forward, largest lower cabin' },
  { deck: 'Main deck', name: 'Cabin 8', beds: 'Twin', count: 1, note: 'Behind the saloon' },
  { deck: 'Upper deck', name: 'Suites 9–10', beds: 'Double', count: 2, note: 'Sea-view suites' },
];

export const cabinAmenities = [
  'Private bathroom with shower and WC',
  'Individually controlled air conditioning',
  'Minibar',
  'Towels provided',
];

export const decks = [
  {
    name: 'Sun deck',
    text: 'Sunbeds and sofas in the open, with a shaded lounge for the hottest hours.',
  },
  {
    name: 'Upper deck',
    text: 'Bar with fridge and a shaded lounge with sofas, where most evenings end.',
  },
  {
    name: 'Main deck',
    text: 'Air-conditioned saloon with separate dining area, TV, Wi-Fi and sound system. Dive deck at the stern with benches, crates, tank racks and a wide boarding platform.',
  },
  {
    name: 'Lower deck',
    text: 'Six twin cabins and the double bow suite, each with its own bathroom.',
  },
];

export const included = [
  'Full board: breakfast, lunch, dinner',
  'Afternoon snacks and sweets after the third dive',
  'Water, tea, coffee and soft drinks',
  '12 L aluminium tanks and weights',
  'Tender (RIB) transfers to every dive site',
  'Vegetarian and allergy menus on request',
];

// TODO: confirm with the owners.
export const extras = [
  'Nitrox',
  '6 L and 15 L tanks',
  'Equipment rental',
  'Marine park and port fees',
  'Crew tips',
];

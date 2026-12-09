import type { Dict } from './en';

// Deutsch. Machine-assisted translation: have a native speaker review before launch.

const de: Dict = {
  langName: 'Deutsch',
  dateLocale: 'de-DE',

  meta: {
    tagline: 'Tauchen im Roten Meer ab Sharm el Sheikh',
    description:
      'VIP Brina ist ein 31-m-Tauchsafarischiff für bis zu 20 Taucher auf der Classic-North-Route im Roten Meer ab Sharm el Sheikh: Ras Mohammed, Thistlegorm, Tiran und Abu Nuhas.',
  },

  nav: { boat: 'Das Schiff', itinerary: 'Route', schedule: 'Termine & Preise', contact: 'Kontakt' },

  header: {
    home: 'VIP Brina Liveaboard, Startseite',
    checkDates: 'Termine prüfen',
    menu: 'Menü',
    language: 'Sprache',
    main: 'Hauptmenü',
    skip: 'Zum Inhalt springen',
    depth: 'Tiefe',
  },

  footer: {
    homePort: 'Heimathafen Sharm el Sheikh',
    pitch: (company: string, year: number) =>
      `Ein 31-m-Tauchsafarischiff für bis zu 20 Taucher, betrieben von ${company} seit ${year}.`,
    explore: 'Entdecken',
    talk: 'Schreib uns',
    privacy: 'Datenschutz',
    terms: 'Buchungsbedingungen',
  },

  wa: {
    fab: 'Schreib uns auf WhatsApp',
    fabContact: "Kontakt",
    hello: 'Hallo VIP Brina! Ich möchte nach freien Terminen fragen.',
    nextSeason: 'Hallo! Könnt ihr mir die Termine und Preise der nächsten Saison für VIP Brina schicken?',
    week: (date: string) => `Hallo! Ist VIP Brina in der Woche ab ${date} frei?`,
    quote: 'Hallo! Könnt ihr mir ein Charterangebot für VIP Brina schicken?',
    boatQuote: 'Hallo! Ich hätte gern ein Angebot für einen VIP-Brina-Charter.',
    planNorth: 'Hallo! Ich möchte eine Classic-North-Tour auf VIP Brina planen.',
  },

  gallery: { viewer: 'Fotoansicht', close: 'Schließen', prev: 'Vorheriges Foto', next: 'Nächstes Foto' },

  siteTypes: { reef: 'Riff', wreck: 'Wrack', wall: 'Riff & Steilwand' },

  itinerary: {
    name: 'Classic North',
    departs: 'Jeden Samstag',
    summary:
      'Riffe, Wracks oder beides. Die Classic-North-Route umfasst einige der bekanntesten Tauchplätze der Welt, keiner davon zu anspruchsvoll. Passt für die erste Tauchsafari, für Wiederholer und für Fotografen.',
    note: 'Die genaue Route wird jede Woche nach Wind, Seegang und den Wünschen der Gruppe geplant. Dahab ist auf Anfrage möglich.',
    sites: [
      {
        name: 'Nationalpark Ras Mohammed',
        area: 'Südspitze des Sinai',
        log: 'Nationalpark seit 1983',
        highlight:
          'Hier treffen die Strömungen aus dem Golf von Suez und dem Golf von Akaba aufeinander. Steilwände, Plateaus, Schwärme von Großfischen und in der Saison Walhaie oder Mantas.',
      },
      {
        name: "Sha'ab Ali",
        area: 'Golf von Suez',
        log: 'Gesunken am 6. Oktober 1941',
        highlight:
          'Hier liegt die SS Thistlegorm, das Versorgungsschiff aus dem Zweiten Weltkrieg, noch immer beladen mit Motorrädern, Lastwagen und Lokomotiven.',
      },
      {
        name: 'Straße von Tiran',
        area: 'Golf von Akaba',
        log: 'Vier Riffe, eine Meerenge',
        highlight: 'Vier Riffe in einer Linie quer durch die Meerenge, mit Strömungstauchgängen, Hartkorallen und oft Haien und Schildkröten.',
      },
      {
        name: 'Abu Nuhas',
        area: 'Golf von Suez',
        log: 'Wracks von 1869 bis 1983',
        highlight: 'Der „Schiffsfriedhof“: vier Wracks an einem Riff, alle in bequemer Sporttauchtiefe.',
      },
      {
        name: "Sha'ab Um Musk",
        area: 'Nördliches Rotes Meer',
        log: 'Ansässige Delfine',
        highlight: 'Flaches Riff, das oft von einer ansässigen Delfinschule besucht wird.',
      },
    ],
  },

  home: {
    heroAlt: 'VIP Brina längsseits auf tiefblauem Wasser',
    h1: 'VIP Brina, Tauchsafari im Roten Meer ab Sharm el Sheikh',
    est: 'Seit',
    line: 'Eine Woche auf der Classic North im Roten Meer, ab Sharm el Sheikh.',
    aside: 'Ras Mohammed, die Thistlegorm und die Wracks von Abu Nuhas. Sieben Nächte auf einer 31-m-Yacht mit Platz für 20 Taucher.',
    seeDates: 'Termine ansehen',
    messageUs: 'Schreib uns',
    dolphinReef: 'Delfinriff',
    logbook: 'Logbuch · Eintrag 01',
    logbookTitle: 'Zwanzig Taucher, zehn Kabinen und eine Crew, die diese Riffe seit <span class="accent">1998</span> kennt.',
    specs: [
      { unit: 'm', label: 'Länge über alles' },
      { unit: '', label: 'Gäste, max.' },
      { unit: '', label: 'Kabinen, alle mit Bad' },
      { unit: '/Tag', label: 'Tauchgänge, plus Nachttauchgang' },
    ],
    figAlt: 'VIP Brina vertäut in klarem türkisfarbenem Wasser',
    figCaption: 'Abb. 01 · VIP Brina am Steg',
    onboard: 'An Bord',
    onboardTitle: 'Gebaut für Gruppen, die das Schiff <span class="accent">für sich</span> wollen.',
    onboardLead:
      'Ein renovierter Salon, zwei Sonnendecks, zehn Kabinen mit Bad und ein Tauchdeck, auf dem drei Tauchgänge am Tag nie in Hektik ausarten.',
    saloonAlt: 'Der renovierte Salon an Bord der VIP Brina',
    saloonCap: 'Salon · renoviert 2022',
    cabinAlt: 'Renovierte Doppelkabine mit Holzvertäfelung',
    cabinCap: 'Doppelkabine',
    deckAlt: 'Gepolsterte Lounge am Bug',
    deckCap: 'Bug-Lounge',
    points: [
      { title: 'Nur Vollcharter', text: 'Keine fremden Mitreisenden. Eure Gruppe bucht das ganze Schiff und bestimmt das Tempo.' },
      { title: 'Tauchgänge für alle', text: 'Berühmte Plätze, keiner davon anspruchsvoll. Gut für die erste Tauchsafari und für Fotografen.' },
      { title: 'Richtiges Essen', text: 'Jeden Tag an Bord gekocht, als Buffet. Sagt uns vor der Abfahrt Bescheid zu Vegetariern und Allergien.' },
    ],
    boatLink: 'Kabinen, Decksplan und Technik',
    diveLog: 'Tauchlog',
    diveLogTitle: 'Fünf Gebiete. Eine <span class="accent">Woche</span>.',
    siteAlts: [
      'Lagune im Nationalpark Ras Mohammed',
      'Bug der SS Thistlegorm',
      'Fahnenbarsche über Hartkorallen',
      'Taucher beim Anrödeln auf dem Tauchdeck',
      'Küste des Sinai vom Deck aus',
    ],
    fullRoute: 'Die ganze Route',
    fromBoat: 'Vom Schiff',
    instaLead: 'Oberflächenpausen, Nachttauchgänge, die Motorräder der Thistlegorm. Wir posten zwischen den Tauchgängen direkt vom Schiff.',
    follow: 'Auf Instagram folgen',
    departures: 'Abfahrten · Samstags',
    datesTitle: 'Wähle deine <span class="accent">Woche</span>.',
    datesLead:
      'Jede Tour startet samstags in Sharm el Sheikh und wird als Vollcharter gebucht, für Tauchclubs, Agenturen und Freundesgruppen.',
    datesEmptyTitle: "Bald zurück von der Werft. Sichere dir deinen <span class=\"accent\">Samstag</span>.",
    datesEmptyLead: "VIP Brina ist in der Winterwartung in Safaga. Die Abfahrten der nächsten Saison erscheinen hier, sobald sie feststehen.",
    allDates: 'Alle Termine',
    ctaKicker: 'Bis zu 20 Gäste · Vollcharter',
    ctaTitle: 'Bring deine Gruppe mit. Um die Woche kümmern wir uns.',
    ctaText:
      'Schick uns die gewünschte Woche und die Zahl der Taucher. Wir antworten mit freien Terminen und einem Charterangebot, meist innerhalb eines Tages.',
    ctaWhatsapp: 'Auf WhatsApp schreiben',
    ctaEnquire: "Anfrage senden",
    ctaOther: 'Andere Kontaktwege',
  },

  instagram: [
    { alt: 'VIP Brina in Fahrt, von vorn gesehen', caption: 'Zuhause für eine Woche' },
    { alt: 'Taucher beim Anrödeln auf dem Tauchdeck', caption: 'Tauchdeck, 06:30' },
    { alt: 'Fahnenbarsche über einem Korallenriff', caption: 'Straße von Tiran' },
    { alt: 'Bug der SS Thistlegorm', caption: 'SS Thistlegorm' },
    { alt: 'Lounge auf dem Oberdeck mit Sitzsäcken bei Nacht', caption: 'Oberdeck nach Sonnenuntergang' },
    { alt: 'Renovierte Zweibettkabine am Fenster', caption: 'Zweibettkabine, renoviert' },
  ],

  boat: {
    title: 'Das Schiff',
    description:
      'VIP Brina: 31-m-Tauchsafarischiff aus Holz mit 10 Kabinen mit Bad für 20 Gäste, Nitrox, zwei RIB-Beibooten und renoviertem Salon. Technische Daten, Kabinen und Decksplan.',
    heroAlt: 'VIP Brina in Fahrt, von vorn gesehen',
    heroTitle: 'Das <em class="accent">Schiff</em>',
    lead: '31 Meter, zehn Kabinen mit Bad, zwanzig Gäste. Bequem, gepflegt und rund ums Tauchen eingerichtet.',
    meta: ['LüA 31 m', '10 Kabinen', 'Nitrox an Bord', '2 RIB-Beiboote', 'Refit 2021–22'],
    lifeOnBoard: 'Leben an Bord',
    decksTitle: 'Vier Decks, ein <span class="accent">Rhythmus</span>',
    deck: 'Deck',
    decks: [
      { name: 'Sonnendeck', text: 'Liegen und Sofas unter freiem Himmel, dazu eine schattige Lounge für die heißesten Stunden.' },
      { name: 'Oberdeck', text: 'Bar mit Kühlschrank und eine schattige Lounge mit Sofas, wo die meisten Abende enden.' },
      {
        name: 'Hauptdeck',
        text: 'Klimatisierter Salon mit separatem Essbereich, TV, WLAN und Musikanlage. Am Heck das Tauchdeck mit Bänken, Kisten, Flaschenhaltern und breiter Einstiegsplattform.',
      },
      { name: 'Unterdeck', text: 'Sechs Zweibettkabinen und die Doppel-Bugsuite, jede mit eigenem Bad.' },
    ],
    cabinsEyebrow: 'Kabinen',
    cabinsTitle: 'Zehn Kabinen, jede mit eigenem Bad',
    th: { deck: 'Deck', cabin: 'Kabine', beds: 'Betten' },
    cabins: [
      { deck: 'Unterdeck', name: 'Zweibettkabinen 1–6', beds: '6 × Zweibett', note: '' },
      { deck: 'Unterdeck', name: 'Bugsuite 7', beds: '1 × Doppelbett', note: 'Vorn, größte Kabine im Unterdeck' },
      { deck: 'Hauptdeck', name: 'Kabine 8', beds: '1 × Zweibett', note: 'Hinter dem Salon' },
      { deck: 'Oberdeck', name: 'Suiten 9–10', beds: '2 × Doppelbett', note: 'Suiten mit Meerblick' },
    ],
    amenities: ['Eigenes Bad mit Dusche und WC', 'Einzeln regelbare Klimaanlage', 'Minibar', 'Handtücher inklusive'],
    planAlt: 'Decksplan der VIP Brina: Unterdeck, Hauptdeck, Oberdeck und Sonnendeck',
    planCaption: 'Abb. 02 · Decksplan. Zum Vergrößern antippen',
    galleryEyebrow: 'Galerie',
    galleryTitle: 'Schau dich um',
    galleryAlts: [
      'VIP Brina längsseits auf tiefblauem Wasser',
      'VIP Brina vertäut in klarem türkisfarbenem Wasser',
      'VIP Brina vor Anker in türkisfarbenem Wasser',
      'VIP Brina im Hafen an einem bewölkten Tag',
      'Renovierter Salon mit Sofas und Esstischen',
      'Kaffee- und Teestation im Salon',
      'Gepolsterte Lounge am Bug',
      'Lounge auf dem Oberdeck mit Sitzsäcken bei Nacht',
      'Sonnendeck mit Sofas und Liegen',
      'Renovierte Doppelkabine mit Holzvertäfelung',
      'Renovierte Zweibettkabine am Fenster',
      'Eigenes Kabinenbad mit Dusche',
    ],
    includedTitle: 'Inklusive',
    included: [
      'Vollpension: Frühstück, Mittag- und Abendessen',
      'Snacks und Süßes am Nachmittag nach dem dritten Tauchgang',
      'Wasser, Tee, Kaffee und Softdrinks',
      '12-L-Aluflaschen und Blei',
      'Transfers mit dem Beiboot (RIB) zu jedem Tauchplatz',
      'Vegetarische und Allergiker-Menüs auf Anfrage',
    ],
    extrasTitle: 'Extras',
    extras: ['Nitrox', '6-L- und 15-L-Flaschen', 'Ausrüstungsverleih', 'Meerespark- und Hafengebühren', 'Trinkgeld für die Crew'],
    extrasNote: 'Frag uns nach den aktuellen Preisen für Extras.',
    technical: 'Technik',
    specsTitle: 'Technische Daten',
    specs: [
      {
        group: 'Rumpf & Motoren',
        rows: [
          ['Länge', '31 m'],
          ['Breite', '7 m'],
          ['Tiefgang', '1,60 m'],
          ['Rumpf', 'Holz'],
          ['Reisegeschwindigkeit', '9–11 Knoten'],
          ['Motoren', '2 × MAN, je 450 PS'],
          ['Generatoren', '100 kW Cummins, 60 kW John Deere'],
          ['Strom', '220 V / 380 V'],
        ],
      },
      {
        group: 'Wasser & Treibstoff',
        rows: [
          ['Treibstofftank', '8.000 L'],
          ['Frischwasser', '12.000 L'],
          ['Wasseraufbereitung', '3,2 t / Tag'],
        ],
      },
      {
        group: 'Tauchen',
        rows: [
          ['Kompressoren', '2 × Bauer, 250 L/min'],
          ['Nitrox', 'Verfügbar'],
          ['Flaschen', '30 × 12 L Alu, DIN / INT'],
          ['Weitere Flaschen', '6 L und 15 L auf Anfrage (gegen Aufpreis)'],
          ['Beiboote', '2 × 5,40 m, Yamaha 40 PS'],
        ],
      },
      {
        group: 'Navigation & Sicherheit',
        rows: [
          ['Navigation', 'GPS, Radar, Echolot, Kartenplotter, UKW-Funk'],
          ['Rettungsinseln', '2 × 25 Personen'],
          ['Medizin', 'Erste-Hilfe-Set, Sauerstoff 50 L + 7 L'],
          ['Lizenzen', 'Ägyptische Schifffahrtslizenz, CDWS-Genehmigung'],
        ],
      },
    ],
    refit:
      'Jährliche Wartung jeden Dezember auf der Werft in Safaga. Salon, Essbereich und Decks beim Refit 2021–22 neu gebaut.',
    askQuote: 'Angebot anfragen',
  },

  itineraryPage: {
    title: 'Route Classic North',
    description:
      'Classic-North-Tauchsafari ab Sharm el Sheikh: Ras Mohammed, SS Thistlegorm, Straße von Tiran und die Wracks von Abu Nuhas, an Bord der VIP Brina.',
    heroAlt: 'Korallenriff mit Schwärmen von Fahnenbarschen im nördlichen Roten Meer',
    heroTitle: 'Die <em class="accent">Classic North</em>',
    meta: ['7 Nächte', 'Bis zu 3 Tauchgänge am Tag', '5 Gebiete', 'Riffe & Wracks'],
    imageAlts: [
      'Türkisfarbene Lagune im Nationalpark Ras Mohammed',
      'Bug des Wracks der SS Thistlegorm',
      'Korallenriff mit Schwärmen von Fahnenbarschen',
      'Taucher beim Anrödeln auf dem Tauchdeck der VIP Brina',
      'Küste des Sinai vom Deck der VIP Brina',
    ],
    planWeek: 'Deine Woche planen',
  },

  schedule: {
    title: 'Termine & Preise',
    description:
      'Abfahrtstermine und freie Wochen der VIP Brina. Wöchentliche Abfahrten samstags ab Sharm el Sheikh, Vollcharter für bis zu 20 Gäste.',
    eyebrow: 'Jeden Samstag · Sharm el Sheikh',
    heading: 'Termine & <span class="accent">Verfügbarkeit</span>',
    lead: 'VIP Brina fährt als Vollcharter für Gruppen bis 20 Personen: Tauchclubs, Agenturen und Freunde. Eine Woche „reserviert“ ist von einer anderen Gruppe optioniert und kann noch frei werden.',
    pricesEyebrow: 'Preise',
    pricesTitle: 'Ein Preis für das ganze Schiff',
    pricesLead: 'Der Charterpreis hängt von der Saison und der Größe eurer Gruppe ab. Schickt uns eure Termine und wir senden ein Angebot.',
    askQuote: 'Angebot anfragen',
    legend: 'Legende',
    available: 'Frei',
    onHold: 'Reserviert',
    onHoldLegend: 'Reserviert (kann frei werden)',
    booked: 'Verchartert',
    lowSeason: 'Nebensaison',
    enquire: 'Anfragen',
    emptyTitle: "Die Samstage der nächsten Saison öffnen bald",
    emptyText: "Sag uns die gewünschte Woche und die Zahl der Taucher. Wir merken eure Gruppe vor, bevor der Kalender öffentlich wird, und antworten innerhalb eines Tages.",
    askDates: "Woche vormerken lassen",
    ghostRow: "Sa → Sa · 7 Nächte",
    opening: "Bald buchbar",
  },

  contact: {
    title: 'Kontakt & Buchung',
    description: 'Frag nach Terminen und Vollcharter-Preisen für VIP Brina: Tauchclubs, Agenturen und Gruppen bis 20 Gäste.',
    eyebrow: 'Kontakt & Buchung',
    heading: 'Erzähl uns von <span class="accent">deiner Gruppe</span>',
    lead: 'VIP Brina wird als Vollcharter gebucht, für Tauchclubs, Agenturen und Freundesgruppen bis 20 Personen. Schick uns Woche und Gruppengröße, und wir melden uns mit freien Terminen und einem Angebot.',
    whatToSend: 'Was wir brauchen',
    tips: [
      'Die gewünschte Woche. Jede Tour startet samstags in Sharm el Sheikh.',
      'Wie viele Gäste, bis zu 20.',
      'Ungefähr, wie erfahren die Gruppe ist.',
    ],
    whatsappValue: 'Schnellste Antwort',
    email: 'E-Mail',
    phone: 'Telefon',
    instagramValue: (handle: string) => `DM an ${handle}`,
    facebookValue: 'Schreib der VIP-Brina-Seite',
  },

  legal: {
    eyebrow: 'Rechtliches',
    privacyTitle: 'Datenschutz\u00ADerklärung',
    privacyDescription: 'Datenschutzerklärung der Website VIP Brina Liveaboard.',
    privacyText: 'Platzhalter. Die endgültige Datenschutzerklärung wird hier vor dem Start veröffentlicht.',
    termsTitle: 'Buchungs\u00ADbedingungen',
    termsDescription: 'Buchungs- und Stornobedingungen für Charter der VIP Brina.',
    termsText: 'Platzhalter. Anzahlung, Stornierung und Tauchvoraussetzungen werden hier vor dem Start veröffentlicht.',
  },
};

export default de;

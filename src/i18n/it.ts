import type { Dict } from './en';

// Italiano. Machine-assisted translation: have a native speaker review before launch.

const it: Dict = {
  langName: 'Italiano',
  dateLocale: 'it-IT',

  meta: {
    tagline: 'Immersioni nel Mar Rosso da Sharm el Sheikh',
    description:
      "VIP Brina è una crociera subacquea di 31 m per un massimo di 20 sub, sul Classic North del Mar Rosso da Sharm el Sheikh: Ras Mohammed, Thistlegorm, Tiran e Abu Nuhas.",
  },

  nav: { boat: 'La barca', itinerary: 'Itinerario', schedule: 'Date e prezzi', contact: 'Contatti' },

  header: {
    home: 'VIP Brina Liveaboard, home',
    checkDates: 'Verifica le date',
    menu: 'Menu',
    language: 'Lingua',
    main: 'Principale',
    skip: 'Vai al contenuto',
    depth: 'Profondità',
  },

  footer: {
    homePort: 'Porto base Sharm el Sheikh',
    pitch: (company: string, year: number) =>
      `Una crociera subacquea di 31 m per un massimo di 20 sub, gestita da ${company} dal ${year}.`,
    explore: 'Esplora',
    talk: 'Scrivici',
    privacy: 'Privacy',
    terms: 'Condizioni di prenotazione',
  },

  wa: {
    fab: 'Scrivici su WhatsApp',
    fabContact: "Contattaci",
    hello: 'Ciao VIP Brina! Vorrei informazioni sulla disponibilità.',
    nextSeason: 'Ciao! Potete inviarmi le date e i prezzi della prossima stagione di VIP Brina?',
    week: (date: string) => `Ciao! VIP Brina è disponibile per la settimana del ${date}?`,
    quote: 'Ciao! Potete inviarmi un preventivo per il noleggio di VIP Brina?',
    boatQuote: 'Ciao! Vorrei un preventivo per il noleggio di VIP Brina.',
    planNorth: 'Ciao! Vorrei organizzare una crociera Classic North su VIP Brina.',
  },

  gallery: { viewer: 'Visualizzatore foto', close: 'Chiudi', prev: 'Foto precedente', next: 'Foto successiva' },

  siteTypes: { reef: 'Reef', wreck: 'Relitto', wall: 'Reef e parete' },

  itinerary: {
    name: 'Classic North',
    departs: 'Ogni sabato',
    summary:
      'Reef, relitti o un mix dei due. Il Classic North comprende alcune delle immersioni più famose al mondo, nessuna troppo impegnativa. Adatto a una prima crociera, a chi ritorna e ai fotografi.',
    note: "Il percorso esatto viene deciso ogni settimana in base al mare, al vento e ai desideri del gruppo. Su richiesta si può aggiungere Dahab.",
    sites: [
      {
        name: 'Parco Nazionale di Ras Mohammed',
        area: 'Punta meridionale del Sinai',
        log: 'Parco nazionale dal 1983',
        highlight:
          "Qui si incontrano le correnti dei golfi di Suez e di Aqaba. Pareti verticali, plateau, banchi di pelagici e, in stagione, squali balena o mante.",
      },
      {
        name: "Sha'ab Ali",
        area: 'Golfo di Suez',
        log: 'Affondata il 6 ottobre 1941',
        highlight:
          "Qui riposa la SS Thistlegorm, la nave da rifornimento della Seconda guerra mondiale ancora carica di moto, camion e locomotive.",
      },
      {
        name: 'Stretto di Tiran',
        area: 'Golfo di Aqaba',
        log: 'Quattro reef, uno stretto',
        highlight: 'Quattro reef in fila attraverso lo stretto, con derive, coralli duri e spesso squali e tartarughe.',
      },
      {
        name: 'Abu Nuhas',
        area: 'Golfo di Suez',
        log: 'Relitti dal 1869 al 1983',
        highlight: 'Il "cimitero delle navi": quattro relitti su un solo reef, tutti a profondità ricreative.',
      },
      {
        name: "Sha'ab Um Musk",
        area: 'Mar Rosso settentrionale',
        log: 'Delfini stanziali',
        highlight: 'Reef poco profondo, visitato spesso da un gruppo stanziale di delfini.',
      },
    ],
  },

  home: {
    heroAlt: "VIP Brina di fianco sull'acqua blu profondo",
    h1: 'VIP Brina, crociera subacquea nel Mar Rosso da Sharm el Sheikh',
    est: 'Dal',
    line: 'Una settimana sul Classic North del Mar Rosso, partendo da Sharm el Sheikh.',
    aside: "Ras Mohammed, la Thistlegorm e i relitti di Abu Nuhas. Sette notti su uno yacht di 31 m con posto per 20 sub.",
    seeDates: 'Vedi le date',
    messageUs: 'Scrivici',
    dolphinReef: 'Reef dei delfini',
    logbook: 'Logbook · Voce 01',
    logbookTitle: 'Venti sub, dieci cabine e un equipaggio che conosce questi reef dal <span class="accent">1998</span>.',
    specs: [
      { unit: 'm', label: 'Lunghezza fuori tutto' },
      { unit: '', label: 'Ospiti, max' },
      { unit: '', label: 'Cabine, tutte con bagno' },
      { unit: '/giorno', label: 'Immersioni, più una notturna' },
    ],
    figAlt: "VIP Brina ormeggiata nell'acqua turchese",
    figCaption: 'Fig. 01 · VIP Brina in banchina',
    onboard: 'A bordo',
    onboardTitle: 'Pensata per i gruppi che vogliono la barca <span class="accent">tutta per sé</span>.',
    onboardLead:
      'Un salone rinnovato, due ponti sole, dieci cabine con bagno e un ponte immersioni organizzato perché tre immersioni al giorno non siano mai una corsa.',
    saloonAlt: 'Il salone rinnovato a bordo di VIP Brina',
    saloonCap: 'Salone · rinnovato nel 2022',
    cabinAlt: 'Cabina matrimoniale rinnovata con pannelli in legno',
    cabinCap: 'Cabina matrimoniale',
    deckAlt: 'Zona relax con cuscini a prua',
    deckCap: 'Lounge di prua',
    points: [
      { title: 'Solo noleggio esclusivo', text: 'Niente estranei a bordo. Il vostro gruppo prenota tutta la barca e decide il ritmo.' },
      { title: 'Immersioni per tutti', text: 'Siti famosi, nessuno impegnativo. Ideale per una prima crociera e per i fotografi.' },
      { title: 'Cucina vera', text: "Cucinato a bordo ogni giorno, a buffet. Segnalateci vegetariani e allergie prima della partenza." },
    ],
    boatLink: 'Cabine, piano dei ponti e scheda tecnica',
    diveLog: 'Diario immersioni',
    diveLogTitle: 'Cinque zone. Una <span class="accent">settimana</span>.',
    siteAlts: [
      'Laguna nel Parco Nazionale di Ras Mohammed',
      'Prua della SS Thistlegorm',
      'Anthias sopra il corallo duro',
      'Sub che si preparano sul ponte immersioni',
      'Costa del Sinai vista dal ponte',
    ],
    fullRoute: 'Il percorso completo',
    fromBoat: 'Dalla barca',
    instaLead: "Intervalli di superficie, notturne, le moto della Thistlegorm. Pubblichiamo dalla barca tra un'immersione e l'altra.",
    follow: 'Seguici su Instagram',
    departures: 'Partenze · Sabato',
    datesTitle: 'Scegli la tua <span class="accent">settimana</span>.',
    datesLead:
      'Ogni crociera parte da Sharm el Sheikh di sabato e si prenota come noleggio esclusivo, per diving club, agenzie e gruppi di amici.',
    datesEmptyTitle: "Presto di ritorno dal cantiere. Blocca il tuo <span class=\"accent\">sabato</span>.",
    datesEmptyLead: "VIP Brina è nella manutenzione invernale a Safaga. Le partenze della prossima stagione compariranno qui appena definite.",
    allDates: 'Tutte le date',
    ctaKicker: 'Fino a 20 ospiti · Noleggio esclusivo',
    ctaTitle: 'Porta il tuo gruppo. Alla settimana pensiamo noi.',
    ctaText:
      'Indicaci la settimana e quanti sub siete. Rispondiamo con disponibilità e preventivo, di solito entro un giorno.',
    ctaWhatsapp: 'Scrivici su WhatsApp',
    ctaEnquire: "Invia una richiesta",
    ctaOther: 'Altri modi per contattarci',
  },

  instagram: [
    { alt: 'VIP Brina in navigazione, vista di prua', caption: 'Casa per una settimana' },
    { alt: 'Sub che si preparano sul ponte immersioni', caption: 'Ponte immersioni, 06:30' },
    { alt: 'Anthias su una barriera corallina', caption: 'Stretto di Tiran' },
    { alt: 'Prua della SS Thistlegorm', caption: 'SS Thistlegorm' },
    { alt: 'Lounge del ponte superiore con pouf di notte', caption: 'Ponte superiore di sera' },
    { alt: 'Cabina doppia rinnovata vicino al finestrino', caption: 'Cabina doppia, rinnovata' },
  ],

  boat: {
    title: 'La barca',
    description:
      'VIP Brina: crociera subacquea in legno di 31 m con 10 cabine con bagno per 20 ospiti, Nitrox, due tender RIB e salone rinnovato. Scheda tecnica, cabine e piano dei ponti.',
    heroAlt: 'VIP Brina in navigazione, vista di prua',
    heroTitle: 'La <em class="accent">barca</em>',
    lead: '31 metri, dieci cabine con bagno, venti ospiti. Comoda, ben tenuta e pensata attorno alle immersioni.',
    meta: ['LFT 31 m', '10 cabine', 'Nitrox a bordo', '2 tender RIB', 'Refit 2021–22'],
    lifeOnBoard: 'Vita a bordo',
    decksTitle: 'Quattro ponti, una <span class="accent">routine</span>',
    deck: 'Ponte',
    decks: [
      { name: 'Ponte sole', text: "Lettini e divani all'aperto, con una lounge in ombra per le ore più calde." },
      { name: 'Ponte superiore', text: 'Bar con frigorifero e una lounge in ombra con divani, dove finisce quasi ogni serata.' },
      {
        name: 'Ponte principale',
        text: 'Salone climatizzato con zona pranzo separata, TV, Wi-Fi e impianto audio. A poppa il ponte immersioni con panche, cassette, portabombole e un\'ampia piattaforma di risalita.',
      },
      { name: 'Ponte inferiore', text: 'Sei cabine doppie e la suite matrimoniale di prua, ognuna con il proprio bagno.' },
    ],
    cabinsEyebrow: 'Cabine',
    cabinsTitle: 'Dieci cabine, ognuna con il proprio bagno',
    th: { deck: 'Ponte', cabin: 'Cabina', beds: 'Letti' },
    cabins: [
      { deck: 'Ponte inferiore', name: 'Cabine doppie 1–6', beds: '6 × Doppia', note: '' },
      { deck: 'Ponte inferiore', name: 'Suite di prua 7', beds: '1 × Matrimoniale', note: 'A prua, la cabina più grande del ponte inferiore' },
      { deck: 'Ponte principale', name: 'Cabina 8', beds: '1 × Doppia', note: 'Dietro il salone' },
      { deck: 'Ponte superiore', name: 'Suite 9–10', beds: '2 × Matrimoniale', note: 'Suite vista mare' },
    ],
    amenities: ['Bagno privato con doccia e WC', 'Aria condizionata regolabile in ogni cabina', 'Minibar', 'Asciugamani forniti'],
    planAlt: 'Piano dei ponti di VIP Brina: ponte inferiore, principale, superiore e ponte sole',
    planCaption: 'Fig. 02 · Piano dei ponti. Tocca per ingrandire',
    galleryEyebrow: 'Galleria',
    galleryTitle: 'Dai uno sguardo',
    galleryAlts: [
      "VIP Brina di fianco sull'acqua blu profondo",
      "VIP Brina ormeggiata nell'acqua turchese",
      "VIP Brina all'ancora nell'acqua turchese",
      'VIP Brina in porto in una giornata nuvolosa',
      'Salone rinnovato con divani e tavoli da pranzo',
      'Angolo caffè e tè nel salone',
      'Zona relax con cuscini a prua',
      'Lounge del ponte superiore con pouf di notte',
      'Ponte sole con divani e lettini',
      'Cabina matrimoniale rinnovata con pannelli in legno',
      'Cabina doppia rinnovata vicino al finestrino',
      'Bagno privato della cabina con doccia',
    ],
    includedTitle: 'Incluso',
    included: [
      'Pensione completa: colazione, pranzo, cena',
      'Snack e dolci nel pomeriggio dopo la terza immersione',
      'Acqua, tè, caffè e bibite',
      'Bombole in alluminio da 12 L e piombi',
      'Trasferimenti in tender (RIB) a ogni sito',
      'Menu vegetariani e per allergie su richiesta',
    ],
    extrasTitle: 'Extra',
    extras: ['Nitrox', 'Bombole da 6 L e 15 L', 'Noleggio attrezzatura', 'Tasse del parco marino e portuali', "Mance all'equipaggio"],
    extrasNote: 'Chiedici i prezzi aggiornati degli extra.',
    technical: 'Tecnica',
    specsTitle: 'Scheda tecnica',
    specs: [
      {
        group: 'Scafo e motori',
        rows: [
          ['Lunghezza', '31 m'],
          ['Larghezza', '7 m'],
          ['Pescaggio', '1,60 m'],
          ['Scafo', 'Legno'],
          ['Velocità di crociera', '9–11 nodi'],
          ['Motori', '2 × MAN, 450 CV ciascuno'],
          ['Generatori', '100 kW Cummins, 60 kW John Deere'],
          ['Elettricità', '220 V / 380 V'],
        ],
      },
      {
        group: 'Acqua e carburante',
        rows: [
          ['Serbatoio carburante', '8.000 L'],
          ['Acqua dolce', '12.000 L'],
          ['Dissalatore', '3,2 t / giorno'],
        ],
      },
      {
        group: 'Immersioni',
        rows: [
          ['Compressori', '2 × Bauer, 250 L/min'],
          ['Nitrox', 'Disponibile'],
          ['Bombole', '30 × 12 L in alluminio, DIN / INT'],
          ['Altre bombole', '6 L e 15 L su richiesta (extra)'],
          ['Tender', '2 × 5,40 m, Yamaha 40 CV'],
        ],
      },
      {
        group: 'Navigazione e sicurezza',
        rows: [
          ['Navigazione', 'GPS, radar, ecoscandaglio, chartplotter, radio VHF'],
          ['Zattere di salvataggio', '2 × 25 persone'],
          ['Medicale', 'Kit di primo soccorso, ossigeno 50 L + 7 L'],
          ['Licenze', 'Licenza marittima egiziana, permesso CDWS'],
        ],
      },
    ],
    refit:
      'Manutenzione annuale ogni dicembre nel cantiere di Safaga. Salone, zona pranzo e ponti ricostruiti nel refit 2021–22.',
    askQuote: 'Chiedi un preventivo',
  },

  itineraryPage: {
    title: 'Itinerario Classic North',
    description:
      'Crociera subacquea Classic North da Sharm el Sheikh: Ras Mohammed, SS Thistlegorm, Stretto di Tiran e i relitti di Abu Nuhas, a bordo di VIP Brina.',
    heroAlt: 'Barriera corallina con banchi di anthias nel Mar Rosso settentrionale',
    heroTitle: 'Il <em class="accent">Classic North</em>',
    meta: ['7 notti', 'Fino a 3 immersioni al giorno', '5 zone', 'Reef e relitti'],
    imageAlts: [
      'Laguna turchese nel Parco Nazionale di Ras Mohammed',
      'Prua del relitto della SS Thistlegorm',
      'Barriera corallina con banchi di anthias',
      'Sub che si preparano sul ponte immersioni di VIP Brina',
      'Costa del Sinai vista dal ponte di VIP Brina',
    ],
    planWeek: 'Organizza la tua settimana',
  },

  schedule: {
    title: 'Date e prezzi',
    description:
      'Date di partenza e disponibilità di VIP Brina. Partenze ogni sabato da Sharm el Sheikh, noleggio esclusivo fino a 20 ospiti.',
    eyebrow: 'Ogni sabato · Sharm el Sheikh',
    heading: 'Date e <span class="accent">disponibilità</span>',
    lead: 'VIP Brina naviga solo a noleggio esclusivo per gruppi fino a 20 persone: diving club, agenzie e amici. Una settimana "in opzione" è riservata da un altro gruppo e potrebbe ancora liberarsi.',
    pricesEyebrow: 'Prezzi',
    pricesTitle: 'Un solo prezzo per tutta la barca',
    pricesLead: 'Il prezzo del noleggio dipende dalla stagione e dalla dimensione del gruppo. Inviaci le date e ti mandiamo un preventivo.',
    askQuote: 'Chiedi un preventivo',
    legend: 'Legenda',
    available: 'Disponibile',
    onHold: 'In opzione',
    onHoldLegend: 'In opzione (potrebbe liberarsi)',
    booked: 'Noleggiata',
    lowSeason: 'Bassa stagione',
    enquire: 'Richiedi',
    emptyTitle: "I sabati della prossima stagione aprono presto",
    emptyText: "Dicci la settimana che vuoi e quanti sub siete. Blocchiamo la settimana per il vostro gruppo prima che il calendario sia pubblico e rispondiamo entro un giorno.",
    askDates: "Chiedi di bloccare una settimana",
    ghostRow: "Sab → Sab · 7 notti",
    opening: "In apertura",
  },

  contact: {
    title: 'Contatti e prenotazioni',
    description: 'Chiedi date e prezzi del noleggio esclusivo di VIP Brina: diving club, agenzie e gruppi fino a 20 ospiti.',
    eyebrow: 'Contatti e prenotazioni',
    heading: 'Parlaci del <span class="accent">tuo gruppo</span>',
    lead: 'VIP Brina si prenota a noleggio esclusivo, per diving club, agenzie e gruppi di amici fino a 20 persone. Indicaci settimana e numero di persone e ti risponderemo con disponibilità e preventivo.',
    whatToSend: 'Cosa inviarci',
    tips: [
      'La settimana che preferite. Ogni crociera parte da Sharm el Sheikh di sabato.',
      'Quanti ospiti, fino a 20.',
      "Più o meno il livello d'esperienza del gruppo.",
    ],
    whatsappValue: 'Risposta più rapida',
    email: 'Email',
    phone: 'Telefono',
    instagramValue: (handle: string) => `Scrivi a ${handle}`,
    facebookValue: 'Scrivi alla pagina VIP Brina',
  },

  legal: {
    eyebrow: 'Note legali',
    privacyTitle: 'Informativa sulla privacy',
    privacyDescription: 'Informativa sulla privacy del sito VIP Brina Liveaboard.',
    privacyText: "Testo provvisorio. L'informativa definitiva sarà pubblicata qui prima del lancio.",
    termsTitle: 'Condizioni di prenotazione',
    termsDescription: 'Condizioni di prenotazione e di cancellazione per i noleggi di VIP Brina.',
    termsText: 'Testo provvisorio. Acconto, cancellazione e requisiti per le immersioni saranno pubblicati qui prima del lancio.',
  },
};

export default it;

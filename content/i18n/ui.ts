/**
 * Shared interface text (header, footer, cards, join block). English is the
 * source; Romanian is a draft for Alex's review (docs/romanian-review.md).
 * Experience names stay in English: they are names.
 */

const en = {
  nav: {
    experiences: 'Experiences',
    calendar: 'Calendar',
    fieldNotes: 'Field notes',
    about: 'About',
    home: 'Home',
    manifesto: 'Manifesto',
    menu: 'Menu',
    close: 'Close',
    main: 'Main',
    homeAria: 'TRAX home',
    joinGroup: 'Join the WhatsApp group',
    switchTo: 'Română',
    switchToAria: 'Citește în română',
  },
  footer: {
    title: 'Ride with the collective.',
    body: 'Join the TRAX group on WhatsApp to hear about the next rides, or call us.',
    join: 'Join the WhatsApp group',
    call: 'Call',
    socialAria: 'TRAX on social media',
    footerAria: 'Footer',
    about: 'About',
    manifesto: 'Manifesto',
    contact: 'Contact',
    privacy: 'Privacy',
    calendar: 'Calendar',
    tagline: 'Real terrain. Shared effort. Earned stories.',
  },
  card: {
    postponed: 'Postponed',
    past: 'Past edition',
    was: 'Was ',
    seeDetails: 'See details',
  },
  level: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    srPrefix: 'Difficulty: ',
  },
  day: 'Day',
  join: {
    title: 'How to join',
    steps: [
      'Write to us on WhatsApp.',
      'We reply in a day or two and ask what you ride.',
      'You get the details and confirm your place.',
    ],
    orCall: 'Or call',
  },
  copyLink: { idle: 'Copy link', done: 'Link copied' },
  photos: 'Photos',
  details: 'The details',
};

export type UiDict = typeof en;

const ro: UiDict = {
  nav: {
    experiences: 'Experiențe',
    calendar: 'Calendar',
    fieldNotes: 'Jurnal',
    about: 'Despre',
    home: 'Acasă',
    manifesto: 'Manifest',
    menu: 'Meniu',
    close: 'Închide',
    main: 'Principal',
    homeAria: 'TRAX, pagina principală',
    joinGroup: 'Intră în grupul de WhatsApp',
    switchTo: 'English',
    switchToAria: 'Read in English',
  },
  footer: {
    title: 'Hai la o tură cu noi.',
    body: 'Intră în grupul TRAX de pe WhatsApp ca să afli de următoarele ture, sau sună-ne.',
    join: 'Intră în grupul de WhatsApp',
    call: 'Sună la',
    socialAria: 'TRAX pe rețelele sociale',
    footerAria: 'Subsol',
    about: 'Despre',
    manifesto: 'Manifest',
    contact: 'Contact',
    privacy: 'Confidențialitate',
    calendar: 'Calendar',
    tagline: 'Teren real. Efort împărțit. Povești trăite.',
  },
  card: {
    postponed: 'Amânat',
    past: 'Ediție încheiată',
    was: 'Inițial ',
    seeDetails: 'Vezi detalii',
  },
  level: {
    easy: 'Ușor',
    medium: 'Mediu',
    hard: 'Greu',
    srPrefix: 'Dificultate: ',
  },
  day: 'Ziua',
  join: {
    title: 'Cum vii cu noi',
    steps: [
      'Ne scrii pe WhatsApp.',
      'Îți răspundem în una-două zile și te întrebăm ce motocicletă ai.',
      'Primești detaliile și îți confirmi locul.',
    ],
    orCall: 'Sau sună la',
  },
  copyLink: { idle: 'Copiază linkul', done: 'Link copiat' },
  photos: 'Fotografii',
  details: 'Detalii',
};

export const ui = { en, ro };

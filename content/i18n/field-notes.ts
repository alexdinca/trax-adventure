/** Field notes index, article chrome and the 404 page. Romanian is a draft for Alex's review. */

const en = {
  meta: {
    title: 'Field Notes',
    description: 'Writing from TRAX riders. Dispatches from the terrain, accounts of rides, places, and what stays after the experience.',
    ogTitle: 'Field Notes · TRAX',
  },
  label: 'Field Notes',
  title: 'Dispatches from the Terrain',
  intro: ['Not reports. Not recaps.', 'What stays after the ride.'],
  read: 'Read',
  back: 'Field Notes',
  // Shown only where the article text is in another language than the page.
  languageNote: '',
  notFound: {
    label: '404',
    title: "This trail doesn't exist. But others do.",
    links: { experiences: 'Experiences', calendar: 'Calendar', fieldNotes: 'Field Notes', contact: 'Contact' },
  },
};

const ro: typeof en = {
  meta: {
    title: 'Jurnal',
    description: 'Scrieri ale motocicliștilor TRAX. Însemnări de pe teren, despre ture, locuri și ce rămâne după o experiență.',
    ogTitle: 'Jurnal · TRAX',
  },
  label: 'Jurnal',
  title: 'Însemnări de pe teren',
  intro: ['Nu sunt rapoarte. Nu sunt rezumate.', 'E ce rămâne după tură.'],
  read: 'Citește',
  back: 'Jurnal',
  languageNote: 'Notele din jurnal sunt scrise în engleză.',
  notFound: {
    label: '404',
    title: 'Traseul ăsta nu există. Dar altele, da.',
    links: { experiences: 'Experiențe', calendar: 'Calendar', fieldNotes: 'Jurnal', contact: 'Contact' },
  },
};

export const fieldNotesCopy = { en, ro };

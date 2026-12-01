export interface Experience {
  slug: string;
  name: string;
  location: string;
  country: string;
  dates: string;
  startDate?: string;
  endDate?: string;
  description: string;
  longDescription: string;
  image: string;
  href: string;
  duration: string;
  distanceKm?: number;
  offRoadPercent?: number;
  level: 'intro' | 'intermediate' | 'advanced' | 'expert' | 'multiday';
  /**
   * `postponed` means announced, then pulled, with no new date yet. It is kept
   * distinct from `tbd` — which never had a date — because a rider who already
   * planned around it is owed a different sentence than one who never heard of it.
   */
  status: 'active' | 'upcoming' | 'tbd' | 'postponed';
  /** Card photo, shown at full strength (docs/design-refresh-plan.md §7.4). */
  photo: string;
  photoAlt: string;
  /** CSS object-position for the 4:3 crop, when the default centre crops badly. */
  photoPosition?: string;
  /** The date as the card says it. */
  dateLabel: string;
  /** For a postponed edition: the date that was announced, shown struck through. */
  previousDateLabel?: string;
  /**
   * Plain difficulty marker (plan §7.3). Only where the experience page states
   * it; left out otherwise, never guessed.
   */
  difficulty?: 'easy' | 'medium' | 'hard';
  /** Analytics id for experience_card_click. Unchanged from the old cards. */
  analyticsId: string;
  /**
   * Romanian card text (docs/design-refresh-plan.md §9). Draft for Alex's
   * review. The API and the agent markdown stay English.
   */
  ro: { dateLabel: string; previousDateLabel?: string; description: string; photoAlt: string; duration: string };
}

/** One phrasing, used on every surface that has to say it. */
export const POSTPONED_LABEL = 'Postponed';
export const POSTPONED_NOTE = 'To be rescheduled';

export const experiences: Experience[] = [
  // The order of the five (Alex, 1 Dec 2026). Cards, the API and the agent
  // pages all follow it.
  {
    slug: 'the-ground',
    name: 'The Ground',
    location: 'TCS Racing Park, Bucharest',
    country: 'RO',
    dates: '21st November 2026',
    startDate: '2026-11-21',
    description: 'Where TRAX began. An open training day at TCS Racing Park, and the place we keep coming back to.',
    longDescription: 'The Ground is where the TRAX collective started, a training day at TCS Racing Park in Bucharest. Not a competition. Not a race. A shared day of learning, technical practice, and connection with the same people who show up when the terrain gets difficult.',
    image: '/assets/the-ground/IMG_3217.jpg',
    href: '/the-ground',
    duration: '1 day',
    level: 'intro',
    status: 'active',
    photo: '/assets/the-ground/IMG_3217.jpg',
    photoAlt: 'Riders training at TCS Racing Park',
    dateLabel: '21 November 2026',
    // Alex, 1 Dec 2026: The Ground is easy.
    difficulty: 'easy',
    analyticsId: 'the_ground',
    ro: { dateLabel: '21 noiembrie 2026', description: 'De aici a pornit TRAX. O zi de antrenament deschisă la TCS Racing Park, locul la care ne tot întoarcem.', photoAlt: 'Motocicliști la antrenament la TCS Racing Park', duration: '1 zi' },
  },
  {
    slug: 'dobrogea-calling',
    name: 'Dobrogea Calling',
    location: 'Dobrogea, Romania',
    country: 'RO',
    dates: '1st – 3rd May 2026',
    startDate: '2026-05-01',
    endDate: '2026-05-03',
    // 738 km is the figure on /dobrogea-calling; the old 650 km had drifted.
    description: '738 km across Dobrogea. Ancient terrain, quiet effort, shared discovery. No tour guides, no performance metrics.',
    longDescription: 'Three days through the oldest terrain in Romania. Dobrogea sits east of everything, between the Danube and the Black Sea, shaped by centuries of wind and water. TRAX navigates it without shortcuts, flat limestone plateaus, gorges, river deltas, and long gravel roads that end at places you don\'t find on tourist maps.',
    image: '/assets/dobrogea/dobrogea.jpg',
    href: '/dobrogea-calling',
    duration: '3 days',
    distanceKm: 738,
    level: 'intermediate',
    status: 'active',
    photo: '/assets/dobrogea/dobrogea.jpg',
    photoAlt: 'Dobrogea landscape',
    dateLabel: '1–3 May 2026',
    // Alex, 1 Dec 2026: Dobrogea Calling is easy.
    difficulty: 'easy',
    analyticsId: 'dobrogea_calling',
    ro: { dateLabel: '1–3 mai 2026', description: '738 km prin Dobrogea. Teren vechi, efort liniștit, descoperire împreună. Fără ghizi, fără cronometru.', photoAlt: 'Peisaj din Dobrogea', duration: '3 zile' },
  },
  {
    slug: 'out-there',
    name: 'Out There',
    location: 'Romania',
    country: 'RO',
    dates: '14th – 16th August 2026',
    startDate: '2026-08-14',
    endDate: '2026-08-16',
    description: 'Self-supported off-road riding and remote camping. Ride remote, camp without infrastructure, live intentionally off the bike.',
    longDescription: 'A three-day self-supported expedition into remote terrain. No hotels, no support vehicles, no pre-arranged stops. Riders carry what they need. Camp where it makes sense. The experience is built around the gap between what you brought and what the terrain asks for.',
    image: '/assets/out-there/bliss-there.jpg',
    href: '/out-there',
    duration: '3 days',
    level: 'advanced',
    status: 'active',
    photo: '/assets/out-there/bliss-there.jpg',
    photoAlt: 'Loaded adventure motorcycle on a remote Romanian trail',
    dateLabel: '14–16 August 2026',
    // /out-there: "Medium technical, loaded"
    difficulty: 'medium',
    analyticsId: 'out_there',
    ro: { dateLabel: '14–16 august 2026', description: 'Off-road pe cont propriu și nopți la cort, departe de tot. Mergi departe, dormi fără confort, trăiești cu ce ai pe motocicletă.', photoAlt: 'Motocicletă de adventure încărcată pe o potecă izolată din România', duration: '3 zile' },
  },
  {
    slug: 'carpathian-ridge',
    name: 'Carpathian Ridge',
    location: 'Carpathians, Romania',
    country: 'RO',
    // Postponed 31 Jul 2026: too close behind Out There. No new date yet.
    // startDate and endDate are deliberately absent — the structured data on
    // /experiences is built from them, and publishing a date we are not keeping
    // would put a wrong date in search results and in anyone's calendar.
    dates: 'Postponed · To be rescheduled',
    description: 'Three days of sustained mountain riding in the Carpathians. Fatigue as design. Technical terrain. Honest mountains.',
    longDescription: 'The Carpathians don\'t reward speed. They reward patience, line choice, and a willingness to be genuinely uncomfortable. This three-day experience follows high-altitude ridge trails with long technical sections, significant elevation, and no flat recovery days.',
    image: '/assets/carpathian-ridge/IMG_6451.jpg',
    href: '/carpathian-ridge',
    duration: '3 days',
    level: 'advanced',
    status: 'postponed',
    photo: '/assets/carpathian-ridge/IMG_6451.jpg',
    photoAlt: 'Adventure motorcycle on a Carpathian ridge trail',
    photoPosition: 'center bottom',
    dateLabel: 'To be rescheduled',
    previousDateLabel: '28–30 August 2026',
    // /carpathian-ridge: "Technical, sustained"
    difficulty: 'hard',
    analyticsId: 'carpathian_ridge',
    ro: { dateLabel: 'Urmează o dată nouă', previousDateLabel: '28–30 august 2026', description: 'Trei zile de munte, fără pauză, în Carpați. Oboseala face parte din plan. Teren tehnic. Munți cinstiți.', photoAlt: 'Motocicletă de adventure pe o creastă din Carpați', duration: '3 zile' },
  },
  {
    slug: 'long-way-in',
    name: 'The Long Way In',
    location: 'ACT Romania: Maramureș to Transfăgărășan',
    country: 'RO',
    dates: 'TBD',
    description: '1370km across ACT Romania. Maramureș to Transfăgărășan. 45% off-road. Self-supported. No shortcuts.',
    longDescription: 'The longest TRAX experience. Five days of sustained riding across the ACT Romania route, Adventure Crossing Transylvania. From Maramureș in the north to the Transfăgărășan in the south. 45% off-road. Self-supported with minimal logistics. This is for riders who have earned it.',
    image: '/assets/trax landscape.png',
    href: '/long-way-in',
    duration: '5 days',
    distanceKm: 1370,
    offRoadPercent: 45,
    level: 'expert',
    status: 'upcoming',
    photo: '/assets/trax landscape.png',
    photoAlt: 'Romanian mountain landscape',
    dateLabel: '5 days · dates to be announced',
    // /long-way-in: "Level: Advanced"
    difficulty: 'hard',
    analyticsId: 'long_way_in',
    ro: { dateLabel: '5 zile · datele vor fi anunțate', description: '1370 km pe traseul ACT Romania, din Maramureș până pe Transfăgărășan. 45% off-road. Pe cont propriu. Fără scurtături.', photoAlt: 'Peisaj montan din România', duration: '5 zile' },
  },
];

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

export function getActiveExperiences(): Experience[] {
  return experiences.filter((e) => e.status === 'active');
}

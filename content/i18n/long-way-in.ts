/** /long-way-in. English is the source; Romanian is a draft for Alex's review. */

const en = {
  meta: {
    title: 'The Long Way In · TRAX Adventure',
    description: 'Five days across ACT Romania. 1370km from Maramureș to the Transfăgărășan. Advanced adventure riding through tarmac, gravel, forest roads. Self-supported, group-limited, experience-filtered.',
    ogTitle: 'The Long Way In · TRAX',
    ogDescription: "A five-day traversal of Romania's backbone. No shortcuts. No rush. No performance.",
  },
  hero: {
    photoAlt: 'Romanian mountain landscape',
    kicker: 'Five days. One country.',
    plain: 'A five-day TRAX experience across ACT Romania',
    tagline: 'Five days. One country. No shortcuts.',
  },
  facts: {
    where: { label: 'Where', value: 'Maramureș → Transfăgărășan', note: 'Start in the Maramureș area, finish at Bâlea' },
    length: { label: 'Length', value: '5 days', note: '~1370 km, ~45% off-road (conditions dependent)' },
    level: { label: 'Level', note: 'Advanced' },
    sleeping: { label: 'Sleeping', value: 'Small hotels & guesthouses', note: 'Camping optional' },
    bike: { label: 'Bike', value: 'Adventure / dual-sport', note: 'Properly equipped' },
    group: { label: 'Group size', value: 'Limited', note: 'Group size is intentionally limited' },
    support: { label: 'Support', value: 'Self-supported', note: 'With TRAX coordination' },
    language: { label: 'Language', value: 'Romanian / English' },
  },
  what: {
    label: 'The Purpose',
    title: 'This Is Not About Crossing Romania',
    paras: [
      'ACT Romania already maps the land. TRAX maps the experience.',
      "The Long Way In is a deliberate five-day traversal of Romania's backbone, from Maramureș to the high ridges of the Southern Carpathians. It is designed to slow you down, stretch your endurance, and let the country work on you.",
      'No shortcuts. No rush. No performance.',
    ],
    routeTitle: 'From the North, Into the Spine',
    route: [
      'This experience follows the official ACT Romania track, newly scouted and refined to preserve its spirit.',
      "Wooden churches in Maramureș. Painted monasteries in Bucovina. Transylvania's farmland and citadels. The quiet ridges of the Apuseni. The route ends high, on Transalpina and Transfăgărășan.",
    ],
    terrainLabel: 'Terrain:',
    terrain: 'tarmac, gravel, forest roads, rocks, mud.',
    noteLabel: 'Note',
    note: 'Riders must respect all local regulations and border areas. No off-track riding.',
    daysTitle: 'How the Days Flow',
    days: [
      { label: 'Morning', text: 'Quiet starts. Route context. Weather and terrain notes. Coffee before noise.' },
      { label: 'Riding', text: 'Ride your rhythm. Regroup naturally. No racing, no pressure, no hierarchy.' },
      { label: 'Evening', text: 'Food, stories, rest. Phones down when it matters. Some moments stay undocumented.' },
    ],
  },
  who: {
    title: 'This Experience Has a Filter',
    forTitle: 'This Is For',
    forItems: ['Experienced adventure riders', 'People comfortable with discomfort', 'Riders who value depth over highlights', 'Those ready for five demanding days'],
    notTitle: 'This Is Not For',
    notItems: ['First-time off-road riders', 'Content-first mindsets', 'Those in a hurry', 'Riders looking for hand-holding'],
    togetherTitle: 'How We Ride Together',
    together: [
      'Group size is intentionally limited.',
      'Everyone rides their own bike. Everyone carries their own responsibility. Once the helmet is on, everyone is equal.',
      'Ego stays behind. Presence comes first.',
    ],
    closing: ["You won't remember every kilometer.", "You'll remember the ones that nearly stopped you."],
  },
  join: {
    label: 'Request Access',
    intro: [
      'The Long Way In is not a mass experience.',
      'Participation is limited to preserve pace, safety, and group dynamic. Access is granted based on experience and alignment, not speed or status.',
    ],
  },
};

const ro: typeof en = {
  meta: {
    title: 'The Long Way In · TRAX',
    description: 'Cinci zile pe traseul ACT Romania. 1370 km din Maramureș până pe Transfăgărășan. Adventure pentru avansați, pe asfalt, pietriș și drumuri forestiere. Pe cont propriu, grup limitat, acces după experiență.',
    ogTitle: 'The Long Way In · TRAX',
    ogDescription: 'Cinci zile de-a lungul șirei spinării României. Fără scurtături. Fără grabă. Fără spectacol.',
  },
  hero: {
    photoAlt: 'Peisaj montan din România',
    kicker: 'Cinci zile. O țară.',
    plain: 'O experiență TRAX de cinci zile pe traseul ACT Romania',
    tagline: 'Cinci zile. O țară. Fără scurtături.',
  },
  facts: {
    where: { label: 'Unde', value: 'Maramureș → Transfăgărășan', note: 'Plecare din zona Maramureșului, sosire la Bâlea' },
    length: { label: 'Durată', value: '5 zile', note: '~1370 km, ~45% off-road (în funcție de condiții)' },
    level: { label: 'Nivel', note: 'Avansat' },
    sleeping: { label: 'Cazare', value: 'Hoteluri mici și pensiuni', note: 'Cortul e opțional' },
    bike: { label: 'Motocicletă', value: 'Adventure / dual-sport', note: 'Echipată cum trebuie' },
    group: { label: 'Grup', value: 'Limitat', note: 'Grupul e mic, intenționat' },
    support: { label: 'Asistență', value: 'Pe cont propriu', note: 'Cu coordonare TRAX' },
    language: { label: 'Limbă', value: 'Română / engleză' },
  },
  what: {
    label: 'Rostul',
    title: 'Nu e despre a traversa România',
    paras: [
      'ACT Romania a cartografiat deja pământul. TRAX cartografiază experiența.',
      'The Long Way In e o traversare de cinci zile, făcută cu intenție, de-a lungul șirei spinării României, din Maramureș până pe crestele Carpaților Meridionali. E gândită să te încetinească, să-ți întindă rezistența și să lase țara să lucreze asupra ta.',
      'Fără scurtături. Fără grabă. Fără spectacol.',
    ],
    routeTitle: 'Din nord, pe șira spinării',
    route: [
      'Experiența urmează traseul oficial ACT Romania, recunoscut din nou și ajustat ca să-și păstreze spiritul.',
      'Biserici de lemn în Maramureș. Mănăstiri pictate în Bucovina. Satele și cetățile Transilvaniei. Crestele liniștite ale Apusenilor. Traseul se încheie sus, pe Transalpina și Transfăgărășan.',
    ],
    terrainLabel: 'Teren:',
    terrain: 'asfalt, pietriș, drumuri forestiere, pietre, noroi.',
    noteLabel: 'De reținut',
    note: 'Respectăm toate regulile locale și zonele de frontieră. Nu ieșim de pe traseu.',
    daysTitle: 'Cum curg zilele',
    days: [
      { label: 'Dimineața', text: 'Începuturi liniștite. Ce urmează pe traseu. Vremea și terenul. Cafeaua înainte de zgomot.' },
      { label: 'Pe drum', text: 'Mergi în ritmul tău. Ne regrupăm natural. Fără întreceri, fără presiune, fără ierarhie.' },
      { label: 'Seara', text: 'Mâncare, povești, odihnă. Telefoanele jos când contează. Unele momente rămân nefilmate.' },
    ],
  },
  who: {
    title: 'Experiența asta are un filtru',
    forTitle: 'E pentru',
    forItems: ['Motocicliști de adventure cu experiență', 'Oameni care se împacă cu disconfortul', 'Cei care pun profunzimea înaintea momentelor de vârf', 'Cei pregătiți pentru cinci zile grele'],
    notTitle: 'Nu e pentru',
    notItems: ['Cei care fac off-road prima dată', 'Cei care vin pentru conținut', 'Cei grăbiți', 'Cei care vor să fie ținuți de mână'],
    togetherTitle: 'Cum mergem împreună',
    together: [
      'Grupul e mic, intenționat.',
      'Fiecare merge pe motocicleta lui. Fiecare își duce propria responsabilitate. Cu casca pe cap, toți suntem egali.',
      'Orgoliul rămâne acasă. Prezența e pe primul loc.',
    ],
    closing: ['Nu o să ții minte fiecare kilometru.', 'O să-i ții minte pe cei care aproape te-au oprit.'],
  },
  join: {
    label: 'Cere acces',
    intro: [
      'The Long Way In nu e o experiență pentru mulțime.',
      'Locurile sunt puține, ca să păstrăm ritmul, siguranța și dinamica grupului. Accesul se dă după experiență și potrivire, nu după viteză sau statut.',
    ],
  },
};

export const longWayInCopy = { en, ro };

/**
 * Home page copy. English is the source; Romanian is a draft for Alex's review.
 * **double asterisks** mark emphasis (rendered by rich() in lib/i18n).
 */

const en = {
  meta: {
    title: 'TRAX. Terrain Leads.',
    description: 'A culture of intentional progression, built around terrain, presence and earned stories. Romania.',
  },
  hero: {
    title: "Real adventure doesn't entertain",
    titleAccent: 'It transforms',
    plain: 'Adventure and off-road motorcycle rides in Romania, in small groups.',
    seeRides: 'See the rides',
    joinGroup: 'Join the WhatsApp group',
    est: 'Est. 2025 · Romania',
    photoAlt: 'Riders with loaded adventure motorcycles on a hillside in low sun',
  },
  next: {
    label: 'Next ride',
    noneTitle: 'No date is set yet for the next ride.',
    noneBody: 'The calendar shows the adventure and off-road events we are following in Romania.',
    seeCalendar: 'See the calendar',
    where: 'Where',
    length: 'Length',
    level: 'Level',
  },
  tiles: {
    heading: 'Where to go next',
    findRide: 'Find a ride',
    calendar: 'See the calendar',
    fieldNotes: 'Read field notes',
  },
  why: {
    label: 'Why TRAX Exists',
    title: "We don't sell trips. We create conditions.",
    paras: [
      'TRAX designs real-world adventure experiences built around uncertainty, effort and shared challenging terrain.',
      'Conditions where comfort disappears, plans change and people have to pay attention.',
      'Modern life removed friction, and with it, meaning. Adventure became content. Routes replaced exploration. Comfort disguised itself as courage.',
      'TRAX exists to reintroduce friction on purpose. Not to escape life. To notice it again.',
    ],
    photoAlt: 'Rider looking at landscape',
    createLabel: 'Our Output',
    createTitle: 'What We Create',
    create: [
      { title: 'Experiences, Not Trips', body: 'No fixed outcomes. No guaranteed comfort. Each TRAX experience is designed around terrain, conditions and the people who show up.', line: "You don't consume it. You earn it." },
      { title: 'Shared Effort', body: 'We move together. We solve together. We slow down for the group.', line: "Ego doesn't survive long here." },
      { title: 'Earned Stories', body: 'Nothing staged. Nothing optimized for views.', line: "If there's a story, it's because something real happened." },
    ],
    forLabel: 'The Filters',
    forTitle: 'Who TRAX Is For',
    forItems: [
      'understand that discomfort reveals character',
      "don't need medals to validate effort",
      'value presence over performance',
      "want stories they don't have to exaggerate",
    ],
    forNote: "If you're looking for guarantees, itineraries or applause, this isn't it.",
    notTitle: 'Who We Are Not',
    notItems: ['We are not a tour operator', 'We are not a training school', 'We are not an influencer brand'],
    notNote: "TRAX is what's left when you **remove all three.**",
    ethosLabel: 'The Ethos',
    over: 'over',
    ethos: [
      { first: 'Terrain', last: 'trophies' },
      { first: 'Presence', last: 'performance' },
      { first: 'Trust', last: 'ego' },
      { first: 'Experience', last: 'exposure' },
    ],
    ethosNote: 'These are not slogans. They are filters.',
    readManifesto: 'Read the manifesto',
  },
  collective: {
    label: 'Community',
    title: 'The Collective',
    paras: [
      "TRAX is not built around an audience. It's built around a collective.",
      'Riders, explorers and individuals who show up fully for the terrain, for each other and for themselves.',
    ],
    line: 'Earn the story. Share the effort. Carry it out.',
    founderLabel: 'Founder',
    founderRole: 'Adventure Rider',
    founderAlt: 'Alex, founder of TRAX',
    founder: [
      'Alex builds TRAX as a response to the dilution of adventure.',
      'An adventure rider, he designs environments where people are tested and connection forms naturally.',
      "TRAX is not his image. It's his answer.",
    ],
  },
};

const ro: typeof en = {
  meta: {
    // Alex, 1 Dec 2026: stays in English.
    title: 'TRAX. Terrain Leads.',
    description: 'Ture de adventure și off-road pe motocicletă în România, în grupuri mici. Teren real, efort împărțit, povești trăite.',
  },
  hero: {
    // "nu te distrează" read as "isn't fun" (Alex). The idea: not a show.
    title: 'Aventura adevărată nu e spectacol',
    titleAccent: 'Te schimbă',
    plain: 'Ture de adventure și off-road pe motocicletă, prin România, în grupuri mici.',
    seeRides: 'Vezi turele',
    joinGroup: 'Intră în grupul de WhatsApp',
    est: 'Din 2025 · România',
    photoAlt: 'Motocicliști cu motociclete de adventure încărcate, pe un deal, în lumina de seară',
  },
  next: {
    label: 'Următoarea tură',
    noneTitle: 'Încă nu avem o dată pentru următoarea tură.',
    noneBody: 'În calendar găsești evenimentele de adventure și off-road din România pe care le urmărim.',
    seeCalendar: 'Vezi calendarul',
    where: 'Unde',
    length: 'Durată',
    level: 'Nivel',
  },
  tiles: {
    heading: 'Unde mergi mai departe',
    findRide: 'Alege o tură',
    calendar: 'Vezi calendarul',
    fieldNotes: 'Citește jurnalul',
  },
  why: {
    label: 'De ce există TRAX',
    title: 'Nu vindem excursii. Creăm condiții.',
    paras: [
      'TRAX face experiențe de aventură reale, construite pe necunoscut, pe efort și pe teren greu, parcurs împreună.',
      'Condiții în care confortul dispare, planurile se schimbă și trebuie să fii atent.',
      'Viața de azi a scos frecarea din drum, și odată cu ea, sensul. Aventura a devenit conținut. Traseele gata făcute au luat locul explorării. Confortul a început să se dea drept curaj.',
      'TRAX există ca să pună frecarea la loc, intenționat. Nu ca să fugi de viață. Ca s-o simți din nou.',
    ],
    photoAlt: 'Motociclist care privește peisajul',
    createLabel: 'Ce facem',
    createTitle: 'Ce construim',
    create: [
      { title: 'Experiențe, nu excursii', body: 'Fără rezultat garantat. Fără confort garantat. Fiecare experiență TRAX pornește de la teren, de la condiții și de la oamenii care vin.', line: 'Nu o cumperi. O câștigi.' },
      { title: 'Efort împărțit', body: 'Mergem împreună. Rezolvăm împreună. Încetinim pentru grup.', line: 'Orgoliul nu rezistă mult aici.' },
      { title: 'Povești trăite', body: 'Nimic regizat. Nimic făcut pentru vizualizări.', line: 'Dacă există o poveste, e pentru că s-a întâmplat ceva real.' },
    ],
    forLabel: 'Filtrul',
    forTitle: 'Pentru cine e TRAX',
    forItems: [
      'înțeleg că disconfortul arată cine ești',
      'n-au nevoie de medalii ca să-și simtă efortul',
      'pun prezența înaintea performanței',
      'vor povești pe care să nu fie nevoie să le umfle',
    ],
    forNote: 'Dacă cauți garanții, itinerarii sau aplauze, nu e aici.',
    notTitle: 'Ce nu suntem',
    notItems: ['Nu suntem agenție de turism', 'Nu suntem școală de pilotaj', 'Nu suntem un brand de influenceri'],
    notNote: 'TRAX e ce rămâne când **le scoți pe toate trei.**',
    ethosLabel: 'Ce ne ghidează',
    over: 'înaintea',
    ethos: [
      { first: 'Terenul', last: 'trofeelor' },
      { first: 'Prezența', last: 'performanței' },
      { first: 'Încrederea', last: 'orgoliului' },
      { first: 'Experiența', last: 'expunerii' },
    ],
    ethosNote: 'Nu sunt sloganuri. Sunt filtre.',
    readManifesto: 'Citește manifestul',
  },
  collective: {
    label: 'Comunitate',
    title: 'Colectivul',
    paras: [
      'TRAX nu e construit în jurul unui public. E construit în jurul unui colectiv.',
      'Motocicliști, exploratori și oameni care vin cu totul: pentru teren, unii pentru alții și pentru ei înșiși.',
    ],
    line: 'Câștigă povestea. Împarte efortul. Du-o până la capăt.',
    founderLabel: 'Fondator',
    founderRole: 'Adventure rider',
    founderAlt: 'Alex, fondatorul TRAX',
    founder: [
      'Alex construiește TRAX ca răspuns la o aventură tot mai diluată.',
      'Motociclist de adventure, creează contexte în care oamenii sunt puși la încercare, iar legăturile se formează de la sine.',
      'TRAX nu e imaginea lui. E răspunsul lui.',
    ],
  },
};

export const homeCopy = { en, ro };

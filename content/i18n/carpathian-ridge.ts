/** /carpathian-ridge. English is the source; Romanian is a draft for Alex's review. */

const en = {
  meta: {
    title: 'Carpathian Ridge · TRAX',
    description: 'Postponed, to be rescheduled. Three days of sustained mountain riding in the Romanian Carpathians. Technical terrain, no support, experienced riders only. An endurance, not an escape.',
  },
  hero: {
    photoAlt: 'Loaded KTM adventure motorcycle on a ridge above a mountain lake in the Carpathians',
    kicker: 'A TRAX Experience · Romania',
    plain: 'Three days of sustained mountain riding in the Romanian Carpathians.',
    tagline: 'An endurance, not an escape.',
  },
  facts: {
    when: { label: 'When', value: 'Postponed', note: 'To be rescheduled' },
    where: { label: 'Where', value: 'Sibiu → Ranca', note: 'Cabana nights, mountain days' },
    length: { label: 'Length', value: '3 days / 2 nights' },
    level: { label: 'Level', note: 'Technical, sustained' },
    bike: { label: 'Bike', value: 'Maxitrail or enduro', note: 'Experienced riders only' },
    sleeping: { label: 'Sleeping', value: 'Sibiu, then Ranca', note: 'Two nights, two roofs' },
    support: { label: 'Support', value: 'None', note: 'You and your bike' },
    group: { label: 'Group size', value: 'Small group' },
  },
  what: {
    label: 'The Experience',
    title: 'What This Is',
    pillars: [
      { title: 'Sustained Mountain Riding', body: 'Not one hard section. Three days of consistency. Forest and alpine trails, long technical climbs, changing grip and altitude. Fatigue is part of the design.' },
      { title: 'Skill Under Pressure', body: "Physical fatigue, mental load, decisions that have to be right the first time. You don't conquer this terrain. You adapt to it." },
      { title: 'Shared Responsibility', body: "The mountains don't allow shortcuts. We ride as a group, manage risk together, finish together. Strength here isn't loud. It's reliable." },
    ],
    whyLabel: 'The Character',
    whyTitle: 'Why the Carpathians',
    why: [
      "The Carpathians don't impress loudly. **They wear you down.**",
      'Long forest climbs. Narrow ridgelines. Rocky descents that punish impatience. Weather that changes the rules mid-day.',
      'These are the same trails that hosted the **KTM Europe Adventure Rally** in 2025. Not because they are friendly. Because they are honest.',
      'Here, skill matters. **Judgment matters more.**',
    ],
    photoAlt: 'Cockpit point of view riding a rocky ridgeline trail',
  },
  days: {
    label: 'The Flow',
    title: 'Three Days',
    items: [
      { title: 'Into the Forest', route: 'Sibiu → Sibiu', body: 'The group forms in the Sibiu area and the mountains start immediately. Forest roads first, then the terrain sharpens. The day ends back in Sibiu. A real bed, because tomorrow asks for everything.' },
      { title: 'The Ridge', route: 'Sibiu → Ranca', body: 'The long day. The group moves south through the high country toward Ranca, climbing into alpine terrain where the trees stop and the exposure starts. You arrive at the cabana tired in a way a day ride never makes you. That was the intention.' },
      { title: 'The Way Down', body: "The mountains don't get easier on the last day. You do the same work with less in the tank, and that is the actual test. By afternoon the trails release you back to asphalt, and everyone rides home carrying the same three days." },
    ],
    nightsLabel: 'The Nights',
    nightsTitle: 'Recovery Is Part of the Design',
    nights: [
      'Two nights, two roofs. Sibiu, then a cabana in Ranca.',
      "This is not comfort. **It's arithmetic.** Three days of technical mountain riding require real recovery, and the terrain takes everything a camp would have asked of you.",
      'Evenings are quiet. Stories are short. **Sleep is earned.**',
    ],
  },
  who: {
    label: 'The Filter',
    title: 'Who This Is For',
    intro: 'Carpathian Ridge is not a first TRAX experience.',
    forLead: 'It requires experienced maxitrail and enduro riders who:',
    items: ['are comfortable riding tired', 'can manage a heavy bike in technical terrain', 'respect mountain conditions and changing weather', 'understand group discipline'],
    note: 'There is no support crew, no chase vehicle, no luggage transfer. You, your bike, and your judgment. **Access is reviewed, not sold.**',
    notTitle: 'What This Is Not',
    notItems: ['Not a race', 'Not a guided tour', 'Not a training camp', 'Not a place to learn the basics'],
  },
  photos: {
    a: 'Loaded adventure motorcycle on winding gravel through the hills',
    b: 'Loaded adventure motorcycle at the top of the ridge with mountain ranges to the horizon',
  },
  join: {
    label: 'Tell me when it runs',
    intro: [
      'Carpathian Ridge runs with a small group. The mountains set the limit, not the marketing.',
      'This one has been postponed. There is no new date yet, and there will not be one until it can be ridden properly.',
      'When it is set, it appears here first.',
    ],
    stickyPrefix: 'Postponed',
  },
};

const ro: typeof en = {
  meta: {
    title: 'Carpathian Ridge · TRAX',
    description: 'Amânat, urmează o dată nouă. Trei zile de munte, fără pauză, în Carpații României. Teren tehnic, fără asistență, doar pentru motocicliști cu experiență. O probă de anduranță, nu o evadare.',
  },
  hero: {
    photoAlt: 'Motocicletă KTM de adventure încărcată, pe o creastă deasupra unui lac de munte din Carpați',
    kicker: 'O experiență TRAX · România',
    plain: 'Trei zile de munte, fără pauză, în Carpații României.',
    tagline: 'O probă de anduranță, nu o evadare.',
  },
  facts: {
    when: { label: 'Când', value: 'Amânat', note: 'Urmează o dată nouă' },
    where: { label: 'Unde', value: 'Sibiu → Rânca', note: 'Nopțile la cabană, zilele pe munte' },
    length: { label: 'Durată', value: '3 zile / 2 nopți' },
    level: { label: 'Nivel', note: 'Tehnic, fără pauză' },
    bike: { label: 'Motocicletă', value: 'Maxitrail sau enduro', note: 'Doar pentru motocicliști cu experiență' },
    sleeping: { label: 'Cazare', value: 'Sibiu, apoi Rânca', note: 'Două nopți, două acoperișuri' },
    support: { label: 'Asistență', value: 'Fără', note: 'Tu și motocicleta ta' },
    group: { label: 'Grup', value: 'Grup mic' },
  },
  what: {
    label: 'Experiența',
    title: 'Ce este',
    pillars: [
      { title: 'Munte, zi după zi', body: 'Nu o singură porțiune grea. Trei zile la rând. Trasee prin pădure și în golul alpin, urcări tehnice lungi, aderență și altitudine care se schimbă. Oboseala face parte din plan.' },
      { title: 'Tehnică sub presiune', body: 'Oboseală fizică, încărcare mentală, decizii care trebuie să fie bune din prima. Terenul ăsta nu-l cucerești. Te adaptezi la el.' },
      { title: 'Responsabilitate împărțită', body: 'Muntele nu te lasă să tai pe scurtătură. Mergem în grup, gestionăm riscul împreună, terminăm împreună. Puterea aici nu face zgomot. E de încredere.' },
    ],
    whyLabel: 'Caracterul',
    whyTitle: 'De ce Carpații',
    why: [
      'Carpații nu te impresionează zgomotos. **Te macină.**',
      'Urcări lungi prin pădure. Creste înguste. Coborâri pe pietre care pedepsesc graba. O vreme care schimbă regulile la jumătatea zilei.',
      'Sunt aceleași trasee pe care s-a ținut **KTM Europe Adventure Rally** în 2025. Nu pentru că sunt prietenoase. Pentru că sunt cinstite.',
      'Aici, tehnica contează. **Judecata contează mai mult.**',
    ],
    photoAlt: 'Vedere de pe motocicletă pe o creastă cu pietre',
  },
  days: {
    label: 'Ritmul',
    title: 'Trei zile',
    items: [
      { title: 'În pădure', route: 'Sibiu → Sibiu', body: 'Grupul se strânge în zona Sibiului și muntele începe imediat. Întâi drumuri forestiere, apoi terenul se înăsprește. Ziua se încheie tot la Sibiu. Un pat adevărat, pentru că mâine ți se cere tot.' },
      { title: 'Creasta', route: 'Sibiu → Rânca', body: 'Ziua lungă. Grupul merge spre sud, prin zona înaltă, către Rânca, urcând în golul alpin, acolo unde se termină pădurea și începe expunerea. Ajungi la cabană obosit cum nu te face nicio tură de o zi. Asta a fost intenția.' },
      { title: 'Coborârea', body: 'Muntele nu devine mai ușor în ultima zi. Faci aceeași muncă, dar cu rezervorul mai gol, și ăsta e adevăratul test. Pe după-amiază traseele te lasă înapoi pe asfalt și fiecare pleacă acasă cu aceleași trei zile în spate.' },
    ],
    nightsLabel: 'Nopțile',
    nightsTitle: 'Odihna face parte din plan',
    nights: [
      'Două nopți, două acoperișuri. Sibiu, apoi o cabană la Rânca.',
      'Nu e confort. **E calcul.** Trei zile de munte tehnic cer odihnă adevărată, iar terenul îți ia tot ce ți-ar fi cerut un cort.',
      'Serile sunt liniștite. Poveștile, scurte. **Somnul e câștigat.**',
    ],
  },
  who: {
    label: 'Filtrul',
    title: 'Pentru cine e',
    intro: 'Carpathian Ridge nu e prima ta experiență TRAX.',
    forLead: 'E pentru motocicliști de maxitrail și enduro cu experiență, care:',
    items: ['merg bine și obosiți', 'pot stăpâni o motocicletă grea pe teren tehnic', 'respectă condițiile de la munte și vremea care se schimbă', 'înțeleg disciplina de grup'],
    note: 'Nu există echipă de suport, mașină de însoțire sau transfer de bagaje. Tu, motocicleta ta și judecata ta. **Accesul se analizează, nu se vinde.**',
    notTitle: 'Ce nu este',
    notItems: ['Nu e cursă', 'Nu e tură ghidată', 'Nu e tabără de antrenament', 'Nu e locul unde înveți bazele'],
  },
  photos: {
    a: 'Motocicletă de adventure încărcată, pe un drum de pietriș printre dealuri',
    b: 'Motocicletă de adventure încărcată, sus pe creastă, cu munții până la orizont',
  },
  join: {
    label: 'Anunță-mă când se ține',
    intro: [
      'Carpathian Ridge se face cu un grup mic. Limita o pune muntele, nu marketingul.',
      'Ediția asta a fost amânată. Nu avem încă o dată nouă și nu vom avea până nu se poate face cum trebuie.',
      'Când o stabilim, o anunțăm întâi aici.',
    ],
    stickyPrefix: 'Amânat',
  },
};

export const carpathianRidgeCopy = { en, ro };

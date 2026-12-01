/** /out-there. English is the source; Romanian is a draft for Alex's review. */

const en = {
  meta: {
    title: 'Out There · TRAX',
    description: 'Three days, two nights. A self-supported ride through Carpathian trails to a camp at the top of the wilderness. Carry what matters. Leave the rest behind.',
  },
  hero: {
    photoAlt: 'Loaded adventure motorcycle on a remote Romanian trail',
    kicker: 'A TRAX Experience · Romania',
    plain: 'Three days, two nights. A self-supported ride through Carpathian trails to a camp at the top of the wilderness.',
    tagline: 'Carry what matters. Leave the rest behind.',
  },
  facts: {
    when: { label: 'When', value: '14–16 August 2026' },
    length: { label: 'Length', value: '3 days / 2 nights' },
    where: { label: 'Where', value: 'Bucharest & back', note: 'Self-supported, loaded' },
    level: { label: 'Level', note: 'Medium technical, loaded' },
    sleeping: { label: 'Sleeping', value: 'Cabana, then wild camp', note: 'Two nights' },
    terrain: { label: 'Terrain', value: 'Carpathian trails', note: 'Real climbs, rocks and loose surfaces' },
    group: { label: 'Group size', value: 'Small group', note: 'To protect safety, silence and flow' },
  },
  what: {
    label: 'The Experience',
    title: 'What This Is',
    pillars: [
      { title: 'Self-Supported', body: "Everything you need comes on the bike. Everything you don't stays home. Packing is the first test, and it starts before the engine does." },
      { title: 'The Moving Camp', body: 'No base camp. No returning to the same spot. Each night you sleep somewhere new, and each morning the camp folds back onto the bike.' },
      { title: 'Loaded Riding', body: 'Carpathian trails with real climbs, rocks and loose surfaces. Medium technical terrain that gets a full vote on how your bike is packed.' },
    ],
    whyLabel: 'The Threshold',
    whyTitle: 'Why Out There Exists',
    why: [
      'Every rider reaches a point where day rides stop being enough. Not because the riding got boring. **Because coming home started feeling too easy.**',
      'Out There is the first threshold. Three days, two nights. You leave Bucharest with everything you need strapped to the bike, and for one weekend, **home is wherever you stop.**',
      "You don't need much. **Comfort is negotiable.**",
    ],
    photoAlt: 'Aerial view of a rider on a valley road',
  },
  days: {
    label: 'The Flow',
    title: 'Three Days',
    items: [
      { title: 'The Ride In', route: 'Bucharest → Cabana Cheia', body: 'Bucharest fades behind you. Asphalt turns to trail, and the trail starts asking questions early. You arrive at Cabana Cheia with daylight to spare. A hot meal at the table, then a roof or a tent, your call. The first night teaches you what you forgot to pack.' },
      { title: 'Up There', body: 'Morning coffee, then the camp disappears into the bags. A full day of trails, and by evening you climb. The second camp sits at the top of the wilderness. Away from roads, signal and noise. This is the night the experience is named after.' },
      { title: 'The Way Back', body: "No alarm. Slow coffee, cold hands. Some exploration on the descent, easier than what you climbed, but still the Carpathians. Then the trail becomes asphalt and Bucharest returns. The ride back always feels different. That's the point." },
    ],
    nightLabel: 'The Night',
    nightTitle: 'Intentionally Undocumented',
    night: [
      'The high camp is wild. No infrastructure, no facilities, no backup plan parked nearby.',
      'Phones stay away. Cameras stay down. **The nights are intentionally undocumented.**',
    ],
    nightQuote: 'What you remember without a camera is what you actually keep.',
  },
  who: {
    label: 'The Filter',
    title: 'Who This Is For',
    intro: 'Out There is a first night in the wild, not a first ride off-road.',
    forLead: 'For riders who:',
    items: ['have solid off-road fundamentals and want to add the overnight', 'can handle climbs, rocks and loose terrain on a loaded bike', 'value simplicity over equipment', 'can carry their own weight, literally'],
    note: 'The camping is the threshold. The riding is not. **Access is granted on mindset and ability, both.**',
    notTitle: 'What This Is Not',
    notItems: ['Not a camping course', 'Not a survival test', 'Not a guided tour', 'Not glamping. Not even close.'],
  },
  bring: {
    label: 'Your Responsibility',
    title: 'Pack Light. Pack Right.',
    paras: [
      'Your shelter, your gear, your essentials. A detailed packing list is provided after access is granted.',
      "**If you're questioning whether you need it, you don't.** Excess becomes obvious on the first climb.",
    ],
  },
  photos: { a: 'Loaded motorcycle in a high meadow at evening', b: 'Rider standing above a lake' },
  join: {
    label: 'Request Access',
    intro: ['Out There runs with a small group to protect safety, silence and flow.', "If this resonates, you'll know it."],
  },
};

const ro: typeof en = {
  meta: {
    title: 'Out There · TRAX',
    description: 'Trei zile, două nopți. O tură pe cont propriu pe trasee din Carpați, până la o tabără sus, în sălbăticie. Iei ce contează. Restul rămâne acasă.',
  },
  hero: {
    photoAlt: 'Motocicletă de adventure încărcată pe o potecă izolată din România',
    kicker: 'O experiență TRAX · România',
    plain: 'Trei zile, două nopți. O tură pe cont propriu pe trasee din Carpați, până la o tabără sus, în sălbăticie.',
    tagline: 'Iei ce contează. Restul rămâne acasă.',
  },
  facts: {
    when: { label: 'Când', value: '14–16 august 2026' },
    length: { label: 'Durată', value: '3 zile / 2 nopți' },
    where: { label: 'Unde', value: 'București și înapoi', note: 'Pe cont propriu, cu bagajul pe motocicletă' },
    level: { label: 'Nivel', note: 'Tehnic mediu, cu motocicleta încărcată' },
    sleeping: { label: 'Cazare', value: 'Cabană, apoi cort în sălbăticie', note: 'Două nopți' },
    terrain: { label: 'Teren', value: 'Trasee din Carpați', note: 'Urcări adevărate, pietre și teren moale' },
    group: { label: 'Grup', value: 'Grup mic', note: 'Pentru siguranță, liniște și ritm' },
  },
  what: {
    label: 'Experiența',
    title: 'Ce este',
    pillars: [
      { title: 'Pe cont propriu', body: 'Tot ce-ți trebuie vine pe motocicletă. Tot ce nu-ți trebuie rămâne acasă. Bagajul e primul test și începe înainte să pornești motorul.' },
      { title: 'Tabăra care se mută', body: 'Fără tabără de bază. Nu te întorci în același loc. Dormi în fiecare noapte în alt loc, iar dimineața tabăra se strânge înapoi pe motocicletă.' },
      { title: 'Off-road cu bagaj', body: 'Trasee din Carpați cu urcări adevărate, pietre și teren moale. Teren tehnic mediu, care are un cuvânt greu de spus despre cum ți-ai făcut bagajul.' },
    ],
    whyLabel: 'Pragul',
    whyTitle: 'De ce există Out There',
    why: [
      'Orice motociclist ajunge la un punct în care turele de o zi nu mai sunt de ajuns. Nu pentru că mersul a devenit plictisitor. **Ci pentru că întoarcerea acasă a început să pară prea ușoară.**',
      'Out There e primul prag. Trei zile, două nopți. Pleci din București cu tot ce-ți trebuie legat pe motocicletă, iar un weekend întreg **acasă e acolo unde te oprești.**',
      'Nu-ți trebuie mult. **Confortul e negociabil.**',
    ],
    photoAlt: 'Motociclist pe un drum de vale, văzut de sus',
  },
  days: {
    label: 'Ritmul',
    title: 'Trei zile',
    items: [
      { title: 'Drumul spre munte', route: 'București → Cabana Cheia', body: 'Bucureștiul rămâne în urmă. Asfaltul se face potecă, iar poteca începe devreme să-ți pună întrebări. Ajungi la Cabana Cheia cu lumină destulă. O masă caldă, apoi acoperiș sau cort, cum alegi. Prima noapte te învață ce ai uitat să iei.' },
      { title: 'Sus', body: 'Cafeaua de dimineață, apoi tabăra dispare în genți. O zi întreagă de trasee, iar spre seară urci. A doua tabără e sus, în sălbăticie. Departe de drumuri, de semnal și de zgomot. E noaptea după care și-a luat experiența numele.' },
      { title: 'Drumul înapoi', body: 'Fără alarmă. Cafea pe îndelete, mâini reci. Puțină explorare la coborâre, mai ușor decât ce ai urcat, dar tot Carpați. Apoi poteca devine asfalt și Bucureștiul revine. Drumul înapoi se simte mereu altfel. Asta e ideea.' },
    ],
    nightLabel: 'Noaptea',
    nightTitle: 'Nopțile nu le filmăm',
    night: [
      'Tabăra de sus e sălbatică. Fără infrastructură, fără facilități, fără plan de rezervă parcat în apropiere.',
      'Telefoanele stau deoparte. Camerele stau jos. **Nopțile rămân, intenționat, nefilmate.**',
    ],
    nightQuote: 'Ce ții minte fără cameră e ce păstrezi cu adevărat.',
  },
  who: {
    label: 'Filtrul',
    title: 'Pentru cine e',
    intro: 'Out There e prima ta noapte în sălbăticie, nu prima ta tură de off-road.',
    forLead: 'Pentru motocicliștii care:',
    items: ['au baze solide de off-road și vor să adauge și noaptea afară', 'se descurcă pe urcări, pietre și teren moale cu motocicleta încărcată', 'pun simplitatea înaintea echipamentului', 'își pot duce singuri greutatea, la propriu'],
    note: 'Pragul e campingul. Nu mersul. **Accesul se dă după mentalitate și după abilitate, amândouă.**',
    notTitle: 'Ce nu este',
    notItems: ['Nu e curs de camping', 'Nu e test de supraviețuire', 'Nu e tură ghidată', 'Nu e glamping. Nici pe departe.'],
  },
  bring: {
    label: 'Responsabilitatea ta',
    title: 'Bagaj puțin. Bagaj bun.',
    paras: [
      'Adăpostul tău, echipamentul tău, ce-ți e strict necesar. Lista detaliată de bagaj o primești după ce ți se confirmă locul.',
      '**Dacă te întrebi dacă ai nevoie de ceva, nu ai.** Surplusul se vede la prima urcare.',
    ],
  },
  photos: { a: 'Motocicletă încărcată pe o pajiște de munte, seara', b: 'Motociclist deasupra unui lac' },
  join: {
    label: 'Cere acces',
    intro: ['Out There se face cu un grup mic, pentru siguranță, liniște și ritm.', 'Dacă simți că e pentru tine, o să știi.'],
  },
};

export const outThereCopy = { en, ro };

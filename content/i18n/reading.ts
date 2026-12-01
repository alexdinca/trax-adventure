/**
 * About, Manifesto and Contact. English is the source; Romanian is a draft for
 * Alex's review. **words** = emphasis, [words](/path) = internal link.
 */

const en = {
  about: {
    meta: {
      title: 'About TRAX · Who we are',
      description: 'TRAX is an off-road motorcycle collective founded in Romania in 2025. Terrain-led experiences, participation by readiness, artifacts earned rather than sold.',
      ogDescription: 'An off-road motorcycle collective founded in Romania in 2025. Terrain-led experiences, participation by readiness.',
    },
    label: 'About',
    title: 'A collective,',
    titleAccent: 'not a tour operator.',
    whatTitle: 'What TRAX is',
    what: [
      'TRAX is an off-road motorcycle collective founded in Romania in 2025. It designs and leads multi-day, terrain-led experiences across the country — from the limestone plateaus of Dobrogea to the high ridges of the Carpathians.',
      'It is not a travel agency, a tour operator, a training school, or a content business. Nothing on this site is a product for sale. There is no checkout, no pricing page and no seat count, because participation is requested from a person and granted by a person.',
      'TRAX runs two divisions. **TRAX ADV** covers the curated multi-day off-road experiences. **TRAX MX** covers competition-oriented riding and skill development for riders who enjoy the competitive side without being full-time athletes.',
    ],
    howTitle: 'How participation works',
    how: [
      'Entry to the collective is by mindset alignment rather than by payment or popularity. Standing is earned by participation and is recorded privately. Rank is never purchasable, and access is never sold.',
      'The five experiences form an order rather than a menu. The Ground, Dobrogea Calling, Out There, Carpathian Ridge and The Long Way In each ask something different, and they are meant to be taken in sequence. A rider who has not reached a tier is not below it. That tier is simply later.',
      "Objects issued at the end of an experience are earned, dated and serialised. They are never priced and never sold. Anyone can verify one at [the provenance lookup](/app/m), which returns the object and never a person's name.",
    ],
    whereTitle: 'Where we operate',
    where: [
      'All experiences run in Romania. The collective is based in Bucharest, and routes run east to the Danube delta and Dobrogea, north and west into the Carpathians, and along the ACT Romania route from Maramureș to the Transfăgărășan.',
      'Season dates are published on the [calendar](/calendar), and each experience has its own page under [experiences](/experiences). To reach a human, see [contact](/contact).',
    ],
  },
  manifesto: {
    meta: {
      title: 'The TRAX Manifesto',
      description: "We don't chase destinations. We chase presence. The TRAX Manifesto.",
      ogDescription: "We don't chase destinations. We chase presence.",
    },
    label: 'Manifesto',
    title: "We don't chase destinations.",
    titleAccent: 'We chase presence.',
    // Each stanza is a list of lines; lines break only from tablet width up.
    stanzas: [
      ['We believe comfort dulls instinct,', 'and uncertainty reveals character.'],
      ['We ride where maps become suggestions,', 'where effort is shared,', "and ego doesn't survive long."],
    ],
    closing: ["TRAX exists for those who don't need applause.", 'Just truth, terrain and real connection.'],
    signature: 'TRAX, MMXXV',
  },
  contact: {
    meta: {
      title: 'Contact TRAX · Reach a person',
      description: 'How to reach TRAX: WhatsApp for access requests and questions, plus Instagram, YouTube and Facebook. Requests are answered by a person, not a booking system.',
      ogDescription: 'WhatsApp, Instagram, YouTube and Facebook. Answered by a person, not a system.',
    },
    label: 'Contact',
    title: 'Answered by a person,',
    titleAccent: 'not a system.',
    waTitle: 'WhatsApp',
    wa: 'WhatsApp is the primary channel and the fastest way to reach TRAX. Access requests, questions about terrain or bike suitability, and anything about a running are all handled there.',
    waNote: 'There is no booking system behind this number and no automated reply. A request is read and answered by a person, usually within a day or two. Please say which experience you are asking about and what you currently ride.',
    waButton: 'Message TRAX',
    elsewhereTitle: 'Elsewhere',
    elsewhere: 'The channels below carry the same information. None of them is monitored as closely as WhatsApp, so anything time-sensitive should go there.',
    whereTitle: 'Where TRAX is',
    where: 'Bucharest, Romania. Experiences run across the country; there is no shop, showroom or office open to visitors.',
    beforeTitle: 'Before you write',
    before: [
      'Two things are worth knowing, because they are the most common questions and the answers do not change. Experiences are not sold, so there is no price to quote and no deposit to take. And spots are not held on a first-come basis — a running is filled by readiness for that terrain, which is a judgement made by a person after a conversation.',
      'For what each experience asks of a rider, read its page under [experiences](/experiences). For dates, see the [calendar](/calendar). For how personal data is handled, see [privacy](/privacy).',
    ],
  },
};

const ro: typeof en = {
  about: {
    meta: {
      title: 'Despre TRAX · Cine suntem',
      description: 'TRAX e un colectiv de motocicliști off-road, pornit în România în 2025. Experiențe construite pe teren, participare după pregătire, obiecte câștigate, nu vândute.',
      ogDescription: 'Un colectiv de motocicliști off-road, pornit în România în 2025. Experiențe construite pe teren, participare după pregătire.',
    },
    label: 'Despre',
    title: 'Un colectiv,',
    titleAccent: 'nu o agenție de turism.',
    whatTitle: 'Ce este TRAX',
    what: [
      'TRAX e un colectiv de motocicliști off-road, pornit în România în 2025. Gândește și conduce experiențe de mai multe zile, construite pe teren, prin toată țara: de la platourile de calcar din Dobrogea până la crestele înalte ale Carpaților.',
      'Nu e agenție de turism, nu e tour operator, nu e școală de pilotaj și nu e o afacere cu conținut. Nimic de pe site nu e un produs de vânzare. Nu există coș de cumpărături, pagină de prețuri sau număr de locuri afișat, pentru că participarea o ceri unui om și ți-o acordă tot un om.',
      'TRAX are două direcții. **TRAX ADV** înseamnă experiențele off-road de mai multe zile. **TRAX MX** înseamnă mers orientat spre competiție și dezvoltarea tehnicii, pentru motocicliștii cărora le place partea de concurs fără să fie sportivi profesioniști.',
    ],
    howTitle: 'Cum se participă',
    how: [
      'Intri în colectiv dacă ai mentalitatea potrivită, nu dacă plătești sau ești popular. Locul tău se câștigă prin participare și se ține în evidență privat. Rangul nu se cumpără, iar accesul nu se vinde.',
      'Cele cinci experiențe sunt o ordine, nu un meniu. The Ground, Dobrogea Calling, Out There, Carpathian Ridge și The Long Way In cer fiecare altceva și sunt gândite să fie făcute pe rând. Un motociclist care n-a ajuns încă la un nivel nu e sub el. Nivelul ăla doar vine mai târziu.',
      'Obiectele primite la finalul unei experiențe sunt câștigate, datate și numerotate. Nu au preț și nu se vând. Oricine poate verifica unul în [căutarea după serie](/app/m), care arată obiectul și niciodată numele cuiva.',
    ],
    whereTitle: 'Unde mergem',
    where: [
      'Toate experiențele se țin în România. Colectivul e în București, iar traseele merg spre est, până în Delta Dunării și în Dobrogea, spre nord și vest, în Carpați, și pe traseul ACT Romania, din Maramureș până pe Transfăgărășan.',
      'Datele sezonului le găsești în [calendar](/calendar), iar fiecare experiență are pagina ei la [experiențe](/experiences). Ca să vorbești cu un om, vezi [contact](/contact).',
    ],
  },
  manifesto: {
    meta: {
      title: 'Manifestul TRAX',
      description: 'Nu alergăm după destinații. Alergăm după prezență. Manifestul TRAX.',
      ogDescription: 'Nu alergăm după destinații. Alergăm după prezență.',
    },
    label: 'Manifest',
    title: 'Nu alergăm după destinații.',
    titleAccent: 'Alergăm după prezență.',
    stanzas: [
      ['Credem că confortul tocește instinctul,', 'iar necunoscutul arată caracterul.'],
      ['Mergem acolo unde hărțile devin doar sugestii,', 'unde efortul se împarte', 'și orgoliul nu rezistă mult.'],
    ],
    closing: ['TRAX există pentru cei care n-au nevoie de aplauze.', 'Doar adevăr, teren și legături reale.'],
    signature: 'TRAX, MMXXV',
  },
  contact: {
    meta: {
      title: 'Contact TRAX · Vorbești cu un om',
      description: 'Cum ajungi la TRAX: WhatsApp pentru cereri de acces și întrebări, plus Instagram, YouTube și Facebook. Îți răspunde un om, nu un sistem de rezervări.',
      ogDescription: 'WhatsApp, Instagram, YouTube și Facebook. Îți răspunde un om, nu un sistem.',
    },
    label: 'Contact',
    title: 'Îți răspunde un om,',
    titleAccent: 'nu un sistem.',
    waTitle: 'WhatsApp',
    wa: 'WhatsApp e canalul principal și cel mai rapid mod să dai de TRAX. Cereri de acces, întrebări despre teren sau despre ce motocicletă se potrivește, orice despre o ediție: toate se discută acolo.',
    waNote: 'În spatele numărului nu e niciun sistem de rezervări și niciun răspuns automat. Mesajul tău îl citește și îi răspunde un om, de obicei în una-două zile. Spune-ne despre ce experiență întrebi și ce motocicletă ai acum.',
    waButton: 'Scrie-ne',
    elsewhereTitle: 'În altă parte',
    elsewhere: 'Canalele de mai jos au aceleași informații. Niciunul nu e urmărit la fel de atent ca WhatsApp, așa că pentru orice e urgent, scrie acolo.',
    whereTitle: 'Unde e TRAX',
    where: 'București, România. Experiențele se țin prin toată țara; nu avem magazin, showroom sau birou deschis pentru vizitatori.',
    beforeTitle: 'Înainte să ne scrii',
    before: [
      'Două lucruri merită știute, pentru că sunt cele mai dese întrebări și răspunsurile nu se schimbă. Experiențele nu se vând, deci nu avem preț de dat și nici avans de luat. Iar locurile nu se dau în ordinea mesajelor: o ediție se completează după cât de pregătit ești pentru terenul ăla, iar asta o judecă un om, după o discuție.',
      'Ce cere fiecare experiență de la un motociclist afli pe pagina ei, la [experiențe](/experiences). Pentru date, vezi [calendarul](/calendar). Pentru cum folosim datele personale, vezi [confidențialitate](/privacy).',
    ],
  },
};

export const readingCopy = { en, ro };

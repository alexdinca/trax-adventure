/**
 * /privacy. English is the source; Romanian is a draft for Alex's review.
 * `code` spans are written as `/app`; [words](/path) is an internal link.
 */

const en = {
  meta: {
    title: 'Privacy · TRAX',
    description: 'What TRAX collects, why, and how to have it deleted. Privacy-friendly analytics, no advertising trackers, no data sold. Romania, GDPR.',
    ogDescription: 'What TRAX collects, why, and how to have it deleted. GDPR, Romania.',
  },
  label: 'Privacy',
  title: 'Little is collected.',
  titleAccent: 'None of it is sold.',
  intro: 'TRAX operates from Romania and this site is subject to the GDPR. What follows describes what is actually collected by this website and by the rider-facing app at **/app**, why it is held, and how to have it removed.',
  sections: [
    {
      title: 'Browsing this website',
      paras: [
        'Page views are recorded with Aptabase, a privacy-friendly analytics service that does not use cookies and does not build a profile of a visitor across sites. What is recorded is which page was opened, an anonymous per-session identifier, a coarse device class and the referring site. No advertising trackers, remarketing pixels or social media trackers run on this site.',
        'Errors are reported to Sentry so that faults can be found and fixed. An error report can include the page being viewed and technical details of the failure.',
        'The site is hosted on Vercel, which keeps short-lived server access logs containing IP addresses, as any web server does. TRAX does not use these logs for analytics.',
      ],
    },
    {
      title: 'The rider app',
      paras: [
        "The app at **/app** is for riders admitted to the collective. It holds a rider's name, their phone number, their standing, which experiences they took part in and completed, any objects issued to them, and the two sentences they choose to write after an experience.",
        "There are no accounts and no passwords. A rider's device is bound by a one-time link sent over WhatsApp, and the session is held in a cookie scoped to **/app** so that it is never sent with a request for the rest of this website.",
        "A rider's own written lines are private by default. They are published only where that rider has explicitly ticked the box allowing it, and then only under a first name. Nothing a rider writes is shown to another rider.",
        'The Threshold self-assessment is answered entirely on the device. Nothing typed into it reaches a server, and no analytics event is recorded anywhere inside it.',
      ],
    },
    {
      title: 'Messages',
      paras: [
        "Links to the app are delivered over WhatsApp using Twilio. The message contains the rider's own single-use link and nothing else. TRAX does not send marketing messages, newsletters or scheduled broadcasts, and there is no push notification capability anywhere in the product.",
      ],
    },
    {
      title: 'Public provenance',
      paras: [
        'The serial lookup at [/app/m](/app/m) is public and requires no identity. It returns the tier, year, issue date and status of an object, and never returns a name or any other personal data.',
      ],
    },
    {
      title: 'Your rights, and how to use them',
      paras: [
        'Under the GDPR you may ask for a copy of the personal data held about you, ask for it to be corrected, or ask for it to be erased. A rider using the app can erase their own record directly: the option sits at the bottom of their record and removes their rows from the database and their data from the device.',
        'For anything else, message the WhatsApp number on the [contact](/contact) page and say what you want done. Requests are handled by a person.',
        "Data is kept for as long as it is useful to the collective's own record and no longer. Nothing held by TRAX is sold, rented, or shared with advertisers.",
      ],
    },
  ],
};

const ro: typeof en = {
  meta: {
    title: 'Confidențialitate · TRAX',
    description: 'Ce date colectează TRAX, de ce și cum ceri să fie șterse. Statistici care respectă intimitatea, fără trackere de reclame, fără date vândute. România, GDPR.',
    ogDescription: 'Ce date colectează TRAX, de ce și cum ceri să fie șterse. GDPR, România.',
  },
  label: 'Confidențialitate',
  title: 'Colectăm puțin.',
  titleAccent: 'Nu vindem nimic.',
  intro: 'TRAX funcționează din România, iar site-ul ăsta se supune GDPR. Mai jos e ce colectează de fapt site-ul și aplicația pentru motocicliști de la **/app**, de ce păstrăm datele și cum ceri să fie șterse.',
  sections: [
    {
      title: 'Când citești site-ul',
      paras: [
        'Vizitele pe pagini sunt înregistrate cu Aptabase, un serviciu de statistici care respectă intimitatea: nu folosește cookie-uri și nu-ți construiește un profil de la un site la altul. Se înregistrează ce pagină ai deschis, un identificator anonim pentru sesiune, tipul aproximativ de dispozitiv și site-ul de pe care ai venit. Pe site nu rulează trackere de reclame, pixeli de remarketing sau trackere de rețele sociale.',
        'Erorile sunt raportate în Sentry, ca să putem găsi și repara problemele. Un raport de eroare poate conține pagina pe care erai și detalii tehnice despre problemă.',
        'Site-ul e găzduit pe Vercel, care păstrează pentru scurt timp jurnale de acces cu adrese IP, ca orice server web. TRAX nu folosește aceste jurnale pentru statistici.',
      ],
    },
    {
      title: 'Aplicația pentru motocicliști',
      paras: [
        'Aplicația de la **/app** e pentru motocicliștii primiți în colectiv. Păstrează numele, numărul de telefon, statutul, experiențele la care a participat și pe care le-a terminat, obiectele primite și cele două propoziții pe care alege să le scrie după o experiență.',
        'Nu există conturi și nici parole. Telefonul unui motociclist e legat printr-un link de unică folosință trimis pe WhatsApp, iar sesiunea e ținută într-un cookie limitat la **/app**, ca să nu fie trimis niciodată odată cu cererile pentru restul site-ului.',
        'Ce scrie un motociclist rămâne privat, implicit. Se publică doar dacă a bifat explicit căsuța care permite asta, și atunci doar cu prenumele. Nimic din ce scrie un motociclist nu e arătat altui motociclist.',
        'Autoevaluarea Threshold se completează în întregime pe telefon. Nimic din ce scrii acolo nu ajunge pe un server și nu se înregistrează nicio statistică în ea.',
      ],
    },
    {
      title: 'Mesaje',
      paras: [
        'Linkurile către aplicație sunt trimise pe WhatsApp prin Twilio. Mesajul conține doar linkul de unică folosință al motociclistului. TRAX nu trimite mesaje de marketing, newslettere sau mesaje programate, iar produsul nu are notificări push.',
      ],
    },
    {
      title: 'Verificarea publică a obiectelor',
      paras: [
        'Căutarea după serie de la [/app/m](/app/m) e publică și nu cere să te identifici. Arată nivelul, anul, data emiterii și starea unui obiect și nu arată niciodată un nume sau alte date personale.',
      ],
    },
    {
      title: 'Drepturile tale și cum le folosești',
      paras: [
        'Conform GDPR, poți cere o copie a datelor personale pe care le avem despre tine, poți cere să fie corectate sau poți cere să fie șterse. Un motociclist care folosește aplicația își poate șterge singur înregistrarea: opțiunea e în partea de jos a înregistrării și îi șterge rândurile din baza de date și datele de pe telefon.',
        'Pentru orice altceva, scrie pe WhatsApp la numărul de pe pagina de [contact](/contact) și spune ce vrei să facem. Cererile le rezolvă un om.',
        'Păstrăm datele cât timp sunt utile pentru evidența colectivului și nu mai mult. Nimic din ce ține TRAX nu e vândut, închiriat sau dat agențiilor de publicitate.',
      ],
    },
  ],
};

export const privacyCopy = { en, ro };

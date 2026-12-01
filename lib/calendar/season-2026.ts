import type { Season } from './types';

/**
 * 2026: the first season, when the calendar marked TRAX experiences and the events
 * the collective was interested in. Kept as the archive at /calendar/2026.
 * Converted from the old trax | collective | radar list: trax → experience,
 * collective → joining, radar → listed (no `trax` value).
 */
export const season2026: Season = {
  year: 2026,
  events: [
    { id: 'rams-fun-ride', name: 'RAMS Fun Ride', startDate: '2026-03-21', category: 'training', trax: 'joining', status: 'confirmed', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', organizer: 'RAMS MX School', href: 'https://www.facebook.com/events/2382350788899928' },
    { id: 'mx-cb-cnir-1', name: 'MX CB/CNIR et. I', startDate: '2026-03-28', endDate: '2026-03-29', category: 'race', status: 'confirmed', location: 'Oltenia Racing Park, Balș', region: 'Oltenia', href: 'https://www.facebook.com/events/1071308521695584' },
    { id: 'tenere-event', name: 'Ténéré Event', startDate: '2026-04-17', endDate: '2026-04-19', category: 'camp', trax: 'joining', status: 'confirmed', location: 'Merei, Buzău', region: 'Muntenia', organizer: 'Yamaha Motor Romania', href: 'https://www.facebook.com/YamahaMotorRomania/posts/1336124351880792' },
    { id: 'mt-challenge-1', name: 'Mixed Terrain Adventure Challenge', startDate: '2026-04-18', endDate: '2026-04-19', category: 'challenge', trax: 'joining', status: 'confirmed', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/', note: 'CFMOTO MT Challenge: Stage 1' },
    { id: 'dobrogea-calling', name: 'Dobrogea Calling', startDate: '2026-05-01', endDate: '2026-05-03', category: 'adventure', trax: 'experience', status: 'confirmed', location: 'Dobrogea, Romania', region: 'Dobrogea', organizer: 'TRAX', href: '/dobrogea-calling' },
    { id: 'motoride-expo', name: 'MotoRide Expo', startDate: '2026-05-08', endDate: '2026-05-10', category: 'expo', status: 'confirmed', location: 'Motor Park Romania', region: 'Muntenia', href: 'https://fb.me/e/3rtJMLVM8', note: 'Ride tests from all major motorcycle distributors' },
    { id: 'adventure-riders-challenge', name: 'Adventure Riders Challenge', startDate: '2026-05-09', endDate: '2026-05-10', category: 'challenge', trax: 'joining', status: 'confirmed', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', href: 'https://tcsracingpark.ro/calendar/#' },
    { id: 'trails-adventure-camp', name: 'Trails Adventure Camp', startDate: '2026-05-14', endDate: '2026-05-17', category: 'camp', status: 'confirmed', location: 'Vatra Dornei', region: 'Bucovina', href: 'https://www.facebook.com/events/1944537056152121' },
    { id: 'dgr-bucharest', name: "Distinguished Gentleman's Ride", startDate: '2026-05-17', category: 'other', trax: 'joining', status: 'confirmed', location: 'Bucharest', region: 'Muntenia', href: 'https://www.gentlemansride.com/rides/romania/bucharest' },
    { id: 'treasure-hunt-calatele', name: 'Treasure Hunt Țara Călățelului, ediția 3', startDate: '2026-05-21', endDate: '2026-05-24', category: 'roadbook', status: 'confirmed', location: 'Sâncraiu, Cluj', region: 'Transilvania', href: 'https://fb.me/e/edxx6q1Us' },
    { id: 'moto24-adventure-camp', name: 'Moto24 Adventure Camp: Ride & Social 2026', startDate: '2026-05-22', category: 'camp', status: 'confirmed', location: 'Hotel TTS Covasna', region: 'Transilvania', organizer: 'Moto24', href: 'https://fb.me/e/5DIoTJCr7' },
    { id: 'pir-pir-poc', name: 'Pîr-Pîr-Poc, ediția 2026', startDate: '2026-05-29', category: 'other', status: 'confirmed', location: 'Corbu', href: 'https://www.facebook.com/events/1606159840719049' },
    { id: 'roadbook-experience', name: 'Roadbook Experience 2026', startDate: '2026-06-04', endDate: '2026-06-07', category: 'roadbook', status: 'confirmed', href: 'https://fb.me/e/5zpeollje' },
    { id: 'mx-ciolpani', name: 'MX: CE 65/85/W · CB IV · CNIR et. IV', startDate: '2026-06-06', endDate: '2026-06-07', category: 'race', trax: 'joining', status: 'confirmed', location: 'Ciolpani', region: 'Muntenia', href: 'https://tcsracingpark.ro/calendar/#', note: 'Campionat European, Campionat Balcanic & Campionat Național de MX' },
    { id: 'roadbook-adventure-challenge', name: 'Roadbook Adventure Challenge', startDate: '2026-06-10', endDate: '2026-06-14', category: 'roadbook', trax: 'joining', status: 'confirmed', location: 'Munții Apuseni', region: 'Transilvania', href: 'https://fb.me/e/483N1XZPm' },
    { id: 'bmw-gs-challenge', name: 'BMW GS Challenge', startDate: '2026-06-26', endDate: '2026-06-28', category: 'challenge', trax: 'joining', status: 'confirmed', location: 'Merei Racing Park', region: 'Muntenia', organizer: 'BMW Motorrad Romania', href: 'https://rideinromania.com/gschallenge/index.html' },
    { id: 'mt-challenge-2', name: 'Enduro Trail Adventure Challenge', startDate: '2026-06-27', endDate: '2026-06-28', category: 'challenge', status: 'confirmed', location: 'Apuseni, Cluj', region: 'Transilvania', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/', note: 'CFMOTO MT Challenge: Stage 2' },
    { id: 'rorallymarathon', name: 'RoRallyMarathon', startDate: '2026-07-10', endDate: '2026-07-18', category: 'race', status: 'confirmed', location: 'Râmnicu Sărat', region: 'Muntenia', href: 'https://www.facebook.com/RoRallyMarathon' },
    { id: 'touratech-rally-romania', name: 'Touratech Rally Romania', startDate: '2026-07-18', endDate: '2026-07-19', category: 'adventure', status: 'confirmed', location: 'Cheile Grădiștei', region: 'Transilvania', organizer: 'Touratech Romania', href: 'https://fb.me/e/aPpmzzVS6' },
    { id: 'red-bull-romaniacs', name: 'Red Bull Romaniacs', startDate: '2026-07-28', endDate: '2026-08-01', category: 'race', status: 'confirmed', location: 'Sibiu', region: 'Transilvania', href: 'https://www.redbullromaniacs.com/' },
    { id: 'dusty-lizard', name: 'Dusty Lizard', startDate: '2026-08-05', endDate: '2026-08-10', category: 'camp', status: 'confirmed', location: 'Apuseni', region: 'Transilvania', href: 'https://moskomoto.eu/products/dusty-lizard-campout-romania' },
    { id: 'out-there', name: 'Out There', startDate: '2026-08-14', endDate: '2026-08-16', category: 'adventure', trax: 'experience', status: 'confirmed', location: 'Romania', organizer: 'TRAX', href: '/out-there' },
    { id: 'hu-romania', name: 'HU Romania 2026', startDate: '2026-08-28', endDate: '2026-08-30', category: 'camp', status: 'confirmed', location: 'Cabana Bodvaj', region: 'Transilvania', organizer: 'Horizons Unlimited', href: 'https://fb.me/e/4sygiyQ7s' },
    { id: 'carpathian-ridge', name: 'Carpathian Ridge', startDate: '2026-08-28', endDate: '2026-08-30', category: 'adventure', trax: 'experience', status: 'postponed', location: 'Carpathians, Romania', region: 'Transilvania', organizer: 'TRAX', href: '/carpathian-ridge', note: 'To be rescheduled' },
    { id: 'mt-challenge-3', name: 'Hard Adventure Challenge', startDate: '2026-09-05', endDate: '2026-09-06', category: 'challenge', status: 'confirmed', location: 'Cheile Grădiștei, Brașov', region: 'Transilvania', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/', note: 'CFMOTO MT Challenge: Stage 3' },
    { id: 'mt-teams-challenge', name: 'MT Teams Adventure Challenge', startDate: '2026-09-26', endDate: '2026-09-27', category: 'challenge', trax: 'joining', status: 'confirmed', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', organizer: 'CFMOTO Romania', href: 'https://mt-challenge.cfmoto.ro/', note: 'CFMOTO MT Challenge: Stage 4' },
    { id: 'cn-mx-tcs', name: 'Campionatul Național de Motocross: Etapă', startDate: '2026-10-09', endDate: '2026-10-11', category: 'race', trax: 'joining', status: 'confirmed', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', note: 'Etapă din Campionatul Național de Motocross, sezonul 2026' },
    { id: 'the-ground', name: 'The Ground', startDate: '2026-11-21', category: 'training', trax: 'experience', status: 'confirmed', location: 'TCS Racing Park, Bucharest', region: 'Muntenia', organizer: 'TRAX', href: '/the-ground' },
  ],
};

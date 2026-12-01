import type { Briefing } from './types';

/**
 * Out There briefing. Copy moved word for word from the 2026 briefing page
 * (docs/briefing-redesign-plan.md §5); facts left as they were until Alex
 * settles plan §4. Map and elevation data stay generated in
 * app/[lang]/briefing/out-there/briefing-data.ts.
 */
export const OUT_THERE_BRIEFING: Briefing = {
  slug: 'out-there',
  name: 'Out There',
  start: '2026-08-14',
  end: '2026-08-16',
  hero: {
    src: '/assets/out-there/dji_fly_20251023_170554_0034_1761241329870_timed.jpg',
    alt: 'Loaded rally motorcycle and rider at a high viewpoint above a mountain reservoir',
    kicker: 'TRAX Briefing · Access Granted',
    line: '14th – 16th August 2026 · Bucharest → the wilderness → Bucharest',
    confidential: 'This briefing is for confirmed riders. Do not share the link.',
  },
  facts: [
    { label: 'Duration', value: '3 Days', note: '2 nights, both wild' },
    { label: 'Distance', value: '~680 km', note: '~220 km of it mountain trail' },
    { label: 'High Camp', value: '~1,850 m', note: 'Panorama Vidra, above Lacul Vidra' },
  ],
  readFirst: {
    label: 'The Word',
    title: 'Read This First',
    paras: [
      'Out There is self-supported. Everything you need for three days comes on the bike: shelter, sleep, food for the high camp. There is no van, no base, no backup plan parked nearby. The group is the support.',
      'Night 1 is soft: Cabana Cheia, a hot dinner, a roof if you want one. Night 2 is the wild one, around 1,850 meters, above the treeline, off the grid. **Between Cheia on Day 2 and Tălmaciu on Day 3 there is no fuel and no shop except Ciungetu.** The mountains do not improvise well. You prepare, or you carry the consequence.',
      'Read everything below. Then read it again the night before.',
    ],
    photo: {
      src: '/assets/out-there/briefing/IMG_6444.jpg',
      alt: 'Loaded KTM rally motorcycle parked on a gravel ridge track in the high Carpathians',
    },
  },
  route: {
    label: 'The Route',
    title: 'Three Days, One Line',
    allDaysNote: 'Three tracks, one line. Bucharest to Cheia, Cheia up to Panorama Vidra, Vidra down to Tălmaciu. Pick a day for its profile and notes.',
    gpxFootnote: 'Day 3 GPX runs in riding direction, Camp 2 to Tălmaciu.',
    days: [
      {
        day: 1,
        title: 'The Ride In',
        stats: [
          { val: '~212 km', key: 'Distance' },
          { val: 'Mostly asphalt', key: 'Surface' },
          { val: 'Cabana Cheia', key: 'Night 1' },
        ],
        paragraphs: [
          'Bucharest fades in the mirrors. The day is a transfer, but not a throwaway: two hundred kilometers on a loaded bike is where your packing gets its first honest review. Anything that moves, rattles, or digs into your leg will announce itself long before the mountains do.',
          'By late afternoon the road tilts up into the Cheia valley. Dinner is cooked at Cabana Cheia. Sit down, eat well, it is the last meal someone else makes for you until Day 3. There is a restroom, and a choice: pitch a tent next to the cabana, or take a bunk inside in what are probably big shared rooms. We settle it with the group about a week out. The first night teaches you what you forgot to pack, while the fix is still cheap.',
        ],
        gpxFile: 'trax-out-there-day1.gpx',
      },
      {
        day: 2,
        title: 'Up There',
        stats: [
          { val: '~126 km', key: 'Distance' },
          { val: 'Mountain trail', key: 'Terrain' },
          { val: 'Panorama Vidra · ~1,850 m', key: 'Camp 2' },
        ],
        paragraphs: [
          'Coffee, then the camp folds back onto the bike. The track picks up about six kilometers above the camp. From the cabana there is one valley road and it goes up; follow it until the line starts. From there the route goes straight into the mountains and stays there, a full day of trail through the Căpățânii and Latoriței high country, climbs and loose surfaces that get a full vote on how your bike is packed.',
          'Midday you drop into the Latorița valley for lunch and supplies in Ciungetu. Buy what you need for the night and the next morning. This is the last resupply before the wild camp. After Ciungetu, everything you eat and drink comes off the bike.',
          'Then the climb starts. The Strategica, the old military road, works its way up above the treeline, and by evening you reach the belvedere: Panorama Vidra, with the whole lake below you. Camp two sits at the top of the wilderness, around 1,850 meters. Away from roads, signal and noise. This is the night the experience is named after.',
        ],
        gpxFile: 'trax-out-there-day2.gpx',
        gpxNote: 'The track starts ~6 km above the camp. Follow the valley road uphill from the cabana until it begins.',
      },
      {
        day: 3,
        title: 'The Way Back',
        stats: [
          { val: '~93 km', key: 'Trail · −2,370 m' },
          { val: '~247 km', key: 'Road Home' },
          { val: 'Bucharest', key: 'Finish' },
        ],
        paragraphs: [
          'No alarm. Slow coffee, cold hands. The morning finishes what the Strategica started, with a detour onto the Transalpina before the long way down, ninety kilometers of trail losing almost two thousand four hundred meters, down the Lotru country into Tălmaciu. Descents ask different questions than climbs. Loaded, they ask them louder.',
          'In Tălmaciu the trail becomes asphalt. The road home runs down the Olt valley, then cuts away from the main road through Perișani and the Poiana tunnel toward the Topolog valley. The food stop is earned by then: Hobbitland, La Taverna Berarului, in Șuici. From there, Curtea de Argeș, and Bucharest returns by evening.',
          "The ride back always feels different. That's the point.",
        ],
        gpxFile: 'trax-out-there-day3.gpx',
        gpxNote: 'GPX runs in riding direction, Camp 2 to Tălmaciu, downhill.',
      },
    ],
  },
  routeLogic: {
    label: 'Route Logic',
    title: 'The Line We Ride',
    paras: [
      'The route on these maps is the route. It was measured, fueled, and planned as a whole. Ride it as one.',
      'The days end where the camps are, not where the odometer says. If weather or the group needs it, the lead shortens, reroutes, or drops altitude. The Strategica and the Transalpina both have bailout lines down into the valleys. Nobody freelances onto or off the mountain alone.',
      'Above the treeline the weather owns the schedule. An afternoon storm at 1,800 meters is not an inconvenience, it is a route decision. Expect the plan to bend. It is built to.',
    ],
    photo: {
      src: '/assets/out-there/briefing/IMG_6440.jpg',
      alt: "Rider's view over the handlebars on a rocky ridge trail winding through the high country",
    },
  },
  fuel: {
    label: 'Fuel, Food & Water',
    title: 'Range and Resupply',
    paras: [
      'Leave Bucharest with a full tank and top up on the Day 1 approach, before the Cheia valley. **From there, assume no fuel until Tălmaciu on Day 3, roughly 220 kilometers of loaded, technical mountain riding.** Minimum 250 km of real-world autonomy, calculated for trail consumption, not highway figures.',
      'Food follows the same logic. Dinner on Day 1 is cooked at Cabana Cheia. Lunch and resupply on Day 2 is in Ciungetu, the last shop before the high camp. Everything after that comes off the bike until the taverna in Șuici on Day 3.',
      'Water: two liters minimum on the bike at all times, more in heat. There are streams on the route. Treat them as a bonus, not a plan. A filter or tablets earn their weight.',
    ],
  },
  sleep: {
    label: 'The Camps',
    title: 'Where We Sleep',
    nights: [
      {
        night: 'Night 1: Friday',
        where: 'Cheia valley, by the cabana',
        type: 'Cabana Cheia · roof or tent',
        note: 'The soft opening. A cooked meal at the table, a restroom, and a bunk inside or a tent outside, settled with the group about a week out. Sort your system while the stakes are low.',
      },
      {
        night: 'Night 2: Saturday',
        where: 'Panorama Vidra · the belvedere · ~1,850 m',
        type: 'Wild camp · fully self-supported',
        note: 'Exposed, high, and silent, with Lacul Vidra far below. No facilities, no signal, no light but yours. Anchor everything. The wind up there does not knock first.',
      },
    ],
    paras: [
      'The high camp is wild, and both stops disappear behind us. Everything carried in gets carried out. Fires only if the lead calls it safe and legal, and August in the mountains often means no.',
      'August at 1,850 meters drops to single digits after sundown. The night is cold, long, and exactly what you came for. Your sleep system is not the place you save weight.',
    ],
    quote: 'Phones stay away. Cameras stay down. The nights are intentionally undocumented. What you remember without a camera is what you actually keep.',
    photo: {
      src: '/assets/out-there/briefing/IMG_6451.jpg',
      alt: 'Loaded motorcycle at the belvedere above Lacul Vidra, the Camp 2 view',
    },
  },
  bike: {
    label: 'The Machine',
    title: 'Bike Requirements',
    items: [
      'serviced and inspected before the start, no known issues',
      'off-road tires in good condition, suitable for rock and loose terrain',
      'engine and hand guards',
      'soft luggage mounted solid, nothing swinging, nothing held by hope',
      'tubeless repair kit or spare tubes, and the tools to use them',
      'tow strap',
      'charged phone, offline maps, all three GPX files loaded before Day 1',
    ],
    closing: 'A loaded bike multiplies every doubt. If something on your machine has a question mark, answer it before Bucharest.',
  },
  pack: {
    label: 'The Rider',
    title: 'Pack Light. Pack Right.',
    storageKey: 'trax-ot-packing',
    intro: [
      'This is the packing list you were promised. It fits in one soft luggage setup and a small backpack. It is not a suggestion of options. It is close to the whole inventory.',
      "**If you're questioning whether you need it, you don't.** Excess becomes obvious on the first climb.",
    ],
    doneLine: "You're ready. Now go weigh it.",
    groups: [
      {
        title: 'Riding Gear',
        items: [
          { id: 'helmet', name: 'Helmet: off-road or ADV rated', note: 'Full face preferred.', essential: true },
          { id: 'goggles', name: 'Goggles and visor cleaner', essential: true },
          { id: 'jacket', name: 'Riding jacket: armoured, vented', note: 'Mornings at 1,850 m are cold in August. Layer accordingly.', essential: true },
          { id: 'trousers', name: 'Riding trousers: armoured', note: 'Knee braces preferred.', essential: true },
          { id: 'boots', name: 'Enduro/MX boots', essential: true },
          { id: 'gloves', name: 'Gloves: two pairs: off-road and waterproof', essential: true },
          { id: 'rain_layer', name: 'Rain layer: packable', note: 'Mountain weather changes without announcement. Above the treeline it changes faster.', essential: true },
          { id: 'socks', name: 'MX socks: plus a dry spare pair, kept dry' },
        ],
      },
      {
        title: 'Sleep System',
        items: [
          { id: 'tent', name: 'Tent or bivy: compact, storm-worthy', note: 'Camp 2 is exposed and always under canvas. It must hold in wind. Night 1 at the cabana you may not need it.', essential: true },
          { id: 'sleeping_bag', name: 'Sleeping bag: comfort rated around 0–5°C', note: 'August at 1,850 m drops to single digits. Cold nights are remembered longer than heavy panniers.', essential: true },
          { id: 'mat', name: 'Insulated sleeping mat', essential: true },
          { id: 'headlamp', name: 'Headlamp + spare batteries', essential: true },
          { id: 'camp_layer', name: 'Warm camp layer: down jacket, beanie, camp gloves', note: 'The engine stops. The cold does not.', essential: true },
        ],
      },
      {
        title: 'Food & Water',
        items: [
          { id: 'water', name: 'Water capacity: minimum 2L on the bike', note: 'More in heat. Streams exist on route; your capacity should not depend on them.', essential: true },
          { id: 'food', name: 'Food for Camp 2: dinner plus one breakfast', note: 'Bought or topped up in Ciungetu. Simple, calorie-dense, no cooler required.', essential: true },
          { id: 'stove', name: 'Compact stove and lighter', note: 'Shared within the group is fine. Coordinate in the chat.' },
          { id: 'trash', name: 'Trash bag: everything you carry in, you carry out', essential: true },
        ],
      },
      {
        title: 'Bike Essentials',
        items: [
          { id: 'full_tank', name: 'Full tank at departure', note: 'No fuel between Cheia and Tălmaciu, roughly 220 km of mountain riding. 250 km of real-world, loaded autonomy minimum.', essential: true },
          { id: 'tyre_pressure', name: 'Tyre pressure: checked and correct', note: "Off-road terrain may require lower pressures. Know your bike's spec.", essential: true },
          { id: 'tool_kit', name: 'Basic tool kit specific to your bike: tyre plugs, levers, multi-tool', essential: true },
          { id: 'compressor', name: 'Mini compressor or CO₂ cartridges' },
          { id: 'straps', name: 'Luggage straps checked: plus one spare strap', note: 'The climb will find the loose one.', essential: true },
          { id: 'phone_mount', name: 'Phone mount and offline maps loaded', note: 'Signal disappears on Day 2 and stays gone until the descent.' },
        ],
      },
      {
        title: 'Personal',
        items: [
          { id: 'cash', name: 'Cash: Romanian lei', note: 'Cabana, village shop, taverna. Cards are optimistic out there.', essential: true },
          { id: 'documents', name: 'ID / insurance / vehicle documents', essential: true },
          { id: 'first_aid', name: 'Basic personal first aid', essential: true },
          { id: 'toiletries', name: 'Toiletries: travel sized' },
          { id: 'power_bank', name: 'Power bank and charging cable', note: 'Two nights, zero sockets.' },
        ],
      },
      {
        title: 'Leave Behind',
        leaveBehind: true,
        items: [
          { id: 'leave_luggage', name: 'The second bag', note: 'If you need a second bag, reconsider the first bag. Excess becomes obvious on the first climb.' },
          { id: 'leave_comfort', name: 'The expectation of comfort', note: 'Comfort is negotiable. That was the deal.' },
          { id: 'leave_signal', name: 'The need for signal at all times', note: 'Camp 2 has none. On purpose.' },
        ],
      },
    ],
  },
  rules: {
    label: 'The Rules',
    title: 'How the Group Rides',
    items: [
      'the terrain leads, the plan adapts',
      "ride your own pace inside the group's rhythm",
      'no one rides sweep alone, no one gets left behind',
      'route decisions are made by the lead, for the whole group',
      'signal problems early, small ones become big ones at altitude',
      'camp goes up before dark, and leaves no trace behind',
      'phones stay away at the camps. The nights are undocumented',
    ],
    closing: 'The mountains reward the group that behaves like one.',
  },
  footer: 'Out There · Briefing v1.0 · For confirmed riders only',
};

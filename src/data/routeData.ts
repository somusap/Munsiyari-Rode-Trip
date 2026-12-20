export type RouteStage = 'plains' | 'foothills' | 'mid-himalaya' | 'high-pass' | 'trek';

export interface RouteStop {
  id: string;
  name: string;
  elevation: number;
  sublabel?: string;
  badge?: {
    type: 'overnight' | 'final';
    line1: string;
    line2?: string;
  };
  legKm: number; // Distance from previous stop as shown on route map
  legLabel?: string; // Exact display string on map (e.g., "50km", "1km trek")
  cumulativeKm: number;
  driveTimeFromPrev: string;
  stage: RouteStage;
  isTrek?: boolean;
  isElevationKey?: boolean;
  // Coordinates on the 1360x420 Route Map SVG viewBox
  mapX: number;
  mapY: number;
  labelPos: 'top' | 'bottom' | 'right' | 'left';
  // X coordinate on the 1360x320 Elevation Profile SVG viewBox
  elevX?: number;
  day: number;
  highway: string;
  description: string;
  tips: string[];
  foodAndFuel: string;
  image?: string;
  imageCaption?: string;
}

export interface LocalHighlight {
  id: string;
  name: string;
  distanceLabel: string;
  distanceKm: number;
  category: 'Village' | 'Culture' | 'Nature' | 'Temple' | 'Viewpoint';
  bestTime: string;
  summary: string;
  tip: string;
  image?: string;
}

export interface DayPlan {
  day: number;
  title: string;
  routeSummary: string;
  distanceKm: number;
  duration: string;
  nightStay: string;
  defaultStartTime: string;
  highlights: string[];
  stops: string[];
  roadCondition: string;
  defaultNotes: string;
}

export interface ChecklistItem {
  id: string;
  category: 'Vehicle & Docs' | 'Mountain Driving' | 'Trek Gear' | 'Warm Layers' | 'Essentials';
  label: string;
  essential: boolean;
  checked: boolean;
}

export const PHOTOS = {
  panchachuli: '/src/assets/images/panchachuli_munsiyari_hero_1797765816948.jpg',
  birthiFalls: '/src/assets/images/birthi_falls_kumaon_1797765818198.jpg',
  khaliyaTop: '/src/assets/images/khaliya_top_trek_1797765818112.jpg',
  kalamuniTop: '/src/assets/images/kalamuni_top_pass_1797765818122.jpg',
};

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: 'noida',
    name: 'Noida',
    sublabel: 'START / HOME, 200m',
    elevation: 200,
    legKm: 0,
    cumulativeKm: 0,
    driveTimeFromPrev: 'Start',
    stage: 'plains',
    isElevationKey: true,
    mapX: 62,
    mapY: 185,
    labelPos: 'bottom',
    elevX: 80,
    day: 1,
    highway: 'NH-9 (Delhi–Meerut Expy → Hapur Rd)',
    description:
      'Depart early before 5:30 AM from Noida to clear Dasna and Pilkhuwa traffic effortlessly. Fill up fuel and verify tire pressure before entering the expressway.',
    tips: [
      'Early morning departure saves 60–90 minutes crossing Ghaziabad & Hapur bypass.',
      'FASTag balance should cover round-trip tolls along NH-9 and NH-109.',
    ],
    foodAndFuel: 'Full tank at Noida Sector 18/62 before hitting NH-9.',
  },
  {
    id: 'hapur',
    name: 'Hapur',
    elevation: 215,
    legKm: 50,
    legLabel: '50km',
    cumulativeKm: 50,
    driveTimeFromPrev: '1 hr 10 min',
    stage: 'plains',
    mapX: 158,
    mapY: 196,
    labelPos: 'bottom',
    day: 1,
    highway: 'NH-9',
    description:
      'First flat plains checkpoint past the Dasna stretch. Smooth multi-lane highway bypasses Hapur town cleanly with good rest stops just ahead.',
    tips: [
      'Stay on the elevated Hapur bypass rather than cutting through town.',
      'Watch for merging tractor/slow lane traffic near rural exits.',
    ],
    foodAndFuel: 'Highway dhabas and tea stalls along the bypass towards Garhmukteshwar.',
  },
  {
    id: 'gajraula',
    name: 'Gajraula',
    elevation: 225,
    legKm: 45,
    legLabel: '45km',
    cumulativeKm: 95,
    driveTimeFromPrev: '1 hr',
    stage: 'plains',
    mapX: 238,
    mapY: 164,
    labelPos: 'bottom',
    day: 1,
    highway: 'NH-9',
    description:
      'Classic North Indian highway breakfast halt just across the Ganga bridge at Garhmukteshwar. Wide parking, clean washrooms, and dependable eateries.',
    tips: [
      'Best stop on Day 1 for parathas, chai, and a quick stretch.',
      'Garhmukteshwar Ganga bridge occasionally slows down on festival mornings.',
    ],
    foodAndFuel: 'Multiple well-known highway food plazas & IOCL/HP stations.',
  },
  {
    id: 'moradabad',
    name: 'Moradabad',
    elevation: 198,
    legKm: 55,
    legLabel: '55km',
    cumulativeKm: 150,
    driveTimeFromPrev: '1 hr 15 min',
    stage: 'plains',
    mapX: 332,
    mapY: 145,
    labelPos: 'top',
    day: 1,
    highway: 'NH-9 Bypass',
    description:
      'Famous brassware city approached via a fast southern bypass. This is the smooth mid-plains cruise segment before peeling northeast toward Terai country.',
    tips: [
      'Follow signage for Rampur / Bareilly bypass to stay out of city congestion.',
      'Check cooling system and washer fluid while driving through warm plains dust.',
    ],
    foodAndFuel: 'Clean café stops and fuel pumps available just past the toll plaza.',
  },
  {
    id: 'rampur',
    name: 'Rampur',
    elevation: 192,
    legKm: 30,
    legLabel: '30km',
    cumulativeKm: 180,
    driveTimeFromPrev: '45 min',
    stage: 'plains',
    mapX: 414,
    mapY: 173,
    labelPos: 'bottom',
    day: 1,
    highway: 'NH-9 → NH-87 / Bilaspur Rd',
    description:
      'Crucial turn-off point leaving NH-9 north-east toward Rudrapur and Kichha. The landscape gradually shifts from dry plains to lush sugarcane belts.',
    tips: [
      'Watch closely for the Rampur–Rudrapur highway bifurcation.',
      'Patchy stretches occasionally appear between Bilaspur and Rudrapur after monsoon.',
    ],
    foodAndFuel: 'Last major city stretch before entering Uttarakhand Terai.',
  },
  {
    id: 'kichha',
    name: 'Kichha',
    elevation: 215,
    legKm: 75,
    legLabel: '75km',
    cumulativeKm: 255,
    driveTimeFromPrev: '2 hr',
    stage: 'plains',
    badge: {
      type: 'overnight',
      line1: 'OVERNIGHT',
      line2: 'STAY',
    },
    mapX: 506,
    mapY: 158,
    labelPos: 'bottom',
    day: 1,
    highway: 'NH-74 (Rudrapur–Sitarganj corridor)',
    description:
      'Strategic Day 1 overnight stop in the Terai foothills belt. Stopping here breaks the long journey neatly so you tackle the entire Kumaon mountain climb fresh in daylight.',
    tips: [
      'Arrive before dusk, rest well, and plan a 6:30 AM launch toward Tanakpur.',
      'Kichha also serves as the junction for the faster return route via Rudrapur.',
    ],
    foodAndFuel: 'Good family hotels, bakeries, and 24-hour highway fuel pumps.',
  },
  {
    id: 'sitarganj',
    name: 'Sitarganj',
    elevation: 230,
    legKm: 30,
    legLabel: '30km',
    cumulativeKm: 285,
    driveTimeFromPrev: '45 min',
    stage: 'plains',
    mapX: 580,
    mapY: 199,
    labelPos: 'bottom',
    day: 2,
    highway: 'NH-125 / Tanakpur Hwy',
    description:
      'Early Day 2 roll-out through peaceful flat Terai farmland and forested corridors with occasional misty mornings.',
    tips: [
      'Expect two-wheeler traffic around market hours in Sitarganj town.',
      'Keep headlights ready during winter morning fog in Terai.',
    ],
    foodAndFuel: 'Quick tea stalls and reliable fuel stations on the main highway.',
  },
  {
    id: 'khatima',
    name: 'Khatima',
    elevation: 245,
    legKm: 22,
    legLabel: '22km',
    cumulativeKm: 307,
    driveTimeFromPrev: '35 min',
    stage: 'plains',
    mapX: 616,
    mapY: 170,
    labelPos: 'top',
    day: 2,
    highway: 'NH-9 / Tanakpur Rd',
    description:
      'Gateway town approaching the Sharda River valley. From here the foothills loom visibly ahead as the highway straightens towards Tanakpur.',
    tips: [
      'Good point to top off snacks, bottled water, and motion-sickness tablets.',
      'Speed limits drop through forested stretches near the Uttarakhand–Nepal border.',
    ],
    foodAndFuel: 'Small bakeries, medical stores, and clean roadside petrol pumps.',
  },
  {
    id: 'tanakpur',
    name: 'Tanakpur',
    sublabel: '255m',
    elevation: 255,
    legKm: 25,
    cumulativeKm: 332,
    driveTimeFromPrev: '40 min',
    stage: 'foothills',
    isElevationKey: true,
    mapX: 656,
    mapY: 226,
    labelPos: 'bottom',
    elevX: 336,
    day: 2,
    highway: 'NH-9 (Kailash Mansarovar Route)',
    description:
      'Where the plains end and the great Himalayan climb begins along the turquoise Sharda River. A wide, newly strengthened all-weather road winds sharply upward toward Champawat.',
    tips: [
      'Top up fuel at Tanakpur — mountain pump availability is sparser past Lohaghat.',
      'Shift to lower gears comfortably on steep switchbacks and give uphill vehicles priority.',
    ],
    foodAndFuel: 'Full-service stations, ATMs, and riverside breakfast dhabas.',
  },
  {
    id: 'champawat',
    name: 'Champawat',
    sublabel: '1,610m',
    elevation: 1610,
    legKm: 72,
    legLabel: '72km',
    cumulativeKm: 404,
    driveTimeFromPrev: '2 hr 20 min',
    stage: 'mid-himalaya',
    isElevationKey: true,
    mapX: 734,
    mapY: 168,
    labelPos: 'top',
    elevX: 488,
    day: 2,
    highway: 'NH-9',
    description:
      'Historic former capital of the Chand dynasty perched at 1,610 m. Crisp pine air replaces the warmth of the plains after a dramatic 1,355 m vertical climb.',
    tips: [
      'Stop briefly at Baleshwar Temple for intricate Kumaoni stone carvings if time allows.',
      'Cooler mountain winds pick up — keep a light fleece handy in the cabin.',
    ],
    foodAndFuel: 'Town cafés, fresh hill fruit stalls, and HP/IOCL fuel outlets.',
  },
  {
    id: 'lohaghat',
    name: 'Lohaghat',
    sublabel: '1,754m',
    elevation: 1754,
    legKm: 14,
    cumulativeKm: 418,
    driveTimeFromPrev: '35 min',
    stage: 'mid-himalaya',
    isElevationKey: true,
    mapX: 792,
    mapY: 185,
    labelPos: 'bottom',
    elevX: 598,
    day: 2,
    highway: 'NH-9',
    description:
      'Quiet pine-and-deodar ridge town along the Lohawati River, sitting slightly higher than both Champawat and Pithoragarh with panoramic terraced valleys.',
    tips: [
      'Mayawati Ashram and Abbott Mount are short scenic detours nearby.',
      'Ideal lunch break before the sweeping descent-and-climb toward Pithoragarh.',
    ],
    foodAndFuel: 'Fresh Kumaoni thali eateries and town market bakeries.',
  },
  {
    id: 'pithoragarh',
    name: 'Pithoragarh',
    sublabel: '1,650m',
    elevation: 1650,
    legKm: 60,
    legLabel: '60km',
    cumulativeKm: 478,
    driveTimeFromPrev: '2 hr',
    stage: 'mid-himalaya',
    isElevationKey: true,
    mapX: 874,
    mapY: 193,
    labelPos: 'bottom',
    elevX: 710,
    day: 2,
    highway: 'NH-9 → Thal–Munsiyari Rd',
    description:
      'Often called Little Kashmir, this broad Soar Valley bowl is the last major district hub. Great base for overnight rest on Day 2 before heading into remote upper Johar valley.',
    tips: [
      'Refuel to 100% here and carry cash — ATMs beyond Thal can be intermittent.',
      'Service workshops and medical pharmacies are well stocked in Pithoragarh.',
    ],
    foodAndFuel: 'Full city amenities, reliable hotels, ATMs, and fuel pumps.',
  },
  {
    id: 'thal',
    name: 'Thal',
    elevation: 950,
    legKm: 55,
    legLabel: '55km',
    cumulativeKm: 533,
    driveTimeFromPrev: '2 hr',
    stage: 'mid-himalaya',
    mapX: 966,
    mapY: 152,
    labelPos: 'bottom',
    day: 3,
    highway: 'Thal–Munsiyari Mountain Rd',
    description:
      'Dramatic river valley town along the rushing Ramganga River. Here the highway narrows into an intimate Himalayan cliff-side drive climbing steadily north.',
    tips: [
      'Check for the historic Baleshwar Mahadev temple by the iron suspension bridge.',
      'Road surface becomes narrower past Thal — honk generously around blind bends.',
    ],
    foodAndFuel: 'Simple pahadi dhabas serving rajma-chawal and Maggi by the river.',
  },
  {
    id: 'birthi-falls',
    name: 'Birthi Falls',
    sublabel: '1,680m',
    elevation: 1680,
    legKm: 20,
    legLabel: '20km',
    cumulativeKm: 553,
    driveTimeFromPrev: '1 hr',
    stage: 'mid-himalaya',
    isElevationKey: true,
    mapX: 1018,
    mapY: 174,
    labelPos: 'bottom',
    elevX: 818,
    day: 3,
    highway: 'Thal–Munsiyari Rd',
    description:
      'A breathtaking 126-meter tiered cascade plunging down dark mossy cliffs right beside the Munsiyari road. A short 15-minute uphill trail brings you to the cool mist pool.',
    tips: [
      'Best photographed in soft mid-morning light before noon glare hits the canyon.',
      'Stone trail gets slippery during heavy mist — wear gripped shoes.',
    ],
    foodAndFuel: 'Small KMVN rest house canteen and steaming roadside tea shops.',
    image: PHOTOS.birthiFalls,
    imageCaption: 'Birthi Falls cascading into the Kumaon valley along the road to Kalamuni Top.',
  },
  {
    id: 'kalamuni-top',
    name: 'Kalamuni Top',
    sublabel: '2,740m',
    elevation: 2740,
    legKm: 20,
    legLabel: '20km',
    cumulativeKm: 573,
    driveTimeFromPrev: '1 hr 15 min',
    stage: 'high-pass',
    isElevationKey: true,
    mapX: 1084,
    mapY: 152,
    labelPos: 'top',
    elevX: 940,
    day: 3,
    highway: 'Thal–Munsiyari Rd (Pass)',
    description:
      'The dramatic high mountain pass crowned by the Kali temple and fluttering prayer flags. On clear days, the Panchachuli massif opens suddenly across the northern horizon.',
    tips: [
      'Temperature drops noticeably here compared to Birthi Falls — layer up before stepping out.',
      'In winter (Dec–Feb), black ice can linger in shaded curves around the pass.',
    ],
    foodAndFuel: 'Tiny mountain tea shack at the pass serving hot chai and biscuits.',
    image: PHOTOS.kalamuniTop,
    imageCaption: 'Deodar ridges and prayer flags marking the crest at Kalamuni Top (2,740 m).',
  },
  {
    id: 'munsiyari',
    name: 'Munsiyari',
    sublabel: '2,200m',
    elevation: 2200,
    legKm: 15,
    legLabel: '15km',
    cumulativeKm: 588,
    driveTimeFromPrev: '45 min',
    stage: 'mid-himalaya',
    isElevationKey: true,
    badge: {
      type: 'final',
      line1: 'FINAL STAY:',
      line2: 'NAINA HOMESTAY',
    },
    mapX: 1162,
    mapY: 162,
    labelPos: 'bottom',
    elevX: 1074,
    day: 3,
    highway: 'Johar Valley Base (Naina Homestay)',
    description:
      'The jewel of the Johar Valley sitting face-to-face with the five snow peaks of Panchachuli. Base camp at Naina Homestay offers peaceful terrace views and access to every high trail.',
    tips: [
      'Wake up before sunrise for alpenglow turning Panchachuli brilliant amber-rose.',
      'Keep afternoon exploration light on Day 3 to acclimatize comfortably to 2,200 m.',
    ],
    foodAndFuel: 'Local Kumaoni meals at Naina Homestay; market stalls and limited fuel in town.',
    image: PHOTOS.panchachuli,
    imageCaption: 'Sunrise over the five Panchachuli peaks seen from a stone homestay terrace in Munsiyari.',
  },
  {
    id: 'balati-bend',
    name: 'Balati Bend',
    elevation: 2650,
    legKm: 10,
    legLabel: '10km',
    cumulativeKm: 598,
    driveTimeFromPrev: '30 min',
    stage: 'high-pass',
    mapX: 1272,
    mapY: 146,
    labelPos: 'bottom',
    day: 4,
    highway: 'Munsiyari–Balati Road (Trailhead)',
    description:
      'The roadhead bend above Munsiyari where vehicles park and the ridge trek toward Khaliya Top climbs through oak, birch, and rhododendron forest.',
    tips: [
      'Start by 7:00 AM for crystal-clear morning panoramas before afternoon clouds build.',
      'Carry at least 2L of water and energy snacks — trail stalls are seasonal.',
    ],
    foodAndFuel: 'Pack breakfast and trail lunch from Munsiyari or Naina Homestay.',
  },
  {
    id: 'khaliya-top',
    name: 'Khaliya Top',
    sublabel: '3,500m',
    elevation: 3500,
    legKm: 10,
    legLabel: '10km trek',
    cumulativeKm: 608,
    driveTimeFromPrev: '3–4 hr trek',
    stage: 'trek',
    isTrek: true,
    isElevationKey: true,
    mapX: 1246,
    mapY: 106,
    labelPos: 'left',
    elevX: 1170,
    day: 4,
    highway: 'Alpine Ridge Trek',
    description:
      'Sweeping high-altitude bugyal meadow offering jaw-dropping 360° vistas of Panchachuli, Rajrambha, Nanda Kot, and Hardeol towering directly across the valley.',
    tips: [
      'Pace steadily and hydrate frequently above 3,000 m to prevent light altitude fatigue.',
      'Layers, windbreaker, sunglasses, and trekking poles make the climb vastly smoother.',
    ],
    foodAndFuel: 'Seasonal wooden trek huts near the meadow; bring trail snacks and thermos.',
    image: PHOTOS.khaliyaTop,
    imageCaption: 'Stone-paved alpine trail climbing toward Khaliya Top meadow (3,500 m).',
  },
  {
    id: 'zero-point',
    name: 'Zero Point',
    sublabel: '4,000m',
    elevation: 4000,
    legKm: 1,
    legLabel: '1km trek',
    cumulativeKm: 609,
    driveTimeFromPrev: '45–60 min trek',
    stage: 'trek',
    isTrek: true,
    isElevationKey: true,
    mapX: 1272,
    mapY: 70,
    labelPos: 'top',
    elevX: 1266,
    day: 4,
    highway: 'Summit Ridge Trek',
    description:
      'The high crowning ridge of the trip at ~4,000 m. Unobstructed views sweep directly into the glacial valleys of the eastern Kumaon Himalaya.',
    tips: [
      'Do not linger too late — begin descending well before 1:30 PM as mountain fog rolls in fast.',
      'Even on sunny days, wind chill at the summit can be sharp.',
    ],
    foodAndFuel: 'Carry hot tea/water in an insulated flask and dry fruits.',
  },
];

// Key elevation profile stations matching the poster's exact sequence & altitudes
export const ELEVATION_STATIONS = [
  { id: 'noida', label: 'Noida', elev: '200m', x: 80, yElev: 200 },
  { id: 'tanakpur', label: 'Tanakpur', elev: '255m', x: 336, yElev: 255 },
  { id: 'champawat', label: 'Champawat', elev: '1,610m', x: 488, yElev: 1610 },
  { id: 'lohaghat', label: 'Lohaghat', elev: '1,754m', x: 598, yElev: 1754 },
  { id: 'pithoragarh', label: 'Pithoragarh', elev: '1,650m', x: 710, yElev: 1650 },
  { id: 'birthi-falls', label: 'Birthi Falls', elev: '1,680m', x: 818, yElev: 1680 },
  { id: 'kalamuni-top', label: 'Kalamuni Top', elev: '2,740m', x: 940, yElev: 2740 },
  { id: 'munsiyari', label: 'Munsiyari', elev: '2,200m', x: 1074, yElev: 2200 },
  { id: 'khaliya-top', label: 'Khaliya Top &', elev: '3,500m', x: 1170, yElev: 3500 },
  { id: 'zero-point', label: 'Zero Point', elev: '4,000m', x: 1266, yElev: 4000 },
];

export const LOCAL_HIGHLIGHTS: LocalHighlight[] = [
  {
    id: 'sarmoli',
    name: 'Sarmoli',
    distanceLabel: '2 km from town',
    distanceKm: 2,
    category: 'Village',
    bestTime: 'Late afternoon walk',
    summary:
      'A celebrated community-run eco-tourism village above Munsiyari known for terraced buckwheat farms, homestays, stone alleys, and sweeping sunrise horizons.',
    tip: 'Walk through the upper lane past Mesar Kund pond for calm birdwatching and reflection views.',
    image: PHOTOS.panchachuli,
  },
  {
    id: 'tribal-museum',
    name: 'Tribal Museum',
    distanceLabel: '1.5 km from town',
    distanceKm: 1.5,
    category: 'Culture',
    bestTime: '10:00 AM – 4:00 PM',
    summary:
      'The Tribal Heritage Museum preserves the rich trade, weaving, mountaineering, and pastoral heritage of the Shauka / Bhotiya community of Johar Valley.',
    tip: 'Spend an unhurried hour reading the historic Indo-Tibetan salt trade logs and photographs.',
  },
  {
    id: 'darkot',
    name: 'Darkot',
    distanceLabel: '6 km from town',
    distanceKm: 6,
    category: 'Village',
    bestTime: 'Morning',
    summary:
      'Traditional artisan village famous for handwoven pashmina shawls, sheep-wool carpets, and finely carved Kumaoni wooden balconies.',
    tip: 'Visit local women-led weaving cooperatives to see traditional wooden pit looms in action.',
  },
  {
    id: 'madkot-hot-springs',
    name: 'Madkot Hot Springs',
    distanceLabel: '22km',
    distanceKm: 22,
    category: 'Nature',
    bestTime: 'Early morning or sunset',
    summary:
      'Natural geothermal sulphur springs tucked beside the Gori Ganga River on a scenic valley drive descending east from Munsiyari.',
    tip: 'Pair with a riverside tea stop and wear slip-resistant sandals on the smooth wet stones.',
    image: PHOTOS.birthiFalls,
  },
  {
    id: 'nanda-devi-temple',
    name: 'Nanda Devi Temple',
    distanceLabel: '3 km from town',
    distanceKm: 3,
    category: 'Temple',
    bestTime: 'Sunrise (golden hour)',
    summary:
      'Quiet hillside shrine dedicated to the revered goddess of Kumaon, offering arguably the cleanest unobstructed front-row vista of the Panchachuli massif.',
    tip: 'Dress modestly and arrive around 6:00 AM for peaceful temple bells and crisp mountain light.',
    image: PHOTOS.kalamuniTop,
  },
  {
    id: 'betulidhar',
    name: 'Betulidhar',
    distanceLabel: '5km',
    distanceKm: 5,
    category: 'Viewpoint',
    bestTime: 'Dawn or golden hour',
    summary:
      'Broad grassy ridge and rhododendron garden perched above the town road, famed for brilliant sunrise photography and wide winter alpine vistas.',
    tip: 'In March–April, the surrounding slopes burst crimson with wild buransh (rhododendron) blooms.',
    image: PHOTOS.khaliyaTop,
  },
];

export const ITINERARY_DAYS: DayPlan[] = [
  {
    day: 1,
    title: 'Plains Run to the Terai Gateway',
    routeSummary: 'Noida → Hapur → Gajraula → Moradabad → Rampur → Kichha',
    distanceKm: 255,
    duration: '6 hr 30 min driving',
    nightStay: 'Kichha (Overnight Stay)',
    defaultStartTime: '05:30',
    stops: ['Noida', 'Hapur', 'Gajraula', 'Moradabad', 'Rampur', 'Kichha'],
    highlights: ['Expressway dawn exit', 'Breakfast halt at Gajraula', 'Restful Terai night before climbing'],
    roadCondition: 'Smooth 4/6-lane expressway to Rampur; steady two-lane highway approaching Kichha.',
    defaultNotes: 'Fill fuel tank at Noida. Stop at Gajraula for breakfast around 7:30 AM. Check in early at Kichha.',
  },
  {
    day: 2,
    title: 'Ascending the Kumaon Ridge',
    routeSummary: 'Kichha → Sitarganj → Khatima → Tanakpur → Champawat → Lohaghat → Pithoragarh',
    distanceKm: 223,
    duration: '6 hr 45 min driving',
    nightStay: 'Pithoragarh (Soar Valley)',
    defaultStartTime: '06:30',
    stops: ['Kichha', 'Sitarganj', 'Khatima', 'Tanakpur', 'Champawat', 'Lohaghat', 'Pithoragarh'],
    highlights: ['Sharda River entry at Tanakpur', '1,355m climb to Champawat', 'Pine ridge stop at Lohaghat'],
    roadCondition: 'All-weather wide mountain highway (NH-9) with steady hairpin ascents.',
    defaultNotes: 'Top up tank at Tanakpur before the climb. Lunch break in Lohaghat or Champawat.',
  },
  {
    day: 3,
    title: 'Waterfalls, High Pass & Panchachuli',
    routeSummary: 'Pithoragarh → Thal → Birthi Falls → Kalamuni Top → Munsiyari',
    distanceKm: 110,
    duration: '5 hr 15 min driving + stops',
    nightStay: 'Naina Homestay, Munsiyari',
    defaultStartTime: '07:00',
    stops: ['Pithoragarh', 'Thal', 'Birthi Falls', 'Kalamuni Top', 'Munsiyari'],
    highlights: ['Ramganga valley at Thal', '126m Birthi Falls hike', 'Kalamuni Top pass (2,740m)'],
    roadCondition: 'Narrower scenic mountain road past Thal. Careful blind-corner driving required.',
    defaultNotes: 'Keep warm jackets accessible for Kalamuni Top. Reach Naina Homestay before sunset.',
  },
  {
    day: 4,
    title: 'High-Altitude Meadow & Summit Trek',
    routeSummary: 'Munsiyari → Balati Bend → Khaliya Top (3,500m) → Zero Point (4,000m) → Munsiyari',
    distanceKm: 21,
    duration: '6–7 hr round-trip trek',
    nightStay: 'Naina Homestay, Munsiyari',
    defaultStartTime: '07:00',
    stops: ['Munsiyari', 'Balati Bend', 'Khaliya Top', 'Zero Point'],
    highlights: ['Rhododendron forest climb', '360° Panchachuli & Nanda Kot views', '4,000m Zero Point ridge'],
    roadCondition: '10km mountain drive to Balati Bend followed by steady stone-paved alpine trail.',
    defaultNotes: 'Carry 2L water per person, rain shell, energy bars, and trekking poles. Start descending by 1:30 PM.',
  },
  {
    day: 5,
    title: 'Johar Valley Culture & Local Highlights',
    routeSummary: 'Sarmoli · Tribal Museum · Darkot · Madkot Hot Springs · Nanda Devi Temple · Betulidhar',
    distanceKm: 58,
    duration: 'Relaxed full day exploration',
    nightStay: 'Naina Homestay, Munsiyari',
    defaultStartTime: '06:00',
    stops: ['Nanda Devi Temple', 'Sarmoli', 'Tribal Museum', 'Darkot', 'Madkot Hot Springs', 'Betulidhar'],
    highlights: ['Sunrise at Nanda Devi Temple', 'Handwoven shawls in Darkot', 'Warm soak near Madkot (22km)'],
    roadCondition: 'Local paved village lanes and scenic Gori Ganga descent road to Madkot.',
    defaultNotes: 'Catch sunrise at Nanda Devi Temple or Betulidhar (5km). Enjoy a slow Kumaoni dinner back at Naina Homestay.',
  },
  {
    day: 6,
    title: 'Return Circuit via Rudrapur & Kichha',
    routeSummary: 'Munsiyari → Pithoragarh → Tanakpur → Kichha → Rudrapur → Rampur → Noida',
    distanceKm: 588,
    duration: 'Split comfortably or long push via Rudrapur & Kichha',
    nightStay: 'Home (Noida)',
    defaultStartTime: '05:30',
    stops: ['Munsiyari', 'Kichha', 'Rudrapur', 'Noida'],
    highlights: ['Scenic return descent', 'Smooth Rudrapur–Kichha highway link', 'Evening arrival in Noida'],
    roadCondition: 'Continuous descent through Kumaon ridges transitioning to wide plains highways.',
    defaultNotes: 'Optional: split return with an overnight halt at Kichha or Haldwani/Rudrapur for a relaxed finish.',
  },
];

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'c1', category: 'Vehicle & Docs', label: 'Original RC, driving license, PUC & valid insurance', essential: true, checked: false },
  { id: 'c2', category: 'Vehicle & Docs', label: 'FASTag topped up for round-trip NH-9 tolls', essential: true, checked: false },
  { id: 'c3', category: 'Vehicle & Docs', label: 'Brake pads, coolant, engine oil & wiper blades inspected', essential: true, checked: false },
  { id: 'c4', category: 'Vehicle & Docs', label: 'Spare tire pressure checked + tow rope & jumper cables', essential: true, checked: false },
  { id: 'c5', category: 'Mountain Driving', label: 'Offline Google Maps downloaded for Pithoragarh–Munsiyari', essential: true, checked: false },
  { id: 'c6', category: 'Mountain Driving', label: 'Motion sickness tablets & ginger candies for passengers', essential: false, checked: false },
  { id: 'c7', category: 'Mountain Driving', label: 'Portable tire inflator & digital puncture kit', essential: false, checked: false },
  { id: 'c8', category: 'Mountain Driving', label: 'Cash in small denominations (ATMs sparse past Thal)', essential: true, checked: false },
  { id: 'c9', category: 'Trek Gear', label: 'Broken-in trekking shoes with deep wet-rock grip', essential: true, checked: false },
  { id: 'c10', category: 'Trek Gear', label: '20L daypack + 2L reusable water bottles / hydration', essential: true, checked: false },
  { id: 'c11', category: 'Trek Gear', label: 'Pair of adjustable trekking poles for Khaliya descent', essential: false, checked: false },
  { id: 'c12', category: 'Trek Gear', label: 'UV sunglasses, SPF 50 sunscreen & lip balm', essential: true, checked: false },
  { id: 'c13', category: 'Warm Layers', label: 'Thermal inner tops & bottoms (nights dip sharply)', essential: true, checked: false },
  { id: 'c14', category: 'Warm Layers', label: 'Mid-weight fleece or down jacket for Kalamuni & summit', essential: true, checked: false },
  { id: 'c15', category: 'Warm Layers', label: 'Windproof / waterproof shell jacket (mountain mist)', essential: true, checked: false },
  { id: 'c16', category: 'Warm Layers', label: 'Woolen cap, neck buff & insulated trek gloves', essential: false, checked: false },
  { id: 'c17', category: 'Essentials', label: 'Power bank (20,000mAh) + car USB fast charger', essential: true, checked: false },
  { id: 'c18', category: 'Essentials', label: 'Basic first-aid kit (blister tape, ORS, paracetamol)', essential: true, checked: false },
  { id: 'c19', category: 'Essentials', label: 'Insulated flask for hot chai at Zero Point', essential: false, checked: false },
  { id: 'c20', category: 'Essentials', label: 'Headlamp or compact flashlight with spare batteries', essential: false, checked: false },
];

export const RETURN_ROUTE_SUMMARY = {
  title: 'RETURN ROUTE via RUDRAPUR & KICHHA',
  outboundKm: 609, // Noida to Zero Point including 10km drive + 11km trek; driving to Munsiyari is 588km
  drivingToMunsiyariKm: 588,
  returnKm: 588,
  localSightseeingKm: 58,
  description:
    'The dashed terracotta return arc descends from Munsiyari back through Pithoragarh, Lohaghat, and Tanakpur, joining the smoother Kichha–Rudrapur–Rampur corridor before returning via NH-9 into Noida.',
};

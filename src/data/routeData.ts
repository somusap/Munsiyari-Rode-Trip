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
    legKm: 58,
    legLabel: '58km',
    cumulativeKm: 58,
    driveTimeFromPrev: '1 hr 15 min',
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
    legKm: 52,
    legLabel: '52km',
    cumulativeKm: 110,
    driveTimeFromPrev: '1 hr 05 min',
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
    legKm: 56,
    legLabel: '56km',
    cumulativeKm: 166,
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
      'Check cooling system and washer fluid while riding through morning plains fog.',
    ],
    foodAndFuel: 'Clean café stops and fuel pumps available just past the toll plaza.',
  },
  {
    id: 'rampur',
    name: 'Rampur',
    elevation: 192,
    legKm: 32,
    legLabel: '32km',
    cumulativeKm: 198,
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
    legKm: 46,
    legLabel: '46km',
    cumulativeKm: 244,
    driveTimeFromPrev: '1 hr 10 min',
    stage: 'plains',
    mapX: 506,
    mapY: 158,
    labelPos: 'bottom',
    day: 1,
    highway: 'NH-74 (Rudrapur–Sitarganj corridor)',
    description:
      'Key Terai transit junction on the way to Nanak Mata, Khatima, and Banbasa. Smooth flat highway stretch ideal for a quick tea or fuel stop.',
    tips: [
      'Take the Sitarganj–Nanak Mata corridor east toward Banbasa.',
      'Watch closely for two-wheeler traffic around Kichha town market.',
    ],
    foodAndFuel: 'Highway dhabas, bakeries, and 24-hour fuel stations.',
  },
  {
    id: 'sitarganj',
    name: 'Sitarganj',
    elevation: 230,
    legKm: 26,
    legLabel: '26km',
    cumulativeKm: 270,
    driveTimeFromPrev: '40 min',
    stage: 'plains',
    mapX: 580,
    mapY: 199,
    labelPos: 'bottom',
    day: 1,
    highway: 'NH-125 (via Nanak Mata)',
    description:
      'Peaceful Terai farmland corridor leading directly past the revered Nanak Mata Gurdwara toward Khatima and Banbasa.',
    tips: [
      'Stop briefly at Nanak Mata along this stretch if making good daylight time.',
      'Keep fog lamps ready during winter morning mist.',
    ],
    foodAndFuel: 'Quick tea stalls and reliable fuel stations on the main highway.',
  },
  {
    id: 'banbasa',
    name: 'Banbasa',
    elevation: 240,
    legKm: 36,
    legLabel: '36km',
    cumulativeKm: 306,
    driveTimeFromPrev: '50 min',
    stage: 'plains',
    badge: {
      type: 'overnight',
      line1: 'OVERNIGHT',
      line2: 'STAY',
    },
    mapX: 616,
    mapY: 170,
    labelPos: 'top',
    day: 1,
    highway: 'NH-9 (Chandani, via Khatima)',
    description:
      'Day 1 overnight stop (25 Dec) at Vivek Hotel and Aqua Swimming Pool, Chandani, Banbasa (Uttarakhand 262310) — room fare ₹650/room. Perfectly positioned just below Tanakpur for a fresh morning mountain climb.',
    tips: [
      'Confirm early check-in, Wi-Fi, and secure bike parking at Vivek Hotel.',
      'Tanakpur petrol pumps are just 12 km ahead — top up before climbing.',
    ],
    foodAndFuel: 'Hotel dining, local bakeries, and highway pumps approaching Tanakpur.',
  },
  {
    id: 'tanakpur',
    name: 'Tanakpur',
    sublabel: '255m',
    elevation: 255,
    legKm: 12,
    cumulativeKm: 318,
    driveTimeFromPrev: '25 min',
    stage: 'foothills',
    isElevationKey: true,
    mapX: 656,
    mapY: 226,
    labelPos: 'bottom',
    elevX: 336,
    day: 2,
    highway: 'NH-9 (Kailash Mansarovar Route)',
    description:
      'Where the plains end and the great Himalayan climb begins along the turquoise Sharda River. Only 12 km from Banbasa, making for a super fresh start.',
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
    legKm: 75,
    legLabel: '75km',
    cumulativeKm: 393,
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
      'Cooler mountain winds pick up — add a windproof layer before pushing higher.',
    ],
    foodAndFuel: 'Town cafés, fresh hill fruit stalls, and HP/IOCL fuel outlets.',
  },
  {
    id: 'lohaghat',
    name: 'Lohaghat',
    sublabel: '1,754m',
    elevation: 1754,
    legKm: 14,
    cumulativeKm: 407,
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
      'Ideal fuel & lunch break before the sweeping descent-and-climb toward Pithoragarh.',
    ],
    foodAndFuel: 'Fresh Kumaoni thali eateries and town market bakeries.',
  },
  {
    id: 'pithoragarh',
    name: 'Pithoragarh',
    sublabel: '1,650m',
    elevation: 1650,
    legKm: 62,
    legLabel: '62km',
    cumulativeKm: 469,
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
      'Often called Little Kashmir, this broad Soar Valley bowl is the last major district hub before entering upper Johar valley. Winter backup: if Kalamuni is icy, take Askot → Jauljibi → Madkot → Munsiyari.',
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
    legKm: 62,
    legLabel: '62km',
    cumulativeKm: 531,
    driveTimeFromPrev: '2 hr',
    stage: 'mid-himalaya',
    mapX: 966,
    mapY: 152,
    labelPos: 'bottom',
    day: 2,
    highway: 'Thal–Munsiyari Mountain Rd',
    description:
      'Dramatic river valley town along the rushing Ramganga River. Here the highway narrows into an intimate Himalayan cliff-side ride climbing steadily north.',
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
    legKm: 25,
    legLabel: '25km',
    cumulativeKm: 556,
    driveTimeFromPrev: '1 hr',
    stage: 'mid-himalaya',
    isElevationKey: true,
    mapX: 1018,
    mapY: 174,
    labelPos: 'bottom',
    elevX: 818,
    day: 2,
    highway: 'Thal–Munsiyari Rd',
    description:
      'A breathtaking 126-meter tiered cascade plunging down dark mossy cliffs right beside the Munsiyari road. Also revisited midday on Day 7 and on the Day 9 descent.',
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
    legKm: 24,
    legLabel: '24km',
    cumulativeKm: 580,
    driveTimeFromPrev: '1 hr 15 min',
    stage: 'high-pass',
    isElevationKey: true,
    mapX: 1084,
    mapY: 152,
    labelPos: 'top',
    elevX: 940,
    day: 2,
    highway: 'Thal–Munsiyari Rd (Pass)',
    description:
      'The dramatic high mountain pass crowned by the Kali temple and fluttering prayer flags. Plan a midday stop here for Betulidhar & Kalamuni views in warmer sunlight.',
    tips: [
      'Temperature drops noticeably here compared to Birthi Falls — layer up before stepping out.',
      'In late December, watch carefully for black ice on shaded curves; use Askot–Jauljibi–Madkot fallback if advised.',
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
    legKm: 18,
    legLabel: '18km',
    cumulativeKm: 598,
    driveTimeFromPrev: '45 min',
    stage: 'mid-himalaya',
    isElevationKey: true,
    badge: {
      type: 'final',
      line1: 'BASE STAY:',
      line2: 'BRAHM KAMAL LODGE',
    },
    mapX: 1162,
    mapY: 162,
    labelPos: 'bottom',
    elevX: 1074,
    day: 2,
    highway: 'Munsyari-Madkot Rd (Brahm Kamal Lodge)',
    description:
      'Base camp at Brahm Kamal Lodge, Munsyari-Madkot Rd, Munsiyari (Uttarakhand 262554) from 26 Dec to 1 Jan (checkout 2 Jan, 7 nights · ₹1,300/room). Easy direct start for Madkot, Lilam, and local waterfalls.',
    tips: [
      'Wake up before sunrise for alpenglow turning Panchachuli brilliant amber-rose.',
      'Use Day 3 around Munsiyari market & Nanda Devi Temple to acclimatize to 2,200 m.',
    ],
    foodAndFuel: 'Meals and parking near Brahm Kamal Lodge; Munsiyari market & fuel station in town.',
    image: PHOTOS.panchachuli,
    imageCaption: 'Sunrise over the five Panchachuli peaks seen from Munsiyari in winter.',
  },
  {
    id: 'balati-bend',
    name: 'Balati Bend',
    elevation: 2250,
    legKm: 10,
    legLabel: '10km',
    cumulativeKm: 608,
    driveTimeFromPrev: '30 min',
    stage: 'high-pass',
    mapX: 1272,
    mapY: 146,
    labelPos: 'bottom',
    day: 4,
    highway: 'Munsiyari–Balati Road (Trailhead)',
    description:
      'The roadhead bend above Munsiyari where motorcycles park securely and the ridge trek toward Khaliya Top climbs through oak, birch, and rhododendron forest.',
    tips: [
      'Start by 7:00 AM for crystal-clear morning panoramas before afternoon clouds build.',
      'Carry at least 2L of water and energy snacks — trail stalls are seasonal.',
    ],
    foodAndFuel: 'Pack breakfast and trail lunch from Brahm Kamal Lodge or Munsiyari market.',
  },
  {
    id: 'khaliya-top',
    name: 'Khaliya Top',
    sublabel: '3,500m',
    elevation: 3500,
    legKm: 6.5,
    legLabel: '6.5km trek',
    cumulativeKm: 615,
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
    sublabel: '3,700m',
    elevation: 3700,
    legKm: 1,
    legLabel: '1km trek',
    cumulativeKm: 616,
    driveTimeFromPrev: '45 min trek',
    stage: 'trek',
    isTrek: true,
    isElevationKey: true,
    mapX: 1272,
    mapY: 70,
    labelPos: 'top',
    elevX: 1266,
    day: 5,
    highway: 'Summit Ridge Trek',
    description:
      'The high crowning ridge of the trip at ~3,700 m. Unobstructed views sweep directly into the glacial valleys of the eastern Kumaon Himalaya (~15 km round-trip foot trek from Balati Bend).',
    tips: [
      'Do not linger too late — begin descending well before afternoon weather rolls in.',
      'Even on sunny days, wind chill at the summit can be sharp.',
    ],
    foodAndFuel: 'Carry hot tea/water in an insulated flask and dry fruits.',
  },
];

// Key elevation profile stations matching synced route distances & altitudes
export const ELEVATION_STATIONS = [
  { id: 'noida', label: 'Noida', elev: '200m', x: 80, yElev: 200 },
  { id: 'tanakpur', label: 'Tanakpur', elev: '255m', x: 336, yElev: 255 },
  { id: 'champawat', label: 'Champawat', elev: '1,610m', x: 488, yElev: 1610 },
  { id: 'lohaghat', label: 'Lohaghat', elev: '1,754m', x: 598, yElev: 1754 },
  { id: 'pithoragarh', label: 'Pithoragarh', elev: '1,650m', x: 710, yElev: 1650 },
  { id: 'birthi-falls', label: 'Birthi Falls', elev: '1,680m', x: 818, yElev: 1680 },
  { id: 'kalamuni-top', label: 'Kalamuni Top', elev: '2,740m', x: 940, yElev: 2740 },
  { id: 'munsiyari', label: 'Munsiyari', elev: '2,200m', x: 1074, yElev: 2200 },
  { id: 'khaliya-top', label: 'Khaliya Top', elev: '3,500m', x: 1170, yElev: 3500 },
  { id: 'zero-point', label: 'Zero Point', elev: '3,700m', x: 1266, yElev: 3700 },
];

export const LOCAL_HIGHLIGHTS: LocalHighlight[] = [
  {
    id: 'panchachuli-sunrise',
    name: 'Panchachuli Sunrise',
    distanceLabel: 'In Munsiyari',
    distanceKm: 2,
    category: 'Viewpoint',
    bestTime: '6:00 – 7:00 AM',
    summary:
      'First amber-pink light sweeping across the five snow-covered peaks of the Panchachuli massif directly visible from Munsiyari ridges.',
    tip: 'Step out 15 minutes before official sunrise in late December for crisp alpenglow.',
    image: PHOTOS.panchachuli,
  },
  {
    id: 'birthi-falls',
    name: 'Birthi Falls',
    distanceLabel: '35 km from town',
    distanceKm: 35,
    category: 'Nature',
    bestTime: 'Midday / late morning',
    summary:
      'Dramatic 126 m tiered waterfall cascading down dark cliffs right beside the Thal–Munsiyari road.',
    tip: 'Stop comfortably on Day 7 midday or during the Day 9 descent to Banbasa.',
    image: PHOTOS.birthiFalls,
  },
  {
    id: 'kalamuni-betulidhar',
    name: 'Kalamuni Temple / Betulidhar',
    distanceLabel: '15–18 km from town',
    distanceKm: 18,
    category: 'Temple',
    bestTime: 'Midday (warmest road)',
    summary:
      'High-altitude Kali shrine at Kalamuni Pass (2,740 m) paired with the grassy Betulidhar ridge viewpoint.',
    tip: 'Ride midday when winter sunlight softens shaded curves and clears morning frost.',
    image: PHOTOS.kalamuniTop,
  },
  {
    id: 'khaliya-zero-point',
    name: 'Khaliya Top / Zero Point',
    distanceLabel: '10 km ride + trek',
    distanceKm: 10,
    category: 'Viewpoint',
    bestTime: 'Start 7:00 AM',
    summary:
      'Iconic alpine meadow trek rising from Balati Bend (2,250 m) to Khaliya Top (3,500 m) and Zero Point (3,700 m).',
    tip: 'Park bikes securely at Balati Bend and carry layers, water, and gripped shoes.',
    image: PHOTOS.khaliyaTop,
  },
  {
    id: 'madkot-hot-springs',
    name: 'Madkot Village / Hot Water Spring',
    distanceLabel: '22 km on lodge road',
    distanceKm: 22,
    category: 'Nature',
    bestTime: 'Late morning or afternoon',
    summary:
      'Natural geothermal sulphur springs tucked along the Gori Ganga right down Munsyari–Madkot Rd from Brahm Kamal Lodge.',
    tip: 'Pair with a riverside tea stop and wear slip-resistant sandals on wet rocks.',
  },
  {
    id: 'lilam-side',
    name: 'Lilam / Lilam Side',
    distanceLabel: '14–16 km from town',
    distanceKm: 16,
    category: 'Village',
    bestTime: 'Morning',
    summary:
      'Gateway village along the upper Gori Ganga gorge leading north into the historic Johar Valley trade trail.',
    tip: 'Ask Brahm Kamal Lodge about snow and road surface past the Lilam approach.',
  },
  {
    id: 'milam-ralam-glacier',
    name: 'Milam & Ralam Village / Glacier',
    distanceLabel: 'Trailhead via Lilam',
    distanceKm: 30,
    category: 'Nature',
    bestTime: 'Check winter status',
    summary:
      'Legendary high Himalayan villages and glacier routes of Johar Valley beyond Lilam along the Gori Ganga.',
    tip: 'Verify permit and winter access locally — glacier trails are usually closed/snowbound in late Dec–Jan.',
  },
  {
    id: 'sara-waterfall',
    name: 'Sara Village Waterfall',
    distanceLabel: 'Midday local loop',
    distanceKm: 18,
    category: 'Nature',
    bestTime: 'Midday',
    summary:
      'Quiet hillside cascade tucked near Sara village away from the main tourist highway.',
    tip: 'Visit during midday warmth alongside Talla Dummar / Dog Waterfall.',
  },
  {
    id: 'talla-dummar-dog-waterfall',
    name: 'Talla Dummar / Dog Waterfall',
    distanceLabel: '12 km from town',
    distanceKm: 12,
    category: 'Nature',
    bestTime: 'Morning / midday',
    summary:
      'Scenic tucked-away local waterfall spot near Talla Dummar village reachable on a short morning ride.',
    tip: 'Confirm exact offline pin with your lodge host before turning off the main road.',
  },
  {
    id: 'nanda-devi-temple',
    name: 'Nanda Devi Temple',
    distanceLabel: '3 km from town',
    distanceKm: 3,
    category: 'Temple',
    bestTime: 'Sunrise or sunset',
    summary:
      'Revered hillside shrine offering one of the cleanest panoramic backdrops of the Panchachuli range.',
    tip: 'Dress modestly and catch golden hour for quiet mountain light.',
  },
  {
    id: 'munsiyari-market',
    name: 'Munsiyari Market',
    distanceLabel: 'Town center',
    distanceKm: 2,
    category: 'Culture',
    bestTime: 'After 5:00 PM',
    summary:
      'Local Himalayan bazaar for woollens, rajma, snacks, hot momos, and cozy evening cafes.',
    tip: 'Ideal relaxed stroll on Day 8 evening after work/rest before checkout.',
  },
  {
    id: 'bageshwar-taal',
    name: 'Bageshwar Taal',
    distanceLabel: 'Check local route',
    distanceKm: 20,
    category: 'Nature',
    bestTime: 'Daytime',
    summary:
      'Planned lake/taal excursion included on your trip checklist alongside the local waterfall circuit.',
    tip: 'Double-check exact map coordinates and riding distance locally before departing.',
  },
  {
    id: 'nanak-mata',
    name: 'Nanak Mata',
    distanceLabel: 'En route to Banbasa',
    distanceKm: 280,
    category: 'Temple',
    bestTime: 'Day 1 afternoon / Day 10',
    summary:
      'Historic Gurdwara and serene Nanak Sagar lake sitting right along the Sitarganj–Khatima–Banbasa highway.',
    tip: 'Easy, rewarding break stop on Day 1 toward Vivek Hotel or Day 10 return ride.',
  },
];

export const ITINERARY_DAYS: DayPlan[] = [
  {
    day: 1,
    title: 'Noida to Banbasa — Vivek Hotel (25 Dec)',
    routeSummary: 'Gaur City 2, Noida → Hapur → Gajraula → Moradabad → Rampur → Kichha → Sitarganj → Nanak Mata → Banbasa',
    distanceKm: 306,
    duration: '6.5–7.5 hr + fog buffer',
    nightStay: 'Vivek Hotel and Aqua Swimming Pool, Chandani, Banbasa (₹650/room)',
    defaultStartTime: '06:00',
    stops: ['Noida', 'Hapur', 'Gajraula', 'Moradabad', 'Rampur', 'Kichha', 'Sitarganj', 'Nanak Mata', 'Banbasa'],
    highlights: ['Nanak Mata stop en route', 'Stay at Vivek Hotel & Aqua Swimming Pool', 'Only 12 km from Tanakpur foothills'],
    roadCondition: 'Smooth 4/6-lane expressway to Rampur; steady Terai highway to Banbasa. Watch for morning fog.',
    defaultNotes: 'First stop: Vivek Hotel and Aqua Swimming Pool, Chandani, Banbasa, Uttarakhand 262310 (room fare ₹650). Confirm bike parking.',
  },
  {
    day: 2,
    title: 'Banbasa to Brahm Kamal Lodge (26 Dec)',
    routeSummary: 'Banbasa → Tanakpur → Champawat → Lohaghat → Pithoragarh → Thal → Birthi Falls → Kalamuni Top → Munsiyari',
    distanceKm: 292,
    duration: '8.5–9.5 hr mountain ride',
    nightStay: 'Brahm Kamal Lodge, Munsyari-Madkot Rd (₹1,300/room)',
    defaultStartTime: '06:00',
    stops: ['Banbasa', 'Tanakpur', 'Champawat', 'Lohaghat', 'Pithoragarh', 'Thal', 'Birthi Falls', 'Kalamuni Top', 'Munsiyari'],
    highlights: ['Fresh Sharda climb from Tanakpur', 'Kalamuni Pass (2,740 m)', 'Check in 26 Dec – 2 Jan at Brahm Kamal Lodge'],
    roadCondition: 'Wide NH-9 mountain highway to Pithoragarh; narrower scenic road past Thal.',
    defaultNotes: 'Check in at Brahm Kamal Lodge, Munsyari-Madkot Rd, Munsyari 262554 (7 nights, ₹1,300/room). Winter fallback via Askot–Jauljibi–Madkot.',
  },
  {
    day: 3,
    title: 'Panchachuli Sunrise & Town (27 Dec)',
    routeSummary: 'Panchachuli sunrise → Nanda Devi Temple → Munsiyari market',
    distanceKm: 25,
    duration: 'Relaxed local day',
    nightStay: 'Brahm Kamal Lodge, Munsiyari (₹1,300/room)',
    defaultStartTime: '06:15',
    stops: ['Panchachuli Sunrise', 'Nanda Devi Temple', 'Munsiyari Market'],
    highlights: ['Panchachuli sunrise alpenglow', 'Nanda Devi Temple vista', 'Evening stroll in Munsiyari market'],
    roadCondition: 'Local paved village lanes around town.',
    defaultNotes: 'Keep riding light to acclimatize comfortably to 2,200 m.',
  },
  {
    day: 4,
    title: 'Khaliya Top / Zero Point Trek (28 Dec)',
    routeSummary: 'Ride to Balati Bend → ~6.5 km trek to Khaliya Top (3,500 m) & Zero Point (3,700 m) → return',
    distanceKm: 10,
    duration: '6–7 hr round-trip trek',
    nightStay: 'Brahm Kamal Lodge, Munsiyari (₹1,300/room)',
    defaultStartTime: '07:00',
    stops: ['Balati Bend', 'Khaliya Top', 'Zero Point'],
    highlights: ['Park bikes safely at Balati Bend', '360° Panchachuli & Nanda Kot views', 'Zero Point ridge (3,700 m)'],
    roadCondition: '10 km ride to Balati Bend followed by steady alpine ridge trail (winter snow possible).',
    defaultNotes: 'Carry 2L water, warm down layers, sunglasses, and gripped shoes. Descend before afternoon weather shifts.',
  },
  {
    day: 5,
    title: 'Madkot, Lilam & Glacier Side (29 Dec)',
    routeSummary: 'Brahm Kamal Lodge → Madkot village / Hot water spring → Lilam / Lilam side → Milam & Ralam glacier check',
    distanceKm: 65,
    duration: '5–6 hr valley ride',
    nightStay: 'Brahm Kamal Lodge, Munsiyari (₹1,300/room)',
    defaultStartTime: '07:30',
    stops: ['Madkot Hot Springs', 'Lilam / Lilam side', 'Milam & Ralam Glacier Route'],
    highlights: ['Natural hot water spring at Madkot', 'Gori Ganga gorge toward Lilam', 'Check Milam & Ralam winter trail status'],
    roadCondition: 'Winding valley road along Munsyari–Madkot Rd; rough stretches toward Lilam side.',
    defaultNotes: 'Milam & Ralam glacier trails are usually snowbound/closed in late Dec — check with local forest post & lodge host first.',
  },
  {
    day: 6,
    title: 'Waterfalls & Bageshwar Taal (30 Dec)',
    routeSummary: 'Talla Dummar / Dog Waterfall → Midday | Sara village waterfall → Bageshwar Taal (check route)',
    distanceKm: 60,
    duration: 'Local ride & walks',
    nightStay: 'Brahm Kamal Lodge, Munsiyari (₹1,300/room)',
    defaultStartTime: '08:00',
    stops: ['Talla Dummar / Dog Waterfall', 'Sara Village Waterfall', 'Bageshwar Taal'],
    highlights: ['Talla Dummar / Dog Waterfall', 'Midday stop at Sara village waterfall', 'Bageshwar Taal excursion check'],
    roadCondition: 'Mix of paved local roads and short dirt approaches near waterfalls.',
    defaultNotes: 'Confirm exact waterfall map pins and Bageshwar Taal access with the host at Brahm Kamal Lodge.',
  },
  {
    day: 7,
    title: 'Midday Kalamuni & Birthi Falls (31 Dec)',
    routeSummary: 'Midday | Kalamuni Temple / Betulidhar → Birthi Falls → Munsiyari',
    distanceKm: 45,
    duration: '4–5 hr scenic ride',
    nightStay: 'Brahm Kamal Lodge, Munsiyari (₹1,300/room)',
    defaultStartTime: '10:00',
    stops: ['Kalamuni Temple / Betulidhar', 'Birthi Falls'],
    highlights: ['Midday warmth at Kalamuni & Betulidhar', '126 m Birthi Falls hike', 'Easy return before dusk'],
    roadCondition: 'Thal–Munsiyari mountain road; ride midday to avoid shaded black ice.',
    defaultNotes: 'Start slightly later (midday) for best visibility and warmest asphalt around Kalamuni Pass.',
  },
  {
    day: 8,
    title: 'Rest, WFH & Market Evening (1 Jan)',
    routeSummary: 'No highway riding · Munsiyari market after 5 PM & bike check',
    distanceKm: 0,
    duration: 'Rest day',
    nightStay: 'Brahm Kamal Lodge, Munsiyari (₹1,300/room)',
    defaultStartTime: '09:30',
    stops: ['Munsiyari Market'],
    highlights: ['Last night at Brahm Kamal Lodge', 'Chain, brake & tire check before 2nd checkout', 'Evening market stroll'],
    roadCondition: 'Local town walk only; zero highway riding.',
    defaultNotes: 'Pack bags and inspect brakes, chain tension, and oil ahead of checkout on 2 Jan.',
  },
  {
    day: 9,
    title: 'Checkout & Descent to Banbasa (2 Jan)',
    routeSummary: 'Brahm Kamal Lodge checkout → Kalamuni → Birthi Falls → Thal → Pithoragarh → Lohaghat → Champawat → Tanakpur → Banbasa',
    distanceKm: 292,
    duration: '8.5–9.5 hr descent',
    nightStay: 'Vivek Hotel and Aqua Swimming Pool, Chandani, Banbasa (₹650/room)',
    defaultStartTime: '06:30',
    stops: ['Munsiyari', 'Kalamuni Top', 'Birthi Falls', 'Thal', 'Pithoragarh', 'Lohaghat', 'Champawat', 'Tanakpur', 'Banbasa'],
    highlights: ['Checkout 2 Jan morning', 'Final Birthi Falls & Kalamuni views', 'Overnight rest at Banbasa'],
    roadCondition: 'Continuous mountain descent transitioning to foothills at Tanakpur.',
    defaultNotes: 'Aim to cross Tanakpur before sunset; rest well at Vivek Hotel, Banbasa before the plains ride home.',
  },
  {
    day: 10,
    title: 'Banbasa Return Home (3 Jan)',
    routeSummary: 'Banbasa → Khatima → Nanak Mata → Sitarganj → Rudrapur → Rampur → Moradabad → Gajraula → Hapur → Gaur City 2, Noida',
    distanceKm: 306,
    duration: '6.5–7.5 hr plains ride',
    nightStay: 'Home',
    defaultStartTime: '07:00',
    stops: ['Banbasa', 'Nanak Mata', 'Sitarganj', 'Rudrapur', 'Rampur', 'Moradabad', 'Gajraula', 'Hapur', 'Noida'],
    highlights: ['Optional Nanak Mata detour', 'Fast Rudrapur–NH-9 corridor', 'Arrive home before evening fog'],
    roadCondition: 'Wide 4/6-lane plains highway; watch closely for early morning fog pockets.',
    defaultNotes: 'Check morning plains fog and finish the ride before evening.',
  },
];

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'c1', category: 'Vehicle & Docs', label: 'Original RC, driving license, PUC & valid insurance', essential: true, checked: false },
  { id: 'c2', category: 'Vehicle & Docs', label: 'Spare motorcycle key, tool roll & chain lube', essential: true, checked: false },
  { id: 'c3', category: 'Vehicle & Docs', label: 'Brake pads, engine oil, clutch cable & coolant inspected', essential: true, checked: false },
  { id: 'c4', category: 'Vehicle & Docs', label: 'Tire tread check + portable inflator & puncture kit', essential: true, checked: false },
  { id: 'c5', category: 'Mountain Driving', label: 'Offline Google Maps downloaded for Banbasa–Munsiyari–Lilam', essential: true, checked: false },
  { id: 'c6', category: 'Mountain Driving', label: 'Aux/fog lights tested for early plains winter fog', essential: true, checked: false },
  { id: 'c7', category: 'Mountain Driving', label: 'Bungee cords / waterproof saddlebags & tail bag', essential: true, checked: false },
  { id: 'c8', category: 'Mountain Driving', label: 'Cash in small denominations (ATMs sparse past Thal)', essential: true, checked: false },
  { id: 'c9', category: 'Trek Gear', label: 'Broken-in trekking shoes with deep snow/wet-rock grip', essential: true, checked: false },
  { id: 'c10', category: 'Trek Gear', label: '20L daypack + 2L reusable water bottles / hydration', essential: true, checked: false },
  { id: 'c11', category: 'Trek Gear', label: 'Pair of adjustable trekking poles for Khaliya descent', essential: false, checked: false },
  { id: 'c12', category: 'Trek Gear', label: 'UV sunglasses, SPF 50 sunscreen & lip balm', essential: true, checked: false },
  { id: 'c13', category: 'Warm Layers', label: 'Thermal inner tops & bottoms (nights dip sub-zero)', essential: true, checked: false },
  { id: 'c14', category: 'Warm Layers', label: 'Down jacket & mid-weight fleece for Kalamuni & summit', essential: true, checked: false },
  { id: 'c15', category: 'Warm Layers', label: 'Waterproof riding jacket liner & windproof gloves', essential: true, checked: false },
  { id: 'c16', category: 'Warm Layers', label: 'Woolen cap, neck buff, balaclava & extra wool socks', essential: true, checked: false },
  { id: 'c17', category: 'Essentials', label: 'Power bank (20,000mAh) + handlebar USB fast charger', essential: true, checked: false },
  { id: 'c18', category: 'Essentials', label: 'Basic first-aid kit (blister tape, ORS, paracetamol)', essential: true, checked: false },
  { id: 'c19', category: 'Essentials', label: 'Insulated flask for hot chai at Zero Point', essential: false, checked: false },
  { id: 'c20', category: 'Essentials', label: 'Headlamp or compact flashlight with spare batteries', essential: false, checked: false },
];

export const RETURN_ROUTE_SUMMARY = {
  title: 'RETURN ROUTE via BANBASA & RUDRAPUR',
  outboundKm: 598,
  drivingToMunsiyariKm: 598,
  returnKm: 598,
  localSightseeingKm: 205,
  totalRideKm: 1401,
  khaliyaTrekKm: 15,
  description:
    'The dashed terracotta return arc checks out of Brahm Kamal Lodge on 2 Jan, descends via Kalamuni, Birthi Falls, Pithoragarh, Lohaghat, and Champawat to Vivek Hotel in Banbasa (292 km), and returns home via Nanak Mata, Rudrapur, and NH-9 (306 km).',
};



export type ProductCategory = 'all' | 'paddles' | 'balls' | 'bags' | 'accessories';

export interface ProductSpecs {
  weight?: string;
  core?: string;
  surface?: string;
  playStyle?: string;
  dimensions?: string;
  certification?: string;
}

export interface ProductMetrics {
  power: number;
  control: number;
  spin: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, 'all'>;
  badge?: string;
  priceThb: number;
  shortDesc: string;
  fullDesc: string;
  image: string;
  specs: ProductSpecs;
  metrics?: ProductMetrics;
}

export interface HighlightItem {
  id: string;
  brand: string;
  title: string;
  tagline: string;
  image: string;
  filterCategory: ProductCategory;
}

export const STORE_INFO = {
  name: 'MIRACLE SPIN',
  companyName: 'Miracle Spin Co., Ltd.',
  tagline: 'PLAY PICKLEBALL. PLAY WITH MIRACLE SPIN.',
  subtitle:
    'Thailand’s #1 Pickleball Equipment Store, backed by a professional team with real-world experience in the sport.',
  locationShort: 'CU Sport Complex (Indoor Stadium 1), Pathum Wan, Bangkok',
  addressFull:
    'Indoor Stadium 1, CU Sport Complex, Chulalongkorn University, Pathum Wan, Bangkok',
  hours: '10:00 – 19:00',
  contactName: 'Singto',
  phoneDisplay: '081-620-6612',
  phoneHref: 'tel:+66816206612',
  email: 'miraclespinthailand@gmail.com',
  emailHref: 'mailto:miraclespinthailand@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61566383668844',
  instagramUrl: 'https://www.instagram.com/miraclespin_thailand',
  tiktokUrl: 'https://www.tiktok.com/@miracle.spin.thai',
  shopeeUrl: 'https://s.shopee.co.th/9f4a0FiMoN',
  mapsUrl: 'https://maps.app.goo.gl/2p5ooqVP37b6yxK4A',
};

export interface DirectionMode {
  id: 'motorcycle' | 'car' | 'bts' | 'mrt';
  title: string;
  subtitle: string;
  steps: string[];
}

export const DIRECTIONS: DirectionMode[] = [
  {
    id: 'motorcycle',
    title: 'By Motorcycle',
    subtitle: 'Park in front of the store',
    steps: [
      'Follow the Google Maps pin directly to the shop.',
      'Convenient motorcycle parking right in front of the store.',
    ],
  },
  {
    id: 'car',
    title: 'By Car',
    subtitle: '3 nearby parking options',
    steps: [
      '1. Chamchuri 9 Building (~650 m walk)',
      '2. CU Centenary Park Parking (~300 m walk)',
      '3. Samyan Market Parking (~300 m walk)',
    ],
  },
  {
    id: 'bts',
    title: 'By BTS Skytrain',
    subtitle: 'National Stadium / Siam',
    steps: [
      'National Stadium Station (1.4 km walk) or Siam Station (1.8 km walk).',
      'Take a motorcycle taxi to Indoor Stadium 1, Chulalongkorn University, or MuvMi to CU Sport Complex.',
    ],
  },
  {
    id: 'mrt',
    title: 'By MRT Subway',
    subtitle: 'Samyan Station',
    steps: [
      'Exit Samyan Station via Samyan Mitrtown (7-Eleven exit, G Floor) and walk ~950 m.',
      'Or ride MuvMi directly to CU Sport Complex.',
    ],
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'hl-selkirk-boomstik',
    brand: 'SELKIRK',
    title: 'Boomstik Red',
    tagline: 'Explosive Power. Pure Control.',
    image: '/images/paddle-selkirk-boomstik-red.jpg',
    filterCategory: 'paddles',
  },
  {
    id: 'hl-rpm-friction',
    brand: 'RPM',
    title: 'Friction Pro',
    tagline: '16mm Raw Carbon Spin.',
    image: '/images/paddle-rpm-friction-pro.jpg',
    filterCategory: 'paddles',
  },
  {
    id: 'hl-everyday-gran',
    brand: 'EVERYDAY SOCIAL',
    title: 'Gran Class PWR',
    tagline: 'Japanese Carbon Precision.',
    image: '/images/paddle-everyday-gran.jpg',
    filterCategory: 'paddles',
  },
  {
    id: 'hl-honolulu-j6cr',
    brand: 'HONOLULU',
    title: 'J6CR (M105)',
    tagline: 'With Pro Cover Included.',
    image: '/images/paddle-honolulu-j6cr.jpg',
    filterCategory: 'paddles',
  },
  {
    id: 'hl-ms-balls',
    brand: 'MIRACLE SPIN',
    title: '3-Ball Pack',
    tagline: 'Spin More. Play More.',
    image: '/images/prod-ms-balls.jpg',
    filterCategory: 'balls',
  },
];

export const CATEGORY_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Gear' },
  { id: 'paddles', label: 'Paddles' },
  { id: 'balls', label: 'Balls' },
  { id: 'bags', label: 'Bags' },
  { id: 'accessories', label: 'Accessories' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'selkirk-boomstik-red',
    name: 'Selkirk Boomstik Crimson Edition',
    brand: 'SELKIRK',
    category: 'paddles',
    badge: 'FLAGSHIP',
    priceThb: 10900,
    shortDesc: 'Signature crimson Selkirk Boomstik built for blistering drive speed and perimeter stability.',
    fullDesc:
      'Engineered for aggressive all-court strikers who demand raw speed without sacrificing kitchen-line control. Features integrated perimeter weighting modules and Selkirk’s high-spin textured face.',
    image: '/images/paddle-selkirk-boomstik-red.jpg',
    specs: {
      weight: '8.0 – 8.3 oz (227 – 235 g)',
      core: 'BoomCore + Perimeter Weights',
      surface: 'Textured Carbon Composite',
      playStyle: 'Explosive Power & Drive',
      certification: 'USA Pickleball Approved',
    },
    metrics: { power: 97, control: 88, spin: 94 },
  },
  {
    id: 'selkirk-labs-boomstik',
    name: 'Selkirk Labs Project Boomstik Elongated',
    brand: 'SELKIRK LABS',
    category: 'paddles',
    badge: 'LABS EDITION',
    priceThb: 11500,
    shortDesc: 'Elongated Selkirk Labs prototype featuring extended reach and aerodynamic weighting.',
    fullDesc:
      'Straight from Selkirk Labs R&D, the Project Boomstik Elongated extends reach for two-handed backhands and overhead put-aways while maintaining crisp feedback and massive sweet-spot stability.',
    image: '/images/paddle-selkirk-boomstik-labs.jpg',
    specs: {
      weight: '7.9 – 8.2 oz (224 – 232 g)',
      core: 'Selkirk Labs Experimental Core',
      surface: 'ProSpin+ Textured Face',
      playStyle: 'Elongated Reach & Power',
      certification: 'USA Pickleball Approved',
    },
    metrics: { power: 96, control: 89, spin: 95 },
  },
  {
    id: 'rpm-friction-pro-16',
    name: 'RPM Friction Pro 16mm V2',
    brand: 'RPM',
    category: 'paddles',
    badge: 'MAX SPIN',
    priceThb: 7900,
    shortDesc: 'Pro-signature raw carbon 16mm paddle famous for top-tier RPM surface friction.',
    fullDesc:
      'Built for heavy topspin players and precision counter-punchers. The 16mm honeycomb core softens hard volleys at the net while the high-grit raw carbon surface bites the ball on every drive and roll.',
    image: '/images/paddle-rpm-friction-pro.jpg',
    specs: {
      weight: '7.9 – 8.2 oz (224 – 232 g)',
      core: '16mm Polypropylene Honeycomb',
      surface: 'High-Grit Raw Carbon Fiber',
      playStyle: 'Maximum Spin & Control',
      certification: 'USA Pickleball Approved',
    },
    metrics: { power: 88, control: 92, spin: 99 },
  },
  {
    id: 'rpm-jade-pro',
    name: 'RPM Jade Pro Carbon',
    brand: 'RPM',
    category: 'paddles',
    badge: 'SPIN SERIES',
    priceThb: 7600,
    shortDesc: 'Sleek jade-trimmed raw carbon paddle balancing crisp hand speed with sharp topspin.',
    fullDesc:
      'Designed for fast kitchen-line hands battles and effortless third-shot drops. Combines low swing weight maneuverability with RPM’s signature high-friction carbon face.',
    image: '/images/paddle-rpm-jade.jpg',
    specs: {
      weight: '7.8 – 8.1 oz (221 – 230 g)',
      core: '16mm Polymer Honeycomb',
      surface: 'Textured Raw Carbon Fiber',
      playStyle: 'Fast Hands & Spin Control',
      certification: 'USA Pickleball Approved',
    },
    metrics: { power: 89, control: 91, spin: 97 },
  },
  {
    id: 'franklin-c45-aurelius',
    name: 'Franklin C45° Aurelius 16mm (ALW)',
    brand: 'FRANKLIN',
    category: 'paddles',
    badge: 'TOURNAMENT',
    priceThb: 7400,
    shortDesc: 'Anna Leigh Waters 16mm signature edition with double-thermoformed 45° carbon face.',
    fullDesc:
      'Co-engineered for championship play with a 45-degree diagonal carbon layup, double-thermoformed frame, and 16mm PowerFlex core for elite dwell time, pop, and UPA-A / USAPA compliance.',
    image: '/images/paddle-franklin-c45-alw.jpg',
    specs: {
      weight: '7.8 – 8.1 oz (221 – 230 g)',
      core: '16mm PowerFlex Double Thermoformed',
      surface: '45° Carbon Fiber Surface',
      playStyle: 'Tournament All-Court',
      certification: 'USA Pickleball & UPA-A Approved',
    },
    metrics: { power: 92, control: 91, spin: 94 },
  },
  {
    id: 'everyday-social-gran',
    name: 'Everyday Social Japan Gran Class PWR',
    brand: 'EVERYDAY SOCIAL',
    category: 'paddles',
    badge: 'JAPAN DESIGN',
    priceThb: 6900,
    shortDesc: 'Distinctive Japanese woven-carbon power paddle with gold detailing and crimson grip.',
    fullDesc:
      'Crafted with refined Japanese aesthetic and tournament-grade carbon fiber weave. Delivers responsive pop, PBCoR .43 approved performance, and a standout dark-emerald & gold finish.',
    image: '/images/paddle-everyday-gran.jpg',
    specs: {
      weight: '7.9 – 8.1 oz (224 – 230 g)',
      core: 'Power Polymer Honeycomb',
      surface: 'Woven Carbon Fiber',
      playStyle: 'All-Court Power & Style',
      certification: 'USA Pickleball PBCoR .43',
    },
    metrics: { power: 91, control: 89, spin: 92 },
  },
  {
    id: 'proton-series-three-coyote',
    name: 'Proton Series Three — Project Coyote',
    brand: 'PROTON',
    category: 'paddles',
    badge: 'PRO SERIES',
    priceThb: 9500,
    shortDesc: 'Topographic Project Coyote edition engineered for long-lasting surface grit and pop.',
    fullDesc:
      'Proton’s acclaimed Series Three construction built around a resilient high-energy core and durable aerospace-grade carbon face designed to hold peak spin match after match.',
    image: '/images/paddle-proton-coyote.jpg',
    specs: {
      weight: '8.0 oz (227 g)',
      core: 'Velocity Polymer Core',
      surface: 'Aerospace-Grade Carbon Fiber',
      playStyle: 'Durable Spin & Baseline Power',
      certification: 'USA Pickleball Approved',
    },
    metrics: { power: 93, control: 88, spin: 95 },
  },
  {
    id: 'bnb-loco-carbon',
    name: 'Bread & Butter Loco',
    brand: 'BREAD & BUTTER',
    category: 'paddles',
    badge: 'BEST SELLER',
    priceThb: 7200,
    shortDesc: 'Matte raw carbon face with crisp white perimeter guard and fiery crimson overgrip.',
    fullDesc:
      'Built for players who love clean feel and serious spin. The Bread & Butter Loco pairs a wide, forgiving sweet spot with snappy hand speed at the net and unmistakable style.',
    image: '/images/paddle-bnb-loco.jpg',
    specs: {
      weight: '7.9 – 8.2 oz (224 – 232 g)',
      core: '16mm Thermoformed Honeycomb',
      surface: 'Raw T700 Carbon Fiber',
      playStyle: 'All-Court Spin & Forgiveness',
      certification: 'USA Pickleball & UPA Approved',
    },
    metrics: { power: 90, control: 92, spin: 94 },
  },
  {
    id: 'honolulu-j2cr',
    name: 'Honolulu J2CR (M105)',
    brand: 'HONOLULU',
    category: 'paddles',
    badge: 'HYBRID SHAPE',
    priceThb: 6500,
    shortDesc: 'Signature cobalt-blue hybrid shape combining quick net maneuverability with deep control.',
    fullDesc:
      'Part of Honolulu Pickleball Company’s acclaimed M105 series, the J2CR features a textured blue-carbon face and hybrid profile that balances effortless resets with confident put-away pace.',
    image: '/images/paddle-honolulu-j2cr.jpg',
    specs: {
      weight: '7.9 – 8.2 oz (224 – 232 g)',
      core: '16mm Polypropylene Honeycomb',
      surface: 'Textured Blue Carbon Composite',
      playStyle: 'Hybrid Control & Quick Hands',
    },
    metrics: { power: 88, control: 94, spin: 93 },
  },
  {
    id: 'honolulu-j6cr',
    name: 'Honolulu J6CR (M105) + Pro Cover',
    brand: 'HONOLULU',
    category: 'paddles',
    badge: 'COVER INCLUDED',
    priceThb: 6900,
    shortDesc: 'Elongated 16mm UPA-certified J6CR bundled with its matching honeycomb zip cover.',
    fullDesc:
      'Engineered in California for extended reach and baseline leverage. The 16mm M105 J6CR comes complete with a protective black honeycomb zip sleeve for tournament travel.',
    image: '/images/paddle-honolulu-j6cr.jpg',
    specs: {
      weight: '7.8 – 8.2 oz (221 – 232 g)',
      core: '16mm Honeycomb Core',
      surface: 'Textured Carbon Face + Zip Cover',
      playStyle: 'Elongated All-Court & Reach',
      certification: 'UPA Pro Certified',
    },
    metrics: { power: 91, control: 91, spin: 94 },
  },
  {
    id: 'miracle-spin-3ball',
    name: 'Miracle Spin Pickleball 3-Ball Pack',
    brand: 'MIRACLE SPIN',
    category: 'balls',
    badge: 'INDOOR & OUTDOOR',
    priceThb: 390,
    shortDesc: 'High-visibility neon yellow 3-ball pack engineered for crisp airflow, accurate spin, and lasting bounce.',
    fullDesc:
      'Miracle Spin’s signature 3-ball value pack built for both indoor and outdoor courts. Precision-drilled airflow holes reduce wind drag while delivering consistent spin response, high durability, and bright visibility in every match.',
    image: '/images/prod-ms-balls.jpg',
    specs: {
      weight: '26 g (Tournament Weight)',
      dimensions: '74 mm Diameter • 3-Ball Retail Pack',
      playStyle: 'Indoor & Outdoor All-Level Play',
    },
  },
  {
    id: 'franklin-x40-balls',
    name: 'Franklin X-40 Outdoor Balls (Pack)',
    brand: 'FRANKLIN',
    category: 'balls',
    badge: 'USAPA OFFICIAL',
    priceThb: 590,
    shortDesc: 'Precision-drilled 40-hole rotomolded outdoor balls trusted by pro tournaments worldwide.',
    fullDesc:
      'The gold standard for outdoor pickleball play. Single-piece rotomolded construction resists cracking while 40 machine-drilled holes ensure balanced aerodynamics and consistent bounce in all conditions.',
    image: '/images/prod-balls.jpg',
    specs: {
      weight: '26 g (Official Weight)',
      dimensions: '74 mm Diameter / 40 Holes',
      playStyle: 'Outdoor Tournament Standard',
      certification: 'USA Pickleball Approved',
    },
  },
  {
    id: 'everyday-social-tour-bag',
    name: 'Everyday Social Japan Pro Tour Bag',
    brand: 'EVERYDAY SOCIAL',
    category: 'bags',
    badge: 'JAPAN DESIGN',
    priceThb: 2890,
    shortDesc: 'Signature light-gray & emerald green Japanese tour bag with geometric mesh ventilation and multi-paddle storage.',
    fullDesc:
      'Refined Everyday Social Japan court bag designed for serious pickleball players. Features spacious insulated paddle compartments, breathable geometric side mesh, ergonomic carry straps, and quick-access exterior pockets.',
    image: '/images/bag-everyday-social.jpg',
    specs: {
      dimensions: '52 × 32 × 22 cm (Tour Capacity)',
      surface: 'Structured Matte Synthetic & Breathable Mesh',
      playStyle: 'Multi-Paddle & Court Gear Storage',
    },
  },
  {
    id: 'miracle-spin-edge-guard',
    name: 'Miracle Spin Edge Guard Tape',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: 'TRANSPARENT / MATTE',
    priceThb: 190,
    shortDesc: 'Protective pickleball paddle edge guard tape available in Transparent (Gloss) and Matte finishes.',
    fullDesc:
      'Shield your paddle perimeter from court scrapes, dink-line dives, and bag wear without altering paddle balance. Choose between crystal-clear Transparent or sleek Matte finishes for a clean, factory-fit look.',
    image: '/images/prod-edge-guard.jpg',
    specs: {
      surface: 'Transparent (Clear) / Matte Finish',
      playStyle: 'Universal Paddle Perimeter Protection',
    },
  },
  {
    id: 'miracle-spin-care-bundle',
    name: 'Miracle Spin Cleaner, Weight Tape & Deluxe Pro Grip',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: 'PRO CARE LINE',
    priceThb: 590,
    shortDesc: 'Complete on-court lineup: Paddle Cleaner spray, Lead-Free Weight Tape (1g/in), Deluxe Pro Grip (3 PK) & Wristband.',
    fullDesc:
      'Everything needed to customize and maintain your paddle at peak performance: Miracle Spin Pickleball Paddle Cleaner spray to restore raw carbon grit, Lead-Free self-stick Weight Tape (1g per inch) to dial in swing weight, Comfort Tour Deluxe Pro Grip (3-Pack), and sweat-absorbing Miracle Spin Wristband.',
    image: '/images/prod-ms-care-bundle.jpg',
    specs: {
      weight: 'Lead-Free Weight Tape (1g / inch)',
      surface: 'Paddle Cleaner Spray + Comfort Tour Overgrip (3 PK)',
      playStyle: 'Grip Comfort, Weight Tuning & Carbon Care',
    },
  },
];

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

export interface ProductSwatch {
  label: string;
  color: string;
  secondaryColor?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, 'all'>;
  badge?: string;
  badges?: string[];
  priceThb: number;
  originalPriceThb?: number;
  shortDesc: string;
  fullDesc: string;
  image: string;
  specs: ProductSpecs;
  metrics?: ProductMetrics;
  swatches?: ProductSwatch[];
  shopeeUrl?: string;
}

export interface ActivityItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  overlayCaption: string;
  image: string;
  thumb: string;
  ctaLabel: string;
  href: string;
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
  shopeeUrl: 'https://shopee.co.th/miraclespinthailand#product_list',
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

// Official Miracle Spin Branded Line (from Shopee: miraclespinthailand)
export const MIRACLE_SPIN_PRODUCTS: Product[] = [
  {
    id: 'ms-paddle-cover',
    name: 'Miracle Spin Pickleball Cover',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 5.0',
    badges: ['BEST SELLER'],
    priceThb: 300,
    shortDesc:
      'Protective matte-black neoprene pickleball paddle cover featuring the signature white Miracle Spin emblem.',
    fullDesc:
      'Keep your pickleball paddle face shielded from scratches, dust, and bag scuffs. Soft padded black neoprene zip sleeve fits standard and elongated paddles cleanly.',
    image: '/images/ms-paddle-cover.jpg',
    specs: {
      surface: 'Padded Neoprene with Zip Closure',
      playStyle: 'Universal Standard & Elongated Paddle Fit',
    },
    swatches: [
      { label: 'Matte Black / White Logo', color: '#0A0A0A', secondaryColor: '#FFFFFF' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-edge-guard',
    name: 'Miracle Spin Edge Guard Tape (Transparent / Matte)',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 4.9',
    badges: ['NEW'],
    priceThb: 95,
    shortDesc:
      'Protective pickleball paddle edge guard tape available in Transparent (Clear) and Matte finishes.',
    fullDesc:
      'Shield your paddle perimeter from court scrapes, dink-line dives, and bag wear without altering paddle balance. Available in crystal-clear Transparent or clean Matte finish for an invisible, factory-fit look.',
    image: '/images/prod-edge-guard.jpg',
    specs: {
      surface: 'Transparent (Gloss) / Matte Finish',
      playStyle: 'Universal Paddle Perimeter Protection',
    },
    swatches: [
      { label: 'Transparent (Clear)', color: '#F4F4F5', secondaryColor: '#C8191E' },
      { label: 'Matte Finish', color: '#E4E4E7', secondaryColor: '#09090B' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-3ball-pack',
    name: 'Miracle Spin Pickleball 3-Ball Pack',
    brand: 'MIRACLE SPIN',
    category: 'balls',
    badge: 'BEST SELLER',
    badges: ['BEST SELLER'],
    priceThb: 390,
    shortDesc:
      'High-visibility neon yellow 3-ball pack engineered for crisp airflow, accurate spin, and lasting bounce.',
    fullDesc:
      'Miracle Spin’s signature 3-ball value pack built for both indoor and outdoor courts. Precision-drilled airflow holes reduce wind drag while delivering consistent spin response, high durability, and bright visibility in every match.',
    image: '/images/prod-ms-balls.jpg',
    specs: {
      weight: '26 g (Official Weight)',
      dimensions: '74 mm Diameter • 3-Ball Box',
      playStyle: 'Indoor & Outdoor All-Level Play',
    },
    swatches: [
      { label: 'Neon Yellow (3-Ball)', color: '#E2F516' },
      { label: 'Red Box Pack', color: '#C8191E', secondaryColor: '#FFFFFF' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-paddle-cleaner',
    name: 'Miracle Spin Pickleball Paddle Cleaner',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: 'PRO CARE',
    badges: ['NEW'],
    priceThb: 290,
    shortDesc:
      'Specialized paddle face cleaner spray engineered to lift ball dust and restore raw carbon spin grit.',
    fullDesc:
      'Formulated specifically for raw T700 carbon fiber and composite pickleball paddles. Gently removes court dust, plastic ball residue, and oil without harming surface texture—keeping your spin crisp match after match.',
    image: '/images/ms-paddle-cleaner.jpg',
    specs: {
      surface: 'Safe for Raw Carbon & Composite Faces',
      playStyle: 'Surface Grit Restoration & Care',
    },
    swatches: [{ label: 'Stealth Black Bottle', color: '#0A0A0A', secondaryColor: '#FFFFFF' }],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-weight-tape',
    name: 'Miracle Spin Lead-Free Weight Tape',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '1G / INCH',
    badges: ['LEAD FREE'],
    priceThb: 250,
    shortDesc:
      'Self-stick lead-free tungsten/weighted tuning strips (1g per inch) to customize paddle power and stability.',
    fullDesc:
      'Fine-tune your paddle’s swing weight, balance point, and sweet-spot stability safely. Lead-free adhesive strips cut easily to your desired gram weight (1g per inch) and stick cleanly along the throat or perimeter.',
    image: '/images/ms-weight-tape.jpg',
    specs: {
      weight: '1g per Inch (Cut to Desired Weight)',
      surface: 'Lead-Free Self-Stick Adhesive Strip',
      playStyle: 'Power, Stability & Sweet-Spot Tuning',
    },
    swatches: [
      { label: 'Lead-Free Strip', color: '#18181B', secondaryColor: '#C8191E' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-deluxe-grip',
    name: 'Miracle Spin × Deluxe Pro Grip (3-Pack)',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '3-PACK',
    badges: ['BEST SELLER'],
    priceThb: 290,
    shortDesc:
      'Comfort tour overgrips (3 PK) delivering superior tacky feel, sweat absorption, and slip-free control.',
    fullDesc:
      'Co-developed for humid court conditions in Thailand. Miracle Spin × Deluxe Pro Grip delivers plush cushioning, durable tackiness, and moisture control so your paddle stays locked in your hand through three-set matches.',
    image: '/images/ms-deluxe-grip.jpg',
    specs: {
      dimensions: '3-Pack Comfort Tour Overgrip',
      surface: 'Soft Tacky Sweat-Wicking PU',
      playStyle: 'All-Weather Grip Comfort & Control',
    },
    swatches: [
      { label: 'Stealth Black', color: '#0A0A0A' },
      { label: 'Pure White', color: '#F8FAFC' },
      { label: 'Crimson Red', color: '#C8191E' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-wristband',
    name: 'Miracle Spin Pro Sweat Wristband',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: 'ESSENTIAL',
    badges: ['COURT GEAR'],
    priceThb: 150,
    shortDesc:
      'Thick absorbent cotton-blend terry wristband embroidered with the signature Miracle Spin logo.',
    fullDesc:
      'Keep sweat off your grip during hot indoor and outdoor Bangkok sessions. Soft, breathable stretch terry construction with crisp white embroidered Miracle Spin branding.',
    image: '/images/ms-wristband.jpg',
    specs: {
      surface: 'Soft Absorbent Terry Cotton Blend',
      playStyle: 'Sweat Control & Wrist Comfort',
    },
    swatches: [
      { label: 'Jet Black', color: '#0A0A0A', secondaryColor: '#FFFFFF' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-care-bundle',
    name: 'Miracle Spin Pro Care & Tuning Complete Set',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: 'SAVE 10%',
    badges: ['10% OFF', 'BUNDLE'],
    priceThb: 890,
    originalPriceThb: 980,
    shortDesc:
      'Complete 4-piece Miracle Spin kit: Paddle Cleaner, Lead-Free Weight Tape, Deluxe Pro Grip (3 PK) & Wristband.',
    fullDesc:
      'Save on the complete Miracle Spin maintenance and tuning bundle. Includes Paddle Cleaner spray, Lead-Free Weight Tape (1g/in), Deluxe Pro Grip 3-Pack, and Miracle Spin Sweat Wristband.',
    image: '/images/prod-ms-care-bundle.jpg',
    specs: {
      weight: '4-Piece Pro Court Bundle',
      surface: 'Cleaner + Weight Tape + 3-PK Grip + Wristband',
      playStyle: 'Full Paddle Maintenance & Tuning',
    },
    swatches: [
      { label: 'Complete 4-Piece Kit', color: '#0A0A0A', secondaryColor: '#C8191E' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'ms-tour-backpack',
    name: 'Miracle Spin Pro Tour Pickleball Bag',
    brand: 'MIRACLE SPIN',
    category: 'bags',
    badge: 'PRO STORAGE',
    badges: ['PRO GEAR'],
    priceThb: 2490,
    shortDesc:
      'Thermal-insulated paddle sleeve with ventilated shoe compartment and court fence hook.',
    fullDesc:
      'Built for daily court sessions and weekend tournaments. Holds 3–4 paddles in a climate-shielded sleeve alongside dedicated ventilated footwear storage, ball pockets, and water bottle holders.',
    image: '/images/prod-bag.jpg',
    specs: {
      dimensions: '52 × 32 × 22 cm (35L Capacity)',
      surface: 'Water-Resistant Ballistic Nylon',
      playStyle: 'Thermal Paddle Sleeve + Shoe Pocket',
    },
    swatches: [
      { label: 'Carbon / Crimson', color: '#111113', secondaryColor: '#C8191E' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
];

// Curated Pro Paddles & Bags available in Miracle Spin Thailand's Shopee & CU Sport Complex Store
export const STORE_PADDLES: Product[] = [
  {
    id: 'selkirk-boomstik-red',
    name: 'Selkirk Boomstik Crimson Edition',
    brand: 'SELKIRK',
    category: 'paddles',
    badge: 'FLAGSHIP',
    badges: ['FLAGSHIP'],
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
    swatches: [
      { label: 'Crimson Red', color: '#C8191E' },
      { label: 'Labs Teal', color: '#2DD4BF', secondaryColor: '#A3E635' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'rpm-friction-pro-16',
    name: 'RPM Friction Pro 16mm V2',
    brand: 'RPM',
    category: 'paddles',
    badge: 'MAX SPIN',
    badges: ['MAX SPIN'],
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
    swatches: [
      { label: 'Neon Prism', color: '#18181B', secondaryColor: '#EC4899' },
      { label: 'Jade Edition', color: '#18181B', secondaryColor: '#10B981' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'franklin-c45-aurelius',
    name: 'Franklin C45° Aurelius 16mm (ALW)',
    brand: 'FRANKLIN',
    category: 'paddles',
    badge: 'TOURNAMENT',
    badges: ['PRO CERTIFIED'],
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
    swatches: [
      { label: 'Black / White Gold', color: '#09090B', secondaryColor: '#F5F5F5' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'everyday-social-gran',
    name: 'Everyday Social Japan Gran Class PWR',
    brand: 'EVERYDAY SOCIAL',
    category: 'paddles',
    badge: 'JAPAN DESIGN',
    badges: ['JAPAN DESIGN'],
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
    swatches: [
      { label: 'Forest / Gold', color: '#14332B', secondaryColor: '#C59B6D' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'honolulu-j6cr',
    name: 'Honolulu J6CR (M105) + Pro Cover',
    brand: 'HONOLULU',
    category: 'paddles',
    badge: 'COVER INCLUDED',
    badges: ['COVER INCLUDED'],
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
    swatches: [
      { label: 'Cobalt Blue', color: '#0284C7', secondaryColor: '#0F172A' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'bnb-loco-carbon',
    name: 'Bread & Butter Loco',
    brand: 'BREAD & BUTTER',
    category: 'paddles',
    badge: 'BEST SELLER',
    badges: ['BEST SELLER'],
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
    swatches: [
      { label: 'Black / Crimson Grip', color: '#18181B', secondaryColor: '#DC2626' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'proton-series-three-coyote',
    name: 'Proton Series Three — Project Coyote',
    brand: 'PROTON',
    category: 'paddles',
    badge: 'PRO SERIES',
    badges: ['PRO SERIES'],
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
    swatches: [
      { label: 'Coyote Orange', color: '#EA580C', secondaryColor: '#27272A' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'rpm-jade-pro',
    name: 'RPM Jade Pro Carbon',
    brand: 'RPM',
    category: 'paddles',
    badge: 'SPIN SERIES',
    badges: ['SPIN SERIES'],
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
    swatches: [
      { label: 'Jade / Black', color: '#10B981', secondaryColor: '#09090B' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'selkirk-labs-boomstik',
    name: 'Selkirk Labs Project Boomstik Elongated',
    brand: 'SELKIRK LABS',
    category: 'paddles',
    badge: 'LABS EDITION',
    badges: ['LABS'],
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
    swatches: [
      { label: 'Mint Gradient', color: '#2DD4BF', secondaryColor: '#F8FAFC' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'honolulu-j2cr',
    name: 'Honolulu J2CR (M105)',
    brand: 'HONOLULU',
    category: 'paddles',
    badge: 'HYBRID SHAPE',
    badges: ['HYBRID'],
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
    swatches: [
      { label: 'Ocean Blue', color: '#0EA5E9', secondaryColor: '#1E3A8A' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
  {
    id: 'everyday-social-tour-bag',
    name: 'Everyday Social Japan Pro Tour Bag',
    brand: 'EVERYDAY SOCIAL',
    category: 'bags',
    badge: 'JAPAN DESIGN',
    badges: ['JAPAN DESIGN'],
    priceThb: 2890,
    shortDesc:
      'Signature light-gray & emerald green Japanese tour bag with geometric mesh ventilation and multi-paddle storage.',
    fullDesc:
      'Refined Everyday Social Japan court bag designed for serious pickleball players. Features spacious insulated paddle compartments, breathable geometric side mesh, ergonomic carry straps, and quick-access exterior pockets.',
    image: '/images/bag-everyday-social.jpg',
    specs: {
      dimensions: '52 × 32 × 22 cm (Tour Capacity)',
      surface: 'Structured Matte Synthetic & Breathable Mesh',
      playStyle: 'Multi-Paddle & Court Gear Storage',
    },
    swatches: [
      { label: 'Stone / Emerald', color: '#D4D4D8', secondaryColor: '#15803D' },
    ],
    shopeeUrl: STORE_INFO.shopeeUrl,
  },
];

export const PRODUCTS: Product[] = [...MIRACLE_SPIN_PRODUCTS, ...STORE_PADDLES];

// Miracle Spin Thailand Community & Events (Facebook Official Page Activities)
export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-demo-days',
    tag: 'DEMO DAY',
    title: 'Pro Paddle Demo Days',
    subtitle: 'Try flagship paddles on court before choosing your setup',
    overlayCaption: 'TEST BEFORE YOU PLAY',
    image: '/images/hero-paddle.jpg',
    thumb: '/images/paddle-selkirk-boomstik-red.jpg',
    ctaLabel: 'See Demo Schedule',
    href: STORE_INFO.facebookUrl,
  },
  {
    id: 'act-open-play',
    tag: 'OPEN PLAY',
    title: 'Bangkok Community Open Play',
    subtitle: 'Weekly social & competitive games for all skill levels',
    overlayCaption: 'WEEKLY COURT SESSIONS',
    image: '/images/about-court.jpg',
    thumb: '/images/prod-ms-balls.jpg',
    ctaLabel: 'Join on Facebook',
    href: STORE_INFO.facebookUrl,
  },
  {
    id: 'act-flagship-fitting',
    tag: 'FLAGSHIP STORE',
    title: 'Custom Fitting at CU Sport',
    subtitle: 'Weight tape tuning, Deluxe Pro Grip wrap & pro advice',
    overlayCaption: 'MIRACLE SPIN BANGKOK',
    image: '/images/storefront-hq.jpg',
    thumb: '/images/ms-weight-tape.jpg',
    ctaLabel: 'Visit Our Store',
    href: STORE_INFO.mapsUrl,
  },
  {
    id: 'act-spin-clinic',
    tag: 'WORKSHOP',
    title: 'Spin & Kitchen Control Clinic',
    subtitle: 'Learn topspin drives, third-shot drops & net resets',
    overlayCaption: 'LEVEL UP YOUR SPIN',
    image: '/images/spotlight-tech.jpg',
    thumb: '/images/paddle-rpm-friction-pro.jpg',
    ctaLabel: 'Follow Clinics',
    href: STORE_INFO.facebookUrl,
  },
  {
    id: 'act-tournament-booth',
    tag: 'TOURNAMENT',
    title: 'Tournament Pop-Up Booth',
    subtitle: 'On-site paddle care, edge guards & exclusive drops',
    overlayCaption: 'OFFICIAL GEAR BOOTH',
    image: '/images/prod-ms-care-bundle.jpg',
    thumb: '/images/prod-edge-guard.jpg',
    ctaLabel: 'Shop Official Line',
    href: STORE_INFO.shopeeUrl,
  },
];

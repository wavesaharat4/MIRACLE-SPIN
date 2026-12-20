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
  locationShort: 'Soi Chula 9 • CU Sport Complex (Indoor Stadium 1), Pathum Wan, Bangkok',
  addressFull:
    'Soi Chula 9, Indoor Stadium 1, CU Sport Complex, Chulalongkorn University, Pathum Wan, Bangkok 10330',
  hours: '10:00 – 19:00',
  contactName: 'Singto',
  storePhoneDisplay: '081-424-2854',
  storePhoneHref: 'tel:+66814242854',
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

// Official Miracle Spin Branded Products (verified from Shopee: shopee.co.th/miraclespinthailand)
export const MIRACLE_SPIN_PRODUCTS: Product[] = [
  {
    id: 'ms-edge-guard',
    name: 'Miracle Spin Edge Guard Tape (Transparent / Matte)',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 4.9',
    badges: ['★ 4.9', 'BEST SELLER'],
    priceThb: 95,
    shortDesc:
      'Protective pickleball paddle edge guard tape available in Transparent (Clear) and Colored/Matte finishes.',
    fullDesc:
      'Shield your paddle perimeter from court scrapes, dink-line dives, and bag wear without altering paddle balance. Available in crystal-clear Transparent and Matte/Colored finishes on Miracle Spin’s official Shopee store.',
    image: '/images/prod-edge-guard.jpg',
    specs: {
      surface: 'Transparent (Clear) / Matte & Colored',
      playStyle: 'Universal Paddle Perimeter Protection',
    },
    swatches: [
      { label: 'Transparent (Clear)', color: '#F4F4F5', secondaryColor: '#C8191E' },
      { label: 'Matte / Colored', color: '#18181B', secondaryColor: '#E4E4E7' },
    ],
    shopeeUrl:
      'https://shopee.co.th/Miracle-Spin-Edge-Guard-Tape-(%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B9%83%E0%B8%AA-%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B8%AA%E0%B8%B5)-i.1171322810.53018949585',
  },
  {
    id: 'ms-grip-soft',
    name: 'Miracle Spin Grip Soft (Pickleball, Tennis, Badminton)',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 5.0',
    badges: ['★ 5.0'],
    priceThb: 150,
    shortDesc:
      'Ultra-soft, sweat-absorbing overgrip engineered for pickleball, tennis, and badminton handles.',
    fullDesc:
      'Miracle Spin Grip Soft offers cushioned tackiness and dependable moisture control for long rallies in humid Thai court conditions. Rated 5.0★ on Miracle Spin’s official Shopee store.',
    image: '/images/ms-grip-soft.webp',
    specs: {
      surface: 'Soft Cushioned Sweat-Absorbing PU',
      playStyle: 'Pickleball • Tennis • Badminton',
    },
    swatches: [
      { label: 'Classic Black', color: '#0A0A0A' },
      { label: 'Clean White', color: '#F8FAFC' },
      { label: 'Crimson Red', color: '#C8191E' },
    ],
    shopeeUrl:
      'https://shopee.co.th/MIRACLE-SPIN-GRIP-SOFT-(Pickleball-Tennis-Badminton)-i.1171322810.27273180892',
  },
  {
    id: 'ms-paddle-cover',
    name: 'Miracle Spin Pickleball Cover',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 5.0',
    badges: ['★ 5.0', 'BEST SELLER'],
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
    shopeeUrl:
      'https://shopee.co.th/Miracle-Spin-Pickleball-Cover-i.1171322810.52572458478',
  },
  {
    id: 'ms-cleaning-equipment',
    name: 'Miracle Spin Pickleball Paddle Cleaning Equipment',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 4.9',
    badges: ['★ 4.9', 'PRO CARE'],
    priceThb: 380,
    shortDesc:
      'Official Miracle Spin paddle cleaning spray & care equipment to lift ball dust and restore carbon grit.',
    fullDesc:
      'Formulated for raw carbon fiber and composite pickleball paddles. Removes plastic ball residue and court dust without damaging surface texture so your spin stays sharp every match.',
    image: '/images/ms-cleaning-kit.webp',
    specs: {
      surface: 'Safe for Raw Carbon & Composite Faces',
      playStyle: 'Surface Grit Restoration & Care',
    },
    swatches: [{ label: 'Complete Cleaner Set', color: '#0A0A0A', secondaryColor: '#FFFFFF' }],
    shopeeUrl:
      'https://shopee.co.th/Miracle-Spin-Pickleball-Paddle-Cleaning-Equipment-i.1171322810.44571624726',
  },
  {
    id: 'ms-pro-grip',
    name: 'Miracle Spin Pro Grip',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 5.0',
    badges: ['★ 5.0', 'PRO GRIP'],
    priceThb: 450,
    shortDesc:
      'Tour-grade Miracle Spin Pro Grip built for maximum tackiness, vibration damping, and tournament control.',
    fullDesc:
      'Miracle Spin’s flagship tour overgrip pack designed for competitive players who demand slip-free hold, consistent bevel feel, and superior durability.',
    image: '/images/ms-pro-grip-shopee.webp',
    specs: {
      surface: 'High-Tack Pro Tour Overgrip',
      playStyle: 'Tournament Grip Comfort & Control',
    },
    swatches: [
      { label: 'Stealth Black', color: '#0A0A0A', secondaryColor: '#C8191E' },
    ],
    shopeeUrl:
      'https://shopee.co.th/Miracle-Spin-Pro-Grip-i.1171322810.53219380305',
  },
  {
    id: 'ms-weight-tape',
    name: 'Miracle Weight Tape (Steel Weight Tape)',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 4.7',
    badges: ['★ 4.7', 'TUNING'],
    priceThb: 500,
    shortDesc:
      'Precision steel weight strips to customize paddle swing weight, power, and off-center stability.',
    fullDesc:
      'Add targeted mass to the throat or perimeter of your paddle to expand the sweet spot, increase drive plow-through, and stabilize heavy blocks at the kitchen line.',
    image: '/images/ms-weight-tape-shopee.webp',
    specs: {
      surface: 'Self-Stick Steel Weight Tape',
      playStyle: 'Power, Stability & Sweet-Spot Tuning',
    },
    swatches: [
      { label: 'Steel Weight Strip', color: '#27272A', secondaryColor: '#C8191E' },
    ],
    shopeeUrl:
      'https://shopee.co.th/Miracle-Weight-Tape-%E0%B9%80%E0%B8%AB%E0%B8%A5%E0%B9%87%E0%B8%81%E0%B8%96%E0%B9%88%E0%B8%A7%E0%B8%87%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%AB%E0%B8%99%E0%B8%B1%E0%B8%81-i.1171322810.50409909637',
  },
  {
    id: 'ms-tungsten-tape',
    name: 'Miracle Tungsten Tape (Lead-Free • 1g / Inch)',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 5.0',
    badges: ['★ 5.0', 'LEAD FREE'],
    priceThb: 595,
    shortDesc:
      'Safe lead-free tungsten weighting tape (1g per inch) — cut to desired weight for exact paddle balance.',
    fullDesc:
      'Non-toxic, lead-free tungsten tape calibrated at 1 gram per inch. Flexible enough to contour smoothly around any paddle edge guard for pro-level customization.',
    image: '/images/ms-tungsten-tape.webp',
    specs: {
      weight: '1g per Inch (Lead-Free Tungsten)',
      surface: 'Flexible Self-Stick Tungsten Strip',
      playStyle: 'Safe Pro Paddle Balance Tuning',
    },
    swatches: [
      { label: 'Lead-Free Tungsten', color: '#18181B', secondaryColor: '#DC2626' },
    ],
    shopeeUrl:
      'https://shopee.co.th/Miracle-Tungsten-Tape-(%E0%B8%A1%E0%B8%B2%E0%B8%95%E0%B8%A3%E0%B8%90%E0%B8%B2%E0%B8%99-%E0%B8%9B%E0%B8%A5%E0%B8%AD%E0%B8%94%E0%B8%A0%E0%B8%B1%E0%B8%A2-1%E0%B8%81%E0%B8%A3%E0%B8%B1%E0%B8%A1-1%E0%B8%99%E0%B8%B4%E0%B9%89%E0%B8%A7)-i.1171322810.54556160602',
  },
  {
    id: 'ms-ball-collector',
    name: 'Miracle Spin Ball Collector Tube',
    brand: 'MIRACLE SPIN',
    category: 'accessories',
    badge: '★ 4.9',
    badges: ['★ 4.9', 'TRAINING'],
    priceThb: 1500,
    shortDesc:
      'Lightweight court ball collector tube for fast, effortless pickleball pickup during drills and coaching.',
    fullDesc:
      'Save your back during solo drilling and group coaching sessions. Quickly scoops up pickleballs straight off the court with an easy-release strap and durable tube construction.',
    image: '/images/ms-ball-collector.webp',
    specs: {
      playStyle: 'Drilling, Coaching & Court Ball Pickup',
      surface: 'Lightweight Durable Polycarbonate Tube',
    },
    swatches: [
      { label: 'Miracle Spin Edition', color: '#0A0A0A', secondaryColor: '#C8191E' },
    ],
    shopeeUrl:
      'https://shopee.co.th/Miracle-Spin-Ball-Collector-Tube-i.1171322810.49771842397',
  },
  {
    id: 'ms-3ball-pack',
    name: 'Miracle Spin Pickleball Outdoor Balls (X40 Hole • 3-Ball)',
    brand: 'MIRACLE SPIN',
    category: 'balls',
    badge: 'X40 HOLE',
    badges: ['X40 HOLE'],
    priceThb: 390,
    shortDesc:
      'High-visibility neon yellow X40-hole outdoor pickleball 3-ball pack for crisp airflow and accurate spin.',
    fullDesc:
      'Miracle Spin’s signature 3-ball pack featuring 40 precision-drilled holes for stable outdoor flight, durable bounce, and high visibility on every court.',
    image: '/images/prod-ms-balls.jpg',
    specs: {
      weight: '26 g (Official Weight)',
      dimensions: '74 mm Diameter • 40 Holes • 3-Ball Box',
      playStyle: 'Indoor & Outdoor All-Level Play',
    },
    swatches: [
      { label: 'Neon Yellow (3-Ball)', color: '#E2F516' },
    ],
    shopeeUrl: 'https://s.shopee.co.th/4qGYvsOjZ8',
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

// Real Miracle Spin Thailand Community Events & Campaigns (from Official Facebook Page)
export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-christmas-sale',
    tag: 'DEC 2026 • PROMO',
    title: 'Miracle Spin Christmas Sale',
    subtitle: 'Holiday & New Year deals on Pickleball Best Sellers',
    overlayCaption: 'HOLIDAY BEST SELLERS',
    image: '/images/act-christmas-sale.jpg',
    thumb: '/images/paddle-selkirk-boomstik-red.jpg',
    ctaLabel: 'See Promo on Facebook',
    href: STORE_INFO.facebookUrl,
  },
  {
    id: 'act-spin-friday-night',
    tag: 'NOV 20 • SPiN CLUB',
    title: 'Friday Night = Pickleball Night!',
    subtitle: 'DUPR 3.0+ Open Play with Saifa, Nena, Singto & Bow Paranya',
    overlayCaption: 'SPiN OPEN PLAY SPECIAL',
    image: '/images/act-friday-openplay.jpg',
    thumb: '/images/prod-ms-balls.jpg',
    ctaLabel: 'View Event on Facebook',
    href: STORE_INFO.facebookUrl,
  },
  {
    id: 'act-pop-court-demo',
    tag: 'NOV 15 • POP COURT',
    title: 'Big Demo Day × POP COURT',
    subtitle: 'Miracle Spin × Pop Court Open Play, Paddle Demos & Giveaways',
    overlayCaption: 'MIRACLESPIN × POP COURT',
    image: '/images/act-pop-demo.jpg',
    thumb: '/images/paddle-rpm-friction-pro.jpg',
    ctaLabel: 'Follow Next Demo Day',
    href: STORE_INFO.facebookUrl,
  },
  {
    id: 'act-neway-moonstone',
    tag: 'NOV 14 • 2 TOURNAMENTS',
    title: 'NEWAY & MOONSTONE Booth',
    subtitle: 'Dual Tournament Demo Booths, Special Promos & New Arrivals',
    overlayCaption: 'TOURNAMENT DEMO BOOTH',
    image: '/images/act-tournament-booth.jpg',
    thumb: '/images/ms-paddle-cover.jpg',
    ctaLabel: 'Explore Tournament Gear',
    href: STORE_INFO.shopeeUrl,
  },
  {
    id: 'act-madame-valley',
    tag: 'NOV 25 • COMMUNITY',
    title: 'MADAME Valley Grand Opening',
    subtitle: 'Celebrating with badminton star May Ratchanok Intanon',
    overlayCaption: 'COMMUNITY FEATURE',
    image: '/images/act-madame-valley.jpg',
    thumb: '/images/ms-tungsten-tape.webp',
    ctaLabel: 'Read on Facebook',
    href: STORE_INFO.facebookUrl,
  },
  {
    id: 'act-1st-newway',
    tag: 'OCT 19 • TOURNAMENT',
    title: '1st Newway Pickleball Tournament',
    subtitle: 'Beginner-friendly NR (Novice) division & community activities',
    overlayCaption: '1ST NEWWAY TOURNAMENT',
    image: '/images/act-newway-tournament.jpg',
    thumb: '/images/prod-edge-guard.jpg',
    ctaLabel: 'See More Events',
    href: STORE_INFO.facebookUrl,
  },
];

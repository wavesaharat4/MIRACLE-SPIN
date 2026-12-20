import type { Metadata } from 'next';
import { Chakra_Petch, Inter } from 'next/font/google';
import { PRODUCTS, STORE_INFO } from '@/data/store';
import './globals.css';

const chakraPetch = Chakra_Petch({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-chakra',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://miracle-spin.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Miracle Spin Thailand | Thailand’s #1 Pickleball Equipment Store',
    template: '%s | Miracle Spin Thailand',
  },
  description:
    'Thailand’s #1 Pickleball Equipment Store, backed by a professional team with real-world experience in the sport. Authentic pro paddles, balls, bags & accessories at CU Sport Complex, Bangkok.',
  keywords: [
    'Miracle Spin',
    'Miracle Spin Thailand',
    'Pickleball Thailand',
    'Pickleball Bangkok',
    'Pickleball Equipment Store',
    'Pickleball Paddles Bangkok',
    'Selkirk Boomstik',
    'RPM Friction Pro',
    'Franklin C45 Aurelius',
    'Franklin X-40',
    'Everyday Social Pickleball',
    'Honolulu J2CR',
    'Honolulu J6CR',
    'Bread and Butter Loco',
    'Proton Series Three',
    'CU Sport Complex Pickleball',
    'อุปกรณ์พิกเคิลบอล',
    'ไม้พิกเคิลบอล',
    'ร้านขายไม้พิกเคิลบอล กรุงเทพ',
  ],
  authors: [{ name: STORE_INFO.companyName }],
  creator: STORE_INFO.companyName,
  publisher: STORE_INFO.companyName,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/miracle-spin-logo.jpg',
    apple: '/images/miracle-spin-logo.jpg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['th_TH'],
    url: '/',
    siteName: 'Miracle Spin',
    title: 'Miracle Spin | Thailand’s #1 Pickleball Equipment Store',
    description:
      'Thailand’s #1 Pickleball Equipment Store, backed by a professional team with real-world experience in the sport. Visit us at Indoor Stadium 1, CU Sport Complex, Bangkok.',
    images: [
      {
        url: '/images/hero-pickleball-court.jpg',
        width: 2560,
        height: 753,
        alt: 'Miracle Spin Thailand — Play Pickleball with Miracle Spin',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miracle Spin | Thailand’s #1 Pickleball Equipment Store',
    description:
      'Authentic pro-grade pickleball paddles, balls, bags, and accessories in Bangkok. Backed by a professional team with real-world experience.',
    images: ['/images/hero-pickleball-court.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SportingGoodsStore',
      '@id': `${SITE_URL}/#store`,
      name: 'Miracle Spin',
      legalName: STORE_INFO.companyName,
      description: STORE_INFO.subtitle,
      url: SITE_URL,
      logo: `${SITE_URL}/images/miracle-spin-logo.jpg`,
      image: `${SITE_URL}/images/storefront-hq.jpg`,
      telephone: '+66-81-620-6612',
      email: STORE_INFO.email,
      priceRange: '฿190 - ฿11,500',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Indoor Stadium 1, CU Sport Complex, Chulalongkorn University',
        addressLocality: 'Pathum Wan',
        addressRegion: 'Bangkok',
        postalCode: '10330',
        addressCountry: 'TH',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '10:00',
          closes: '19:00',
        },
      ],
      hasMap: STORE_INFO.mapsUrl,
      sameAs: [
        STORE_INFO.facebookUrl,
        STORE_INFO.instagramUrl,
        STORE_INFO.tiktokUrl,
        STORE_INFO.shopeeUrl,
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#catalog`,
      name: 'Miracle Spin Pickleball Equipment Catalog',
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: product.name,
          description: product.shortDesc,
          image: `${SITE_URL}${product.image}`,
          brand: {
            '@type': 'Brand',
            name: product.brand,
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'THB',
            price: product.priceThb,
            availability: 'https://schema.org/InStock',
            url: STORE_INFO.shopeeUrl,
          },
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${chakraPetch.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#C8191E] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

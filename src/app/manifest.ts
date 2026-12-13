import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Miracle Spin — Thailand’s #1 Pickleball Equipment Store',
    short_name: 'Miracle Spin',
    description:
      'Thailand’s #1 Pickleball Equipment Store, backed by a professional team with real-world experience in the sport.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F6F7FA',
    theme_color: '#C8191E',
    icons: [
      {
        src: '/images/miracle-spin-logo.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}

import Image from 'next/image';
import { Mail } from 'lucide-react';
import { STORE_INFO } from '@/data/store';
import {
  FacebookIcon,
  GoogleMapsIcon,
  InstagramIcon,
  ShopeeIcon,
  TikTokIcon,
} from './BrandIcons';

const FOOTER_SOCIALS = [
  { label: 'Facebook', href: STORE_INFO.facebookUrl, Icon: FacebookIcon, external: true },
  { label: 'Instagram', href: STORE_INFO.instagramUrl, Icon: InstagramIcon, external: true },
  { label: 'TikTok', href: STORE_INFO.tiktokUrl, Icon: TikTokIcon, external: true },
  { label: 'Shopee', href: STORE_INFO.shopeeUrl, Icon: ShopeeIcon, external: true },
  { label: 'Google Maps', href: STORE_INFO.mapsUrl, Icon: GoogleMapsIcon, external: true },
];

export default function Footer() {
  return (
    <footer className="bg-[#06060A]/90 backdrop-blur-xl text-white border-t border-white/10 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Left Logo + Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 bg-[#C8191E] shrink-0">
              <Image
                src="/images/miracle-spin-logo.jpg"
                alt="Miracle Spin Logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <span
              className="text-base sm:text-lg font-bold italic tracking-[0.06em] uppercase text-white"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              MIRACLE <span className="text-[var(--accent)]">SPIN</span>
            </span>
          </div>

          {/* Center Tagline + Contact */}
          <div className="text-center md:border-x md:border-white/15 md:px-8">
            <p
              className="text-sm font-bold italic uppercase text-white tracking-wider"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              Play Pickleball. Play with Miracle Spin.
            </p>
            <p className="text-[11px] text-neutral-400 mt-0.5">
              © 2026 {STORE_INFO.companyName} •{' '}
              <a
                href={STORE_INFO.phoneHref}
                className="text-neutral-200 hover:text-white underline underline-offset-2"
              >
                {STORE_INFO.phoneDisplay}
              </a>{' '}
              •{' '}
              <a
                href={STORE_INFO.emailHref}
                className="text-neutral-200 hover:text-white underline underline-offset-2"
              >
                {STORE_INFO.email}
              </a>
            </p>
          </div>

          {/* Right Blended Frosted Glass Social Icons */}
          <div className="flex items-center gap-2 shrink-0" aria-label="Official links">
            {FOOTER_SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Miracle Spin ${label}`}
                title={label}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--accent)] text-white/85 hover:text-white border border-white/15 hover:border-[var(--accent)] backdrop-blur-md flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
            <a
              href={STORE_INFO.emailHref}
              aria-label="Email Miracle Spin"
              title={STORE_INFO.email}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--accent)] text-white/85 hover:text-white border border-white/15 hover:border-[var(--accent)] backdrop-blur-md flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

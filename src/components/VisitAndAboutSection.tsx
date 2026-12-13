import Image from 'next/image';
import {
  ArrowRight,
  Clock,
  Phone,
  Mail,
  Bike,
  Car,
  TrainFront,
  TramFront,
  CheckCircle2,
} from 'lucide-react';
import { DIRECTIONS, STORE_INFO, type DirectionMode } from '@/data/store';
import {
  FacebookIcon,
  GoogleMapsIcon,
  InstagramIcon,
  ShopeeIcon,
  TikTokIcon,
} from './BrandIcons';
import Reveal from './Reveal';

const DIRECTION_ICONS: Record<DirectionMode['id'], typeof Bike> = {
  motorcycle: Bike,
  car: Car,
  bts: TrainFront,
  mrt: TramFront,
};

const CHANNEL_BUTTONS = [
  { label: 'Facebook', href: STORE_INFO.facebookUrl, Icon: FacebookIcon },
  { label: 'Instagram', href: STORE_INFO.instagramUrl, Icon: InstagramIcon },
  { label: 'TikTok', href: STORE_INFO.tiktokUrl, Icon: TikTokIcon },
  { label: 'Shopee', href: STORE_INFO.shopeeUrl, Icon: ShopeeIcon },
];

export default function VisitAndAboutSection() {
  return (
    <section className="py-16 sm:py-24 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Split Row: Frosted Glass About Card + Visit Our Store Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: About Miracle Spin Card + High-Res Storefront Photo */}
          <Reveal className="lg:col-span-7 flex">
            <div
              id="about"
              style={{ borderRadius: 'var(--card-radius)' }}
              className="w-full glass-panel border border-[var(--border-subtle)] overflow-hidden grid grid-cols-1 sm:grid-cols-12 card-lift"
            >
              <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p
                    className="text-[11px] font-bold tracking-[0.22em] text-[var(--accent)] uppercase"
                    style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                  >
                    WHO WE ARE
                  </p>
                  <h2
                    className="mt-1 text-2xl sm:text-3xl font-bold italic uppercase text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                  >
                    About Miracle Spin
                  </h2>
                  <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                    {STORE_INFO.subtitle}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-[var(--text-primary)]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>100% authentic pro paddles, balls &amp; court gear</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Personalized paddle advice from real players</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <a
                    href="#products"
                    style={{ borderRadius: 'var(--btn-radius)' }}
                    className="group inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-2.5 transition-colors"
                  >
                    <span>Explore Gear</span>
                    <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="sm:col-span-6 relative min-h-[260px] sm:min-h-full bg-[#0A0A0A] group overflow-hidden">
                <Image
                  src="/images/storefront-hq.jpg"
                  alt="Miracle Spin physical storefront at CU Sport Complex"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                  className="object-cover object-center img-zoom"
                />
                <span
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className="absolute bottom-3 left-3 bg-[#09090B]/80 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 border border-white/20"
                >
                  CU Sport Complex • Indoor Stadium 1
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Frosted Crimson-Tinted "Visit Our Store" Card */}
          <Reveal delayMs={80} className="lg:col-span-5 flex">
            <div
              id="location"
              style={{
                background: 'var(--visit-bg)',
                borderColor: 'var(--visit-border)',
                borderRadius: 'var(--card-radius)',
              }}
              className="w-full backdrop-blur-xl border p-6 sm:p-8 flex flex-col justify-between gap-6 card-lift"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div
                    style={{ borderRadius: 'var(--btn-radius)' }}
                    className="w-8 h-8 bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center shrink-0"
                  >
                    <GoogleMapsIcon className="w-4 h-4" />
                  </div>
                  <h2
                    className="text-xl sm:text-2xl font-bold italic uppercase text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                  >
                    Visit Our Store
                  </h2>
                </div>

                <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                  {STORE_INFO.addressFull}
                </p>

                <div className="space-y-2 pt-1 text-sm text-[var(--text-muted)]">
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>Open Daily • {STORE_INFO.hours}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>
                      {STORE_INFO.contactName}:{' '}
                      <a
                        href={STORE_INFO.phoneHref}
                        className="font-bold text-[var(--text-primary)] hover:text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 transition-colors"
                      >
                        {STORE_INFO.phoneDisplay}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <a
                      href={STORE_INFO.emailHref}
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent)] underline decoration-[var(--accent)]/50 underline-offset-4 transition-colors break-all"
                    >
                      {STORE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Harmonious Blended Glass Channel Buttons */}
              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className="group w-full inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                >
                  <GoogleMapsIcon className="w-4 h-4" />
                  <span>View Map</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-2">
                  {CHANNEL_BUTTONS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ borderRadius: 'var(--btn-radius)' }}
                      className="glass-btn inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-2.5"
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Compact 4-Column Frosted Glass "How to Get Here" Guide */}
        <Reveal>
          <div
            style={{ borderRadius: 'var(--card-radius)' }}
            className="glass-panel border border-[var(--border-subtle)] p-6 sm:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <p
                  className="text-[11px] font-bold tracking-[0.22em] text-[var(--accent)] uppercase"
                  style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                >
                  HOW TO GET HERE
                </p>
                <h3
                  className="text-lg sm:text-xl font-bold italic uppercase text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                >
                  Directions to Indoor Stadium 1, CU Sport Complex
                </h3>
              </div>
              <span className="text-xs text-[var(--text-muted)]">
                Motorcycle, Car Parking, BTS &amp; MRT Routes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DIRECTIONS.map((mode) => {
                const Icon = DIRECTION_ICONS[mode.id];
                return (
                  <div
                    key={mode.id}
                    style={{ borderRadius: 'var(--btn-radius)' }}
                    className="bg-[var(--chip-bg)] border border-[var(--border-subtle)] p-4 flex flex-col gap-2.5 backdrop-blur-md"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        style={{ borderRadius: 'var(--btn-radius)' }}
                        className="w-8 h-8 bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center shrink-0"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--text-primary)]">
                          {mode.title}
                        </h4>
                        <p className="text-[11px] text-[var(--accent)] font-semibold">
                          {mode.subtitle}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-1 text-xs text-[var(--text-muted)] leading-relaxed">
                      {mode.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

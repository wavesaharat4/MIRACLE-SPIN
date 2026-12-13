import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { STORE_INFO } from '@/data/store';

export default function HeroSection() {
  return (
    <section id="hero" className="relative bg-[#050507] text-white overflow-hidden">
      <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex items-center pb-16">
        {/* Crisp High-Res Storefront Background */}
        <Image
          src="/images/storefront-hq.jpg"
          alt="Miracle Spin flagship pickleball store in Bangkok"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center hero-bg-settle"
        />

        {/* Fierce Carbon Fury Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(5,5,7,0.95) 0%, rgba(12,12,16,0.65) 45%, rgba(5,5,7,0.18) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-page)] to-transparent"
        />

        {/* Top-Left Diagonal Corner Swoosh */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 220"
          className="hidden md:block absolute top-0 left-0 w-[230px] lg:w-[310px] h-auto pointer-events-none select-none"
          preserveAspectRatio="none"
        >
          <path d="M0 0 H350 C225 46 120 105 0 175 Z" fill="#FFFFFF" />
          <path d="M0 148 C115 88 220 38 345 0 H390 C250 50 130 108 0 192 Z" fill="#DC2626" />
        </svg>

        {/* Bottom-Right Diagonal Corner Swoosh */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 160"
          className="hidden md:block absolute bottom-0 right-0 w-[200px] lg:w-[270px] h-auto pointer-events-none select-none"
          preserveAspectRatio="none"
        >
          <path d="M360 160 H70 C180 120 275 70 360 12 Z" fill="#DC2626" />
          <path d="M360 160 H165 C245 130 310 92 360 48 Z" fill="#FFFFFF" opacity="0.95" />
        </svg>

        {/* Top-Right Crisp Vector Pickleball */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="hidden sm:block absolute -top-6 -right-6 w-32 lg:w-40 h-32 lg:h-40 pointer-events-none select-none opacity-95 drop-shadow-2xl"
        >
          <defs>
            <radialGradient id="heroBallGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#D4D4D8" />
              <stop offset="100%" stopColor="#3F3F46" />
            </radialGradient>
          </defs>
          <circle cx="80" cy="80" r="74" fill="url(#heroBallGrad)" />
          <circle cx="52" cy="54" r="8" fill="#09090B" opacity="0.82" />
          <circle cx="86" cy="44" r="8" fill="#09090B" opacity="0.82" />
          <circle cx="116" cy="64" r="8" fill="#09090B" opacity="0.82" />
          <circle cx="62" cy="88" r="8" fill="#09090B" opacity="0.82" />
          <circle cx="96" cy="86" r="8" fill="#09090B" opacity="0.82" />
          <circle cx="48" cy="118" r="7.5" fill="#09090B" opacity="0.82" />
          <circle cx="84" cy="120" r="8" fill="#09090B" opacity="0.82" />
          <circle cx="118" cy="102" r="7.5" fill="#09090B" opacity="0.82" />
        </svg>

        {/* Left Focal Brand Lockup */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="max-w-lg">
            {/* Flying Pickleball + Crimson Speed Swoosh */}
            <div className="hero-stagger-1 mb-1.5">
              <svg aria-hidden="true" viewBox="0 0 240 52" className="w-48 sm:w-56 h-auto">
                <path
                  d="M6 42 C65 18 130 12 190 22 C135 22 72 28 18 46 Z"
                  fill="#DC2626"
                />
                <path
                  d="M28 31 C80 14 135 10 185 18 C136 16 82 20 34 35 Z"
                  fill="#FFFFFF"
                  opacity="0.9"
                />
                <circle cx="208" cy="24" r="18" fill="#FFFFFF" />
                <circle cx="201" cy="18" r="2.6" fill="#09090B" />
                <circle cx="212" cy="15" r="2.6" fill="#09090B" />
                <circle cx="219" cy="24" r="2.6" fill="#09090B" />
                <circle cx="206" cy="28" r="2.6" fill="#09090B" />
                <circle cx="215" cy="33" r="2.4" fill="#09090B" />
                <circle cx="196" cy="26" r="2.3" fill="#09090B" />
              </svg>
            </div>

            <h1
              className="hero-stagger-2 text-5xl sm:text-6xl lg:text-7xl font-bold italic tracking-tight uppercase leading-[0.94] text-white drop-shadow-[0_6px_22px_rgba(0,0,0,0.8)]"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              MIRACLE
              <span className="block text-[#DC2626]">SPIN</span>
            </h1>

            <p className="hero-stagger-3 mt-3 text-lg sm:text-xl font-bold italic uppercase tracking-wide text-white drop-shadow">
              Your Pickleball Destination in Bangkok
            </p>
            <p className="hero-stagger-3 mt-2 text-xs sm:text-sm text-neutral-200 leading-relaxed max-w-md">
              {STORE_INFO.subtitle}
            </p>

            <div className="hero-stagger-4 mt-7">
              <a
                href="#products"
                style={{ borderRadius: 'var(--btn-radius)' }}
                className="group inline-flex items-center gap-2.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] font-bold uppercase tracking-wider text-xs sm:text-sm px-7 py-4 shadow-xl transition-colors"
              >
                <span>Explore Our Store</span>
                <ArrowRight className="w-4 h-4 arrow-slide" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

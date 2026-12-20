import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { STORE_INFO } from '@/data/store';

export default function HeroSection() {
  return (
    <section id="hero" className="relative bg-[#0A0A0A] text-white overflow-hidden">
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        <Image
          src="/images/hero-pickleball-court.jpg"
          alt="Miracle Spin Thailand tournament pickleball impact on indoor court"
          fill
          priority
          unoptimized
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-center"
        />

        {/* Clean Selkirk-Style Left Editorial Scrim (light enough to keep fence & court sharp) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/65 via-[#0A0A0A]/25 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-4 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="max-w-xl">
            <p
              className="hero-stagger-1 text-xs font-bold tracking-[0.24em] text-[#E11D24] uppercase"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              MIRACLE SPIN THAILAND • BANGKOK
            </p>

            <h1
              className="hero-stagger-2 mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[1.02] text-white"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              PLAY PICKLEBALL.
              <span className="block text-[#E11D24] mt-1">PLAY WITH MIRACLE SPIN.</span>
            </h1>

            <p className="hero-stagger-3 mt-4 text-sm sm:text-base text-neutral-200 leading-relaxed max-w-lg">
              {STORE_INFO.subtitle}
            </p>

            <div className="hero-stagger-3 mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#miracle-spin"
                className="group inline-flex items-center gap-2 bg-[#C8191E] hover:bg-[#9E1216] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-7 py-3.5 rounded-full transition-colors"
              >
                <span>Shop Miracle Spin</span>
                <ArrowRight className="w-4 h-4 arrow-slide" aria-hidden="true" />
              </a>

              <a
                href="#activities"
                className="inline-flex items-center gap-2 border border-white/60 hover:bg-white hover:text-[#0A0A0A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors"
              >
                <span>Events &amp; Demo Days</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

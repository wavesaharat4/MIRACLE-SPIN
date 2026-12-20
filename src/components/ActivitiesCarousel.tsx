'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ACTIVITIES } from '@/data/store';

// Symmetrical 5-slot center-stage offsets: active card is ALWAYS dead center (offset 0)
const VISIBLE_OFFSETS = [-2, -1, 0, 1, 2] as const;

export default function ActivitiesCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');
  const touchStartXRef = useRef<number | null>(null);

  const total = ACTIVITIES.length;

  const goTo = (nextIndex: number) => {
    const wrapped = ((nextIndex % total) + total) % total;
    setActiveIndex(wrapped);
    setStatusAnnouncement(
      `Activity ${wrapped + 1} of ${total}: ${ACTIVITIES[wrapped]?.title ?? ''}`
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 40) {
      goTo(activeIndex + (delta > 0 ? 1 : -1));
    }
  };

  return (
    <section
      id="activities"
      aria-roledescription="carousel"
      aria-label="Miracle Spin Community & Activities"
      className="bg-[var(--bg-page)] py-16 sm:py-22 overflow-hidden transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Centered Selkirk Heading ("Your Game. Your Style.") */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Your Game. Your Style.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)]">
            Miracle Spin Thailand Activities, Demo Days &amp; Community Events in Bangkok
          </p>
        </div>

        {/* Exact Selkirk Center-Locked 5-Card Showcase */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="group"
          aria-label="Community activity slides"
          className="relative flex items-center justify-center gap-3 sm:gap-4 lg:gap-5 py-4"
        >
          {VISIBLE_OFFSETS.map((offset) => {
            const idx = ((activeIndex + offset) % total + total) % total;
            const act = ACTIVITIES[idx];
            const isCenter = offset === 0;
            const isOuter = Math.abs(offset) === 2;

            return (
              <article
                key={`${offset}-${act.id}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}`}
                onClick={() => {
                  if (!isCenter) goTo(idx);
                }}
                className={`rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col transition-all duration-300 shrink-0 ${
                  isCenter
                    ? 'w-[82vw] sm:w-[300px] lg:w-[276px] xl:w-[292px] scale-100 opacity-100 z-20 shadow-[0_24px_54px_-14px_rgba(0,0,0,0.3)]'
                    : isOuter
                      ? 'hidden lg:flex lg:w-[235px] xl:w-[250px] scale-[0.9] opacity-75 hover:opacity-95 z-0 cursor-pointer'
                      : 'hidden sm:flex sm:w-[250px] lg:w-[245px] xl:w-[260px] scale-[0.94] opacity-85 hover:opacity-100 z-10 cursor-pointer'
                }`}
              >
                {/* Vertical Portrait Media Frame (3:4, taller on center card like Selkirk) */}
                <div
                  className={`relative w-full bg-[#0A0A0A] overflow-hidden ${
                    isCenter ? 'aspect-[3/4.1]' : 'aspect-[3/3.6]'
                  }`}
                >
                  <Image
                    src={act.image}
                    alt={act.title}
                    fill
                    sizes="(max-width: 640px) 82vw, 300px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
                  />
                  <span className="absolute top-3 left-3 bg-[#0A0A0A]/80 backdrop-blur-sm text-white border border-white/20 text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm">
                    {act.tag}
                  </span>
                  <div className="absolute inset-x-3 bottom-3 text-center">
                    <span className="inline-block bg-black/75 backdrop-blur-sm text-white text-[11px] font-bold tracking-[0.12em] uppercase px-3 py-1 rounded-sm">
                      {act.overlayCaption}
                    </span>
                  </div>
                </div>

                {/* Attached Selkirk-Style Mini Detail & Crimson Pill CTA */}
                <div className="p-3.5 sm:p-4 bg-[var(--bg-card)] flex flex-col gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-10 h-10 rounded-md overflow-hidden bg-[var(--bg-studio)] border border-[var(--border-subtle)] shrink-0">
                      <Image
                        src={act.thumb}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                        {act.title}
                      </h3>
                      <p className="text-[11px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                        {act.subtitle}
                      </p>
                    </div>
                  </div>

                  <a
                    href={act.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!isCenter) {
                        e.preventDefault();
                        goTo(idx);
                      }
                    }}
                    className="w-full inline-flex items-center justify-center bg-[#C8191E] hover:bg-[#9E1216] text-white text-xs font-bold tracking-wide py-2.5 px-4 rounded-full transition-colors"
                  >
                    {act.ctaLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Visually Hidden Polite Live Region */}
        <p className="sr-only" role="status" aria-live="polite">
          {statusAnnouncement}
        </p>

        {/* Exact Selkirk Twin Circular Crimson Arrows Centered Below */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous activity"
            className="w-9 h-9 rounded-full bg-[#C8191E] hover:bg-[#9E1216] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer touch-manipulation"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next activity"
            className="w-9 h-9 rounded-full bg-[#C8191E] hover:bg-[#9E1216] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer touch-manipulation"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Accessible Slide Markers */}
        <nav
          aria-label="Choose an activity slide"
          className="mt-3 flex items-center justify-center gap-1"
        >
          {ACTIVITIES.map((act, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to ${act.title}`}
                aria-current={isCurrent ? 'true' : undefined}
                className="p-2 cursor-pointer touch-manipulation group/dot"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    isCurrent
                      ? 'w-7 bg-[#C8191E]'
                      : 'w-2 bg-[var(--border-strong)] opacity-35 group-hover/dot:opacity-75'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

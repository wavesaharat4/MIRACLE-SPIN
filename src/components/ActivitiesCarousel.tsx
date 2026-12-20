'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ACTIVITIES } from '@/data/store';

export default function ActivitiesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(2); // Center card active by default
  const [statusAnnouncement, setStatusAnnouncement] = useState('');
  const settledIndexRef = useRef(2);
  const initializedRef = useRef(false);

  const centerSlide = (index: number, instant = false) => {
    const track = trackRef.current;
    if (!track) return;
    const wrapped = (index + ACTIVITIES.length) % ACTIVITIES.length;
    const child = track.children[wrapped] as HTMLElement | undefined;
    if (!child) return;

    const targetLeft =
      child.offsetLeft - (track.clientWidth - child.clientWidth) / 2;

    setActiveIndex(wrapped);
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior:
        instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
    });
  };

  // Start centered on middle activity card (like Selkirk's "Your Game. Your Style.")
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const id = window.requestAnimationFrame(() => centerSlide(2, true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Track active centered card on scroll & announce on settle
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    const supportsScrollEnd = 'onscrollend' in window;

    const getCenterIndex = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return 0;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let minDist = Infinity;
      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.clientWidth / 2;
        const dist = Math.abs(childCenter - trackCenter);
        if (dist < minDist) {
          minDist = dist;
          nearest = idx;
        }
      });
      return nearest;
    };

    const handleSettle = () => {
      const idx = getCenterIndex();
      setActiveIndex(idx);
      if (idx !== settledIndexRef.current) {
        settledIndexRef.current = idx;
        setStatusAnnouncement(
          `Activity ${idx + 1} of ${ACTIVITIES.length}: ${ACTIVITIES[idx]?.title ?? ''}`
        );
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          setActiveIndex(getCenterIndex());
        });
      }
      if (!supportsScrollEnd) {
        if (settleTimer) clearTimeout(settleTimer);
        settleTimer = setTimeout(handleSettle, 150);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettle);
    }

    return () => {
      track.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettle);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, []);

  return (
    <section
      id="activities"
      aria-roledescription="carousel"
      aria-label="Miracle Spin Community & Activities"
      className="bg-[var(--bg-page)] py-16 sm:py-22 transition-colors duration-300"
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

        {/* Center-Focused 5-Card Vertical Showcase Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Community activity slides"
          className="carousel-track flex items-center gap-4 sm:gap-5 overflow-x-auto py-4 px-[8vw] sm:px-[14vw] lg:px-6"
        >
          {ACTIVITIES.map((act, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={act.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${ACTIVITIES.length}`}
                onClick={() => {
                  if (!isActive) centerSlide(idx);
                }}
                className={`snap-center shrink-0 w-[78vw] sm:w-[320px] lg:w-[270px] xl:w-[285px] rounded-xl overflow-hidden border transition-all duration-300 flex flex-col ${
                  isActive
                    ? 'scale-100 opacity-100 z-10 border-[var(--border-subtle)] shadow-[0_22px_50px_-14px_rgba(0,0,0,0.28)] bg-[var(--bg-card)]'
                    : 'scale-[0.92] opacity-85 hover:opacity-100 border-[var(--border-subtle)] bg-[var(--bg-card)] cursor-pointer'
                }`}
              >
                {/* Vertical Portrait Media Frame (3:4) */}
                <div className="relative aspect-[3/4] w-full bg-[#0A0A0A] overflow-hidden">
                  <Image
                    src={act.image}
                    alt={act.title}
                    fill
                    sizes="(max-width: 640px) 78vw, 300px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
                  />
                  <span className="absolute top-3 left-3 bg-[#0A0A0A]/80 backdrop-blur-sm text-white border border-white/20 text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-sm">
                    {act.tag}
                  </span>
                  <div className="absolute inset-x-3 bottom-3 text-center">
                    <span className="inline-block bg-black/75 backdrop-blur-sm text-white text-xs font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-sm">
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
            onClick={() => centerSlide(activeIndex - 1)}
            aria-label="Previous activity"
            className="w-9 h-9 rounded-full bg-[#C8191E] hover:bg-[#9E1216] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer touch-manipulation"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => centerSlide(activeIndex + 1)}
            aria-label="Next activity"
            className="w-9 h-9 rounded-full bg-[#C8191E] hover:bg-[#9E1216] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer touch-manipulation"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

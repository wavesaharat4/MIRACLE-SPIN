'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/data/store';
import ProductModal from './ProductModal';

interface SelkirkProductCarouselProps {
  id: string;
  title: string;
  subtitle?: string;
  products: Product[];
  surface?: 'white' | 'subtle';
}

export default function SelkirkProductCarousel({
  id,
  title,
  subtitle,
  products,
  surface = 'white',
}: SelkirkProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [viewAll, setViewAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});
  const settledIndexRef = useRef(0);

  // Sync active slide indicator on scroll & announce on settled scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track || viewAll) return;

    let rafId = 0;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    const supportsScrollEnd = 'onscrollend' in window;

    const getNearestIndex = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return 0;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll > 0 && track.scrollLeft >= maxScroll - 8) {
        return children.length - 1;
      }
      const trackLeft = track.scrollLeft;
      let nearest = 0;
      let minDist = Infinity;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - trackLeft);
        if (dist < minDist) {
          minDist = dist;
          nearest = idx;
        }
      });
      return nearest;
    };

    const handleSettle = () => {
      const idx = getNearestIndex();
      setActiveIndex(idx);
      if (idx !== settledIndexRef.current) {
        settledIndexRef.current = idx;
        setStatusAnnouncement(`Slide ${idx + 1} of ${products.length}: ${products[idx]?.name ?? ''}`);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          setActiveIndex(getNearestIndex());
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
  }, [products, viewAll]);

  const getScrollBehavior = (): ScrollBehavior =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

  const stepSlide = (delta: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const behavior = getScrollBehavior();

    if (delta === 1) {
      // If already at or near the right end, wrap cleanly back to the first item
      if (track.scrollLeft >= maxScroll - 8) {
        setActiveIndex(0);
        track.scrollTo({ left: 0, behavior });
        return;
      }
      // Find the next slide whose offsetLeft is strictly ahead of current scrollLeft
      const nextIdx = children.findIndex((c) => c.offsetLeft > track.scrollLeft + 8);
      if (nextIdx === -1) {
        setActiveIndex(0);
        track.scrollTo({ left: 0, behavior });
      } else {
        const targetLeft = Math.min(children[nextIdx].offsetLeft, maxScroll);
        setActiveIndex(targetLeft >= maxScroll - 8 ? children.length - 1 : nextIdx);
        track.scrollTo({ left: targetLeft, behavior });
      }
    } else {
      // If already at the very start, wrap cleanly to the far right end
      if (track.scrollLeft <= 8) {
        setActiveIndex(children.length - 1);
        track.scrollTo({ left: maxScroll, behavior });
        return;
      }
      // Find the previous slide whose offsetLeft is strictly before current scrollLeft
      let prevIdx = 0;
      for (let i = children.length - 1; i >= 0; i--) {
        if (children[i].offsetLeft < track.scrollLeft - 8) {
          prevIdx = i;
          break;
        }
      }
      setActiveIndex(prevIdx);
      track.scrollTo({ left: children[prevIdx].offsetLeft, behavior });
    }
  };

  const scrollToSlide = (targetIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const wrapped = (targetIndex + products.length) % products.length;
    const child = track.children[wrapped] as HTMLElement | undefined;
    if (!child) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setActiveIndex(wrapped);
    track.scrollTo({
      left: Math.min(child.offsetLeft, maxScroll),
      behavior: getScrollBehavior(),
    });
  };

  const renderCard = (product: Product, idx: number, isSlide: boolean) => {
    const swatchIdx = selectedSwatches[product.id] ?? 0;
    const activeSwatch = product.swatches?.[swatchIdx];
    const tags = product.badges ?? (product.badge ? [product.badge] : []);

    return (
      <article
        key={product.id}
        role={isSlide ? 'group' : undefined}
        aria-roledescription={isSlide ? 'slide' : undefined}
        aria-label={isSlide ? `${idx + 1} of ${products.length}` : undefined}
        className={
          isSlide
            ? 'snap-start shrink-0 w-[76vw] sm:w-[44vw] md:w-[30vw] lg:w-[23.5%] flex flex-col group'
            : 'flex flex-col group'
        }
      >
        {/* Selkirk Tall Portrait Studio Frame (#F4F4F4) */}
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="relative aspect-[4/5] w-full bg-[var(--bg-studio)] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 76vw, (max-width: 1024px) 32vw, 24vw"
            className="object-contain p-3 sm:p-4 img-zoom"
          />

          {/* Selkirk-Style Sharp Rectangular Top-Left Badges */}
          {tags.length > 0 && (
            <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-white text-[#0A0A0A] border-[1.5px] border-[#0A0A0A] text-[10px] font-bold tracking-[0.06em] uppercase px-2 py-0.5 leading-tight"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </button>

        {/* Selkirk-Style Color/Finish Swatch Squares */}
        {product.swatches && product.swatches.length > 0 && (
          <div
            className="mt-3 flex items-center gap-1.5"
            role="group"
            aria-label={`${product.name} options`}
          >
            {product.swatches.map((sw, sIdx) => {
              const isSelected = sIdx === swatchIdx;
              return (
                <button
                  key={sw.label}
                  type="button"
                  title={sw.label}
                  aria-label={sw.label}
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedSwatches((prev) => ({ ...prev, [product.id]: sIdx }))
                  }
                  className={`p-1 -m-0.5 cursor-pointer transition-transform ${
                    isSelected ? 'scale-105' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`block w-3.5 h-3.5 border ${
                      isSelected
                        ? 'border-[var(--text-primary)] ring-1 ring-offset-1 ring-[var(--text-primary)]'
                        : 'border-black/25'
                    }`}
                    style={{
                      background: sw.secondaryColor
                        ? `linear-gradient(135deg, ${sw.color} 50%, ${sw.secondaryColor} 50%)`
                        : sw.color,
                    }}
                  />
                </button>
              );
            })}
            {activeSwatch && (
              <span className="ml-1 text-[11px] text-[var(--text-muted)] truncate">
                {activeSwatch.label}
              </span>
            )}
          </div>
        )}

        {/* Product Title & Price (Minimal Selkirk Typography) */}
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="mt-2 text-left cursor-pointer group/title"
        >
          <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover/title:text-[var(--accent)] transition-colors leading-snug line-clamp-2">
            {product.name}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-sm font-bold">
            {product.originalPriceThb ? (
              <>
                <span className="text-[var(--text-muted)] line-through font-medium">
                  ฿{product.originalPriceThb.toLocaleString('en-US')}
                </span>
                <span className="text-[var(--accent)]">
                  ฿{product.priceThb.toLocaleString('en-US')}
                </span>
              </>
            ) : (
              <span className="text-[var(--text-primary)]">
                ฿{product.priceThb.toLocaleString('en-US')}
              </span>
            )}
          </div>
        </button>
      </article>
    );
  };

  return (
    <section
      id={id}
      aria-roledescription={viewAll ? undefined : 'carousel'}
      aria-label={title}
      className={`py-14 sm:py-18 transition-colors duration-300 ${
        surface === 'subtle'
          ? 'bg-[var(--bg-section-alt)] border-y border-[var(--border-subtle)]'
          : 'bg-[var(--bg-page)]'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header Row: Bold Title Left + Underlined "View All" Right */}
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setViewAll((prev) => !prev)}
            aria-expanded={viewAll}
            className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] underline underline-offset-4 decoration-1 transition-colors cursor-pointer shrink-0 py-1"
          >
            {viewAll ? 'Back to Slider' : `View All (${products.length})`}
          </button>
        </div>

        {/* Horizontal Selkirk Carousel OR Expanded Grid */}
        {viewAll ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-10">
            {products.map((product, idx) => renderCard(product, idx, false))}
          </div>
        ) : (
          <div className="relative">
            {/* Flanking Selkirk Minimal Chevrons (DOM order before track per Modern Web Guidance) */}
            <div className="hidden sm:flex items-center justify-between pointer-events-none absolute inset-x-[-20px] lg:inset-x-[-36px] top-[38%] -translate-y-1/2 z-10">
              <button
                type="button"
                onClick={() => stepSlide(-1)}
                aria-label={`Previous ${title}`}
                className="pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-primary)] bg-[var(--bg-page)]/85 hover:bg-[var(--accent)] hover:text-white border border-[var(--border-subtle)] shadow-sm transition-colors cursor-pointer touch-manipulation"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepSlide(1)}
                aria-label={`Next ${title}`}
                className="pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-primary)] bg-[var(--bg-page)]/85 hover:bg-[var(--accent)] hover:text-white border border-[var(--border-subtle)] shadow-sm transition-colors cursor-pointer touch-manipulation"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Native Horizontal Scroll-Snap Track */}
            <div
              ref={trackRef}
              tabIndex={0}
              role="group"
              aria-label={`${title} slides`}
              className="carousel-track flex gap-4 sm:gap-5 overflow-x-auto pb-2"
            >
              {products.map((product, idx) => renderCard(product, idx, true))}
            </div>

            {/* Visually Hidden Polite Live Region */}
            <p className="sr-only" role="status" aria-live="polite">
              {statusAnnouncement}
            </p>

            {/* Accessible Slide Markers (with width/shape affordance, not color alone) */}
            <nav
              aria-label={`Choose a ${title} slide`}
              className="mt-6 flex items-center justify-center gap-1.5"
            >
              {products.map((product, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to ${product.name}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className="p-2 cursor-pointer touch-manipulation group/dot"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${
                        isCurrent
                          ? 'w-7 bg-[var(--accent)]'
                          : 'w-2 bg-[var(--border-strong)] opacity-35 group-hover/dot:opacity-75'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}

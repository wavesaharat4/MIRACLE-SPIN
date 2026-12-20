'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { HIGHLIGHTS, type ProductCategory } from '@/data/store';
import Reveal from './Reveal';

interface HighlightsSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export default function HighlightsSection({ onSelectCategory }: HighlightsSectionProps) {
  const handleJump = (category: ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="highlights" className="pt-16 sm:pt-20 pb-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p
              className="text-[11px] font-bold tracking-[0.26em] text-[var(--accent)] uppercase"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              SIGNATURE ARSENAL
            </p>
            <h2
              className="mt-1 text-2xl sm:text-4xl font-bold italic uppercase tracking-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              Our Highlights
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">
              Top tournament picks for every player
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleJump('all')}
            style={{ borderRadius: 'var(--btn-radius)' }}
            className="group self-start sm:self-auto inline-flex items-center gap-2 border border-[var(--border-strong)] hover:bg-[var(--accent)] hover:border-[var(--accent)] text-[var(--text-primary)] hover:text-[var(--accent-text)] text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-2.5 transition-colors cursor-pointer"
          >
            <span>View All Products</span>
            <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
          </button>
        </Reveal>

        {/* 5-Column Highlight Cards (2-col compact on mobile) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 65} className="flex">
              <button
                type="button"
                onClick={() => handleJump(item.filterCategory)}
                style={{ borderRadius: 'var(--card-radius)' }}
                className="group relative w-full text-left glass-panel border border-[var(--border-subtle)] hover:border-[var(--accent)] overflow-hidden card-lift flex flex-col cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="card-accent-bar absolute top-0 inset-x-0 h-[3px] bg-[var(--accent)] z-10"
                />

                <div className="relative aspect-[4/3] w-full bg-[var(--bg-studio)] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-contain img-zoom"
                  />
                  <span
                    style={{ fontFamily: 'var(--font-chakra), sans-serif', borderRadius: 'var(--btn-radius)' }}
                    className="absolute top-2.5 left-2.5 bg-[#09090B]/90 text-white text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-1"
                  >
                    {item.brand}
                  </span>
                </div>

                <div className="p-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 flex-1">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                      {item.tagline}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[var(--accent)] shrink-0 arrow-slide"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

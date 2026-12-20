'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, ChevronUp, Eye, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '@/data/store';
import ProductModal from './ProductModal';
import Reveal from './Reveal';

const INITIAL_PREVIEW_COUNT = 3;

interface ProductShowcaseProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  showAll: boolean;
  onToggleShowAll: () => void;
}

export default function ProductShowcase({
  activeCategory,
  onCategoryChange,
  showAll,
  onToggleShowAll,
}: ProductShowcaseProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  const hasMore = filteredProducts.length > INITIAL_PREVIEW_COUNT;
  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, INITIAL_PREVIEW_COUNT);

  const activeFilterLabel =
    CATEGORY_FILTERS.find((f) => f.id === activeCategory)?.label ?? 'Products';

  const handleToggle = () => {
    if (showAll) {
      const el = document.getElementById('products');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    onToggleShowAll();
  };

  return (
    <section
      id="products"
      className="bg-[var(--bg-section-alt)] py-16 sm:py-24 border-y border-[var(--border-subtle)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div>
            <p
              className="text-xs font-bold tracking-[0.24em] text-[var(--accent)] uppercase"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              FEATURED SHOWCASE
            </p>
            <h2
              className="mt-1 text-3xl sm:text-4xl font-bold italic uppercase tracking-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              Pro-Grade Equipment
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
              Showing {visibleProducts.length} of {filteredProducts.length} items
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter products by category"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              Filter:
            </span>
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onCategoryChange(filter.id)}
                  aria-pressed={isActive}
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)] shadow-sm'
                      : 'glass-btn'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 3-Column Product Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product, idx) => (
            <Reveal key={product.id} delayMs={(idx % 3) * 65} className="flex">
              <article
                style={{ borderRadius: 'var(--card-radius)' }}
                className="group relative w-full glass-panel border border-[var(--border-subtle)] hover:border-[var(--accent)] overflow-hidden card-lift flex flex-col"
              >
                <span
                  aria-hidden="true"
                  className="card-accent-bar absolute top-0 inset-x-0 h-[3px] bg-[var(--accent)] z-10"
                />

                {/* Studio Photo Container */}
                <div className="relative aspect-square bg-[var(--bg-studio)] overflow-hidden border-b border-[var(--border-subtle)]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain img-zoom"
                  />
                  {product.badge && (
                    <span
                      style={{ borderRadius: 'var(--btn-radius)' }}
                      className="absolute top-3.5 left-3.5 bg-[var(--accent)] text-[var(--accent-text)] text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1 shadow"
                    >
                      {product.badge}
                    </span>
                  )}
                  <span
                    style={{ borderRadius: 'var(--btn-radius)' }}
                    className="absolute top-3.5 right-3.5 bg-[#09090B]/90 text-white border border-white/15 text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1"
                  >
                    {product.brand}
                  </span>
                </div>

                {/* Product Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3
                      className="text-lg font-bold uppercase tracking-wide text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug"
                      style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                    >
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2">
                      {product.shortDesc}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {product.specs.core && (
                        <span
                          style={{ borderRadius: 'var(--btn-radius)' }}
                          className="text-[11px] font-medium bg-[var(--chip-bg)] text-[var(--text-muted)] px-2.5 py-1 border border-[var(--border-subtle)]"
                        >
                          {product.specs.core.split(' ').slice(0, 3).join(' ')}
                        </span>
                      )}
                      {product.specs.playStyle && (
                        <span
                          style={{ borderRadius: 'var(--btn-radius)' }}
                          className="text-[11px] font-medium bg-[var(--chip-bg)] text-[var(--text-muted)] px-2.5 py-1 border border-[var(--border-subtle)]"
                        >
                          {product.specs.playStyle.split('/')[0].trim()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Reference Price
                      </span>
                      <span
                        className="text-lg font-bold text-[var(--text-primary)]"
                        style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                      >
                        ฿{product.priceThb.toLocaleString('en-US')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      style={{ borderRadius: 'var(--btn-radius)' }}
                      className="glass-btn inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Specs</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* View All / Show Less Toggle Button */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={handleToggle}
              aria-expanded={showAll}
              style={{ borderRadius: 'var(--btn-radius)' }}
              className={
                showAll
                  ? 'glass-btn inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider px-7 py-3.5 cursor-pointer'
                  : 'inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-3.5 shadow-lg transition-colors cursor-pointer'
              }
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>
                    View All {activeFilterLabel} ({filteredProducts.length})
                  </span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}

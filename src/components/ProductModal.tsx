'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, CheckCircle2 } from 'lucide-react';
import { STORE_INFO, type Product } from '@/data/store';
import { ShopeeIcon } from './BrandIcons';
import { useTheme } from './ThemeContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const SPEC_LABELS: { key: keyof Product['specs']; label: string }[] = [
  { key: 'weight', label: 'Weight' },
  { key: 'core', label: 'Core Construction' },
  { key: 'surface', label: 'Face / Material' },
  { key: 'playStyle', label: 'Recommended Playstyle' },
  { key: 'dimensions', label: 'Dimensions' },
  { key: 'certification', label: 'Certification' },
];

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  // Light-dismiss fallback for browsers lacking <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleCloseEvent = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      data-theme={theme}
      aria-labelledby="modal-product-title"
      onClose={handleCloseEvent}
      {...({ closedby: 'any' } as Record<string, string>)}
      style={{ borderRadius: 'var(--card-radius)' }}
      className="modal-dialog glass-modal w-full max-w-4xl text-[var(--text-primary)] border border-[var(--border-subtle)] overflow-hidden"
    >
      {product && (
        <div className="flex flex-col max-h-[calc(100dvh-2rem)]">
          {/* Top Modal Bar */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#050507] text-white border-b border-[var(--border-subtle)] shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span
                className="text-xs font-bold tracking-[0.2em] uppercase"
                style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
              >
                {product.brand} • PRODUCT SPECIFICATION
              </span>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close product specification dialog"
              autoFocus
              style={{ borderRadius: 'var(--btn-radius)' }}
              className="inline-flex items-center justify-center w-8 h-8 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto grid grid-cols-1 md:grid-cols-12">
            {/* Left Image Frame */}
            <div className="md:col-span-5 bg-[var(--bg-studio)] p-6 sm:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-[var(--border-subtle)]">
              <div className="relative w-full aspect-square max-w-[320px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 80vw, 320px"
                  className="object-contain"
                />
                {product.badge && (
                  <span
                    style={{ borderRadius: 'var(--btn-radius)' }}
                    className="absolute top-0 left-0 bg-[var(--accent)] text-[var(--accent-text)] text-[10px] font-bold tracking-[0.16em] uppercase px-3 py-1"
                  >
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            {/* Right Specs & Details */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="text-xs font-bold tracking-[0.2em] text-[var(--accent)] uppercase"
                    style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                  >
                    {product.brand}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    100% Authentic
                  </span>
                </div>

                <h1
                  id="modal-product-title"
                  className="mt-1.5 text-2xl sm:text-3xl font-bold uppercase text-[var(--text-primary)] leading-tight"
                  style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                >
                  {product.name}
                </h1>

                <p
                  className="mt-3 text-xl font-bold text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                >
                  ฿{product.priceThb.toLocaleString('en-US')}
                  <span className="ml-2 text-xs font-normal text-[var(--text-muted)]">
                    (Reference Price)
                  </span>
                </p>

                <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed">
                  {product.fullDesc}
                </p>

                {product.metrics && (
                  <div
                    style={{ borderRadius: 'var(--card-radius)' }}
                    className="mt-6 p-4 bg-[var(--chip-bg)] border border-[var(--border-subtle)] space-y-3"
                  >
                    <p
                      className="text-[11px] font-bold tracking-[0.18em] text-[var(--text-primary)] uppercase"
                      style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
                    >
                      PERFORMANCE RATING
                    </p>
                    {(
                      [
                        { label: 'POWER', value: product.metrics.power },
                        { label: 'CONTROL', value: product.metrics.control },
                        { label: 'SPIN', value: product.metrics.spin },
                      ] as const
                    ).map((m) => (
                      <div key={m.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-[var(--text-muted)]">{m.label}</span>
                          <span className="text-[var(--text-primary)]">{m.value}/100</span>
                        </div>
                        <div className="h-1.5 w-full bg-neutral-500/20 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent)] rounded-full transition-[width] duration-500 ease-out"
                            style={{ width: `${m.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <dl className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {SPEC_LABELS.map(({ key, label }) => {
                    const val = product.specs[key];
                    if (!val) return null;
                    return (
                      <div
                        key={key}
                        className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1 text-xs sm:text-sm"
                      >
                        <dt className="font-medium text-[var(--text-muted)]">{label}</dt>
                        <dd className="font-semibold text-[var(--text-primary)] sm:text-right">
                          {val}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              {/* Action Row — Shopee & Close (No Facebook button) */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={STORE_INFO.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] font-bold uppercase tracking-wider text-xs sm:text-sm py-3.5 px-5 transition-colors"
                >
                  <ShopeeIcon className="w-4 h-4" />
                  <span>View on Shopee</span>
                </a>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className="glass-btn inline-flex items-center justify-center font-bold uppercase tracking-wider text-xs sm:text-sm py-3.5 px-6 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

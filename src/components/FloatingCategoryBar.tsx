'use client';

import {
  Disc,
  CircleDot,
  ShoppingBag,
  Wrench,
  LayoutGrid,
  MapPin,
} from 'lucide-react';
import type { ProductCategory } from '@/data/store';

interface FloatingCategoryBarProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
}

const BAR_ITEMS: {
  id: string;
  label: string;
  sublabel: string;
  icon: typeof Disc;
  category?: ProductCategory;
  targetId: string;
}[] = [
  {
    id: 'cat-paddles',
    label: 'Paddles',
    sublabel: 'Carbon & Control',
    icon: Disc,
    category: 'paddles',
    targetId: 'products',
  },
  {
    id: 'cat-balls',
    label: 'Balls',
    sublabel: 'USAPA & 3-Ball',
    icon: CircleDot,
    category: 'balls',
    targetId: 'products',
  },
  {
    id: 'cat-bags',
    label: 'Bags',
    sublabel: 'Court & Tour',
    icon: ShoppingBag,
    category: 'bags',
    targetId: 'products',
  },
  {
    id: 'cat-accessories',
    label: 'Accessories',
    sublabel: 'Guard • Grip • Tape',
    icon: Wrench,
    category: 'accessories',
    targetId: 'products',
  },
  {
    id: 'cat-all',
    label: 'All Gear',
    sublabel: 'Full Arsenal',
    icon: LayoutGrid,
    category: 'all',
    targetId: 'products',
  },
  {
    id: 'cat-visit',
    label: 'Visit Store',
    sublabel: 'CU Sport Complex',
    icon: MapPin,
    targetId: 'location',
  },
];

export default function FloatingCategoryBar({
  activeCategory,
  onSelectCategory,
}: FloatingCategoryBarProps) {
  const handleClick = (item: (typeof BAR_ITEMS)[number]) => {
    if (item.category) {
      onSelectCategory(item.category);
    }
    const el = document.getElementById(item.targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-10">
      <div
        style={{ borderRadius: 'var(--card-radius)' }}
        className="glass-elevated border border-[var(--border-subtle)] overflow-hidden transition-colors duration-300"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
          {BAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.category !== undefined && activeCategory === item.category;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item)}
                className={`group px-4 py-4 flex items-center justify-center sm:justify-start gap-3 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'hover:bg-[var(--accent-soft)]/50 text-[var(--text-primary)]'
                }`}
              >
                <div
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className={`w-10 h-10 border flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-text)]'
                      : 'border-[var(--border-subtle)] bg-[var(--icon-slot-bg)] text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wide leading-tight truncate">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                    {item.sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

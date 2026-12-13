'use client';

import { useState } from 'react';
import type { ProductCategory } from '@/data/store';
import FloatingCategoryBar from './FloatingCategoryBar';
import HighlightsSection from './HighlightsSection';
import ProductShowcase from './ProductShowcase';

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  return (
    <>
      <FloatingCategoryBar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <HighlightsSection onSelectCategory={setActiveCategory} />
      <ProductShowcase
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
    </>
  );
}

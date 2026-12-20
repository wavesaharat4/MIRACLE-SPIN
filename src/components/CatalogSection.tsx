'use client';

import { useState } from 'react';
import type { ProductCategory } from '@/data/store';
import FloatingCategoryBar from './FloatingCategoryBar';
import HighlightsSection from './HighlightsSection';
import ProductShowcase from './ProductShowcase';

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [showAll, setShowAll] = useState(false);

  const handleSelectAndExpand = (category: ProductCategory) => {
    setActiveCategory(category);
    setShowAll(true);
  };

  const handleCategoryTabChange = (category: ProductCategory) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  return (
    <>
      <FloatingCategoryBar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectAndExpand}
      />
      <HighlightsSection onSelectCategory={handleSelectAndExpand} />
      <ProductShowcase
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryTabChange}
        showAll={showAll}
        onToggleShowAll={() => setShowAll((prev) => !prev)}
      />
    </>
  );
}

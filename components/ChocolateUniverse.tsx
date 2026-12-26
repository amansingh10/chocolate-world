'use client';

import React, { useCallback, useState } from 'react';
import type Lenis from 'lenis';
import { CartProvider } from './context/CartContext';
import SmoothScrollProvider from './ui/SmoothScrollProvider';
import IntroCurtain from './ui/IntroCurtain';
import CustomCursor from './ui/CustomCursor';
import ScrollProgressBar from './ui/ScrollProgressBar';
import Navigation from './ui/Navigation';
import BagDrawer from './ui/BagDrawer';
import ProductModal from './ui/ProductModal';
import HeroSection from './sections/HeroSection';
import ScrollStorySection from './sections/ScrollStorySection';
import FactoryTimeline from './sections/FactoryTimeline';
import ManifestoSection from './sections/ManifestoSection';
import CollectionSection from './sections/CollectionSection';
import BuilderSection from './sections/BuilderSection';
import ClosingFooter from './sections/ClosingFooter';
import type { Product } from './data/chocolateData';

export default function ChocolateUniverse() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavigate = useCallback((id: string) => {
    const target = id === 'top' ? 0 : document.getElementById(id);
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis && target !== null) {
      lenis.scrollTo(target as number | HTMLElement, { duration: 1.25 });
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <CartProvider>
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#160A07] text-[#F5E9D5] selection:bg-[#C58A48] selection:text-[#160A07]">
          <IntroCurtain />
          <CustomCursor />
          <ScrollProgressBar />
          <Navigation onNavigate={handleNavigate} />

          <main>
            <HeroSection onNavigate={handleNavigate} />
            <ScrollStorySection />
            <FactoryTimeline />
            <ManifestoSection onNavigate={handleNavigate} />
            <CollectionSection onSelectProduct={setSelectedProduct} />
            <BuilderSection />
            <ClosingFooter onNavigate={handleNavigate} />
          </main>

          <BagDrawer />
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        </div>
      </SmoothScrollProvider>
    </CartProvider>
  );
}

'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/chocolateData';
import { useCart } from '../context/CartContext';
import TiltCard from '../ui/TiltCard';

const CATEGORIES = ['All', 'Dark', 'Milk', 'Caramel', 'Single Origin'] as const;

interface CollectionSectionProps {
  onSelectProduct: (product: Product) => void;
}

export default function CollectionSection({ onSelectProduct }: CollectionSectionProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const { addItem } = useCart();

  const visibleProducts =
    filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section
      id="collection"
      className="relative bg-[#F5E9D5] py-28 sm:py-36 text-[#160A07] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end border-b border-[#160A07]/15 pb-12">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-[#8D5A2B]">
              <span className="h-px w-8 bg-[#8D5A2B]" />
              The Luxury Collection
            </p>
            <h2 className="font-serif text-[clamp(2.9rem,5.8vw,5.2rem)] font-normal leading-[0.96] tracking-[-0.03em] text-[#160A07]">
              Artisan bars, <em className="text-[#9E6730] font-normal">sculpted.</em>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-[10px] uppercase tracking-[0.22em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#160A07] bg-[#160A07] text-[#F5E9D5]'
                      : 'border-[#160A07]/20 text-[#32150F]/80 hover:border-[#9E6730] hover:text-[#9E6730]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Product Grid with 3D Hover Tilt */}
        <motion.div
          layout
          className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, idx) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                <TiltCard maxTilt={6} className="overflow-hidden bg-[#1D0C08] shadow-xl">
                  <div
                    role="button"
                    tabIndex={0}
                    data-cursor="VIEW"
                    onClick={() => onSelectProduct(product)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProduct(product);
                      }
                    }}
                    className="relative aspect-[3/4] w-full overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160A07]/80 via-transparent to-[#160A07]/15 opacity-80 transition-opacity duration-500 group-hover:opacity-60" />

                    {/* Tag */}
                    <span className="absolute top-4 left-4 bg-[#F5E9D5]/95 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.24em] text-[#32150F]">
                      {product.tag}
                    </span>

                    {/* Cocoa Badge */}
                    <span className="absolute top-4 right-4 border border-[#F5E9D5]/30 bg-[#160A07]/60 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#F5E9D5] backdrop-blur-sm">
                      {product.cocoaPercent}%
                    </span>

                    {/* Quick Add Floating Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addItem({
                          id: product.id,
                          name: product.name,
                          subtitle: `${product.cocoaPercent}% · ${product.weight} · ${product.origin}`,
                          price: product.price,
                          image: product.image,
                        });
                      }}
                      aria-label={`Add ${product.name} to bag`}
                      data-cursor="ADD"
                      className="absolute right-4 bottom-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#C58A48] text-[#160A07] shadow-lg transition-all duration-300 hover:bg-[#F5E9D5] hover:rotate-90 cursor-pointer"
                    >
                      <Plus size={20} />
                    </button>

                    <div className="absolute left-4 bottom-4 flex items-center gap-1.5 text-[9px] uppercase tracking-[0.24em] text-[#F5E9D5]/80">
                      <span>{product.origin}</span>
                    </div>
                  </div>
                </TiltCard>

                {/* Editorial Caption */}
                <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#160A07]/15 pb-5">
                  <div>
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="group/title inline-flex items-center gap-1.5 text-left font-serif text-2xl text-[#160A07] hover:text-[#9E6730] transition-colors cursor-pointer"
                    >
                      <span>{product.name}</span>
                      <ArrowUpRight
                        size={16}
                        className="opacity-0 -translate-x-1 transition-all duration-300 group-hover/title:opacity-100 group-hover/title:translate-x-0 text-[#9E6730]"
                      />
                    </button>
                    <p className="mt-1 text-xs text-[#54372A]/80">{product.note}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-serif text-xl text-[#160A07]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#54372A]/60">
                      {product.weight}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

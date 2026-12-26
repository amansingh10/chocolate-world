'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Plus, Scale, Sparkles, X } from 'lucide-react';
import type { Product } from '../data/chocolateData';
import { useCart } from '../context/CartContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem, openBag } = useCart();

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  const handleAdd = () => {
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      subtitle: `${product.cocoaPercent}% · ${product.weight} · ${product.origin}`,
      price: product.price,
      image: product.image,
    });
    onClose();
    openBag();
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-md"
          />

          <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-8 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={product.name}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative grid w-full max-w-4xl max-h-[90vh] overflow-y-auto md:grid-cols-2 border border-[#C58A48]/25 bg-[#190C08] text-[#F5E9D5] shadow-2xl"
            >
              <button
                onClick={onClose}
                aria-label="Close product details"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F5E9D5]/20 bg-[#160A07]/75 text-[#F5E9D5] hover:border-[#C58A48] hover:text-[#C58A48] transition-colors cursor-pointer backdrop-blur-md"
              >
                <X size={18} />
              </button>

              <div className="relative min-h-[300px] md:min-h-[520px] overflow-hidden bg-[#120705]">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#190C08] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#190C08]/40" />
                <span className="absolute top-5 left-5 border border-[#C58A48]/40 bg-[#160A07]/80 px-3 py-1.5 text-[9px] uppercase tracking-[0.24em] text-[#C58A48] backdrop-blur-sm">
                  {product.tag}
                </span>
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#C58A48]">
                    {product.category} Collection
                  </p>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#F5E9D5]">
                    {product.name}
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-[#F5E9D5]/72">
                    {product.description}
                  </p>

                  {/* Cocoa Meter */}
                  <div className="mt-7">
                    <div className="flex justify-between text-[10px] uppercase tracking-[0.22em] text-[#F5E9D5]/60 mb-2">
                      <span>Cacao Intensity</span>
                      <span className="text-[#C58A48] font-medium">{product.cocoaPercent}%</span>
                    </div>
                    <div className="h-[2px] w-full bg-[#F5E9D5]/12 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${product.cocoaPercent}%` }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gradient-to-r from-[#8A5428] to-[#C58A48]"
                      />
                    </div>
                  </div>

                  {/* Origin & Weight */}
                  <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#F5E9D5]/10 py-4 text-xs text-[#F5E9D5]/70">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-[#C58A48]" />
                      <span>{product.origin}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Scale size={14} className="text-[#C58A48]" />
                      <span>{product.weight} Net</span>
                    </div>
                  </div>

                  {/* Tasting notes */}
                  <div className="mt-6">
                    <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F5E9D5]/55 mb-3">
                      <Sparkles size={12} className="text-[#C58A48]" /> Tasting Notes
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="border border-[#C58A48]/30 bg-[#C58A48]/8 px-3 py-1.5 text-[11px] text-[#F5E9D5]/85"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-5 pt-4 border-t border-[#F5E9D5]/10">
                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.24em] text-[#F5E9D5]/45">
                      Price
                    </span>
                    <span className="font-serif text-3xl text-[#C58A48]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    onClick={handleAdd}
                    className="flex items-center gap-3 bg-[#C58A48] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#160A07] hover:bg-[#DFA766] transition-colors cursor-pointer"
                  >
                    <Plus size={16} /> Add to Bag
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Check, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import {
  CHOCOLATE_ADDITIONS,
  CHOCOLATE_BASES,
  type ChocolateBase,
} from '../data/chocolateData';
import { useCart } from '../context/CartContext';
import MagneticButton from '../ui/MagneticButton';
import { isWebGLAvailable } from '../three/SceneErrorBoundary';

const BuilderBarScene = dynamic(() => import('../three/BuilderBarScene'), {
  ssr: false,
});

export default function BuilderSection() {
  const [baseId, setBaseId] = useState<ChocolateBase['id']>('dark');
  const [cocoaPercent, setCocoaPercent] = useState(72);
  const [additions, setAdditions] = useState<string[]>(['hazelnuts', 'caramel']);
  const [engraving, setEngraving] = useState('');
  const [enable3D, setEnable3D] = useState(false);
  const { addItem, openBag } = useCart();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && isWebGLAvailable()) {
      setEnable3D(true);
    }
  }, []);

  const currentBase = useMemo(
    () => CHOCOLATE_BASES.find((b) => b.id === baseId) ?? CHOCOLATE_BASES[0],
    [baseId]
  );

  const handleSelectBase = (base: ChocolateBase) => {
    setBaseId(base.id);
    setCocoaPercent(base.defaultCocoa);
  };

  const toggleAddition = (id: string) => {
    setAdditions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const nuts = useMemo(
    () => CHOCOLATE_ADDITIONS.filter((a) => a.type === 'nut'),
    []
  );
  const toppings = useMemo(
    () => CHOCOLATE_ADDITIONS.filter((a) => a.type === 'topping'),
    []
  );

  const selectedObjects = useMemo(
    () => CHOCOLATE_ADDITIONS.filter((a) => additions.includes(a.id)),
    [additions]
  );

  const totalPrice = useMemo(() => {
    const extras = selectedObjects.reduce((sum, a) => sum + a.price, 0);
    return currentBase.basePrice + extras;
  }, [currentBase, selectedObjects]);

  const handleAddCustom = () => {
    const label = engraving.trim() || `${currentBase.label} Custom`;
    addItem({
      id: `custom-${baseId}-${cocoaPercent}-${[...additions].sort().join('-')}-${label}`,
      name: label,
      subtitle: `Bespoke ${currentBase.label} · ${cocoaPercent}% Cacao`,
      price: totalPrice,
      isCustom: true,
      customMeta: selectedObjects.map((o) => o.label),
    });
    openBag();
  };

  const handleReset = () => {
    setBaseId('dark');
    setCocoaPercent(72);
    setAdditions(['hazelnuts', 'caramel']);
    setEngraving('');
  };

  return (
    <section
      id="create"
      className="relative overflow-hidden bg-[#1D0C08] py-28 sm:py-36 text-[#F5E9D5]"
    >
      {/* Ambient Radial Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-[#C58A48]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Controls Column */}
          <div className="lg:col-span-6 space-y-9">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-[#C58A48]">
                <span className="h-px w-8 bg-[#C58A48]" />
                The Bespoke Atelier
              </p>
              <h2 className="font-serif text-[clamp(2.9rem,5.5vw,4.9rem)] font-normal leading-[0.96] tracking-[-0.025em]">
                Build your <em className="text-[#C58A48] font-normal">signature</em> bar.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F5E9D5]/68">
                Sculpt every detail — from single-estate cocoa intensity to roasted Piedmont nuts and edible 24k gold leaf. Watch your creation transform live in 3D.
              </p>
            </div>

            {/* 01 Base Selector */}
            <div>
              <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#F5E9D5]/55">
                <span>01 — Select Chocolate Base</span>
                <span className="text-[#C58A48]">{currentBase.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {CHOCOLATE_BASES.map((base) => {
                  const active = base.id === baseId;
                  return (
                    <button
                      key={base.id}
                      onClick={() => handleSelectBase(base)}
                      className={`group flex flex-col items-start border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#C58A48] bg-[#32150F]'
                          : 'border-[#F5E9D5]/14 bg-[#160A07]/60 hover:border-[#C58A48]/45'
                      }`}
                    >
                      <span
                        className="mb-3 block h-6 w-full border border-[#F5E9D5]/15"
                        style={{ background: base.swatchGradient }}
                      />
                      <span className="font-serif text-base text-[#F5E9D5]">{base.label}</span>
                      <span className="mt-0.5 text-[10px] text-[#F5E9D5]/50 hidden sm:block">
                        {base.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02 Cocoa Intensity */}
            <div>
              <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#F5E9D5]/55">
                <span>02 — Cocoa Percentage</span>
                <span className="font-serif text-lg tracking-normal text-[#C58A48]">
                  {cocoaPercent}%
                </span>
              </div>
              <input
                type="range"
                aria-label="Cocoa percentage"
                min={currentBase.minCocoa}
                max={currentBase.maxCocoa}
                step={currentBase.step}
                value={cocoaPercent}
                onChange={(e) => setCocoaPercent(Number(e.target.value))}
                className="luxury-slider w-full"
              />
              <div className="mt-2 flex justify-between text-[9px] uppercase tracking-[0.22em] text-[#F5E9D5]/45">
                <span>{currentBase.minCocoa}% Mellow</span>
                <span>{currentBase.maxCocoa}% Bold</span>
              </div>
            </div>

            {/* 03 Nuts */}
            <div>
              <span className="mb-3 block text-[10px] uppercase tracking-[0.26em] text-[#F5E9D5]/55">
                03 — Roasted Nuts
              </span>
              <div className="flex flex-wrap gap-2.5">
                {nuts.map((item) => {
                  const chosen = additions.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleAddition(item.id)}
                      className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs transition-all cursor-pointer ${
                        chosen
                          ? 'border-[#C58A48] bg-[#C58A48]/14 text-[#F5E9D5]'
                          : 'border-[#F5E9D5]/16 text-[#F5E9D5]/70 hover:border-[#C58A48]/50'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.label}</span>
                      <span className="text-[10px] text-[#C58A48]">+₹{item.price}</span>
                      {chosen && <Check size={12} className="text-[#C58A48]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04 Caramel & Toppings */}
            <div>
              <span className="mb-3 block text-[10px] uppercase tracking-[0.26em] text-[#F5E9D5]/55">
                04 — Caramel & Artisan Finishes
              </span>
              <div className="flex flex-wrap gap-2.5">
                {toppings.map((item) => {
                  const chosen = additions.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleAddition(item.id)}
                      className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs transition-all cursor-pointer ${
                        chosen
                          ? 'border-[#C58A48] bg-[#C58A48]/14 text-[#F5E9D5]'
                          : 'border-[#F5E9D5]/16 text-[#F5E9D5]/70 hover:border-[#C58A48]/50'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.label}</span>
                      <span className="text-[10px] text-[#C58A48]">+₹{item.price}</span>
                      {chosen && <Check size={12} className="text-[#C58A48]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 05 Optional Foil Engraving */}
            <div>
              <label
                htmlFor="engraving-input"
                className="mb-2.5 block text-[10px] uppercase tracking-[0.26em] text-[#F5E9D5]/55"
              >
                05 — Gold Band Engraving (Optional)
              </label>
              <input
                id="engraving-input"
                type="text"
                maxLength={18}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="e.g. BESPOKE NO. 01"
                className="w-full border border-[#F5E9D5]/18 bg-[#160A07]/70 px-4 py-3 text-sm tracking-[0.14em] text-[#F5E9D5] placeholder:text-[#F5E9D5]/28 focus:border-[#C58A48] focus:outline-none uppercase"
              />
            </div>

            {/* Action & Total */}
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#F5E9D5]/12 pt-6">
              <div>
                <span className="block text-[9px] uppercase tracking-[0.28em] text-[#F5E9D5]/45">
                  Custom Bar Total (110g)
                </span>
                <motion.span
                  key={totalPrice}
                  initial={{ y: -6, opacity: 0.6 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="font-serif text-4xl text-[#C58A48]"
                >
                  ₹{totalPrice.toLocaleString('en-IN')}
                </motion.span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset custom chocolate"
                  className="flex h-12 w-12 items-center justify-center border border-[#F5E9D5]/20 text-[#F5E9D5]/65 hover:border-[#C58A48] hover:text-[#C58A48] transition-colors cursor-pointer"
                >
                  <RotateCcw size={16} />
                </button>
                <MagneticButton
                  onClick={handleAddCustom}
                  data-cursor="CRAFT"
                  className="inline-flex items-center gap-3 bg-[#C58A48] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#160A07] hover:bg-[#DDA565] transition-colors cursor-pointer"
                >
                  <ShoppingBag size={15} /> Add Custom Bar
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Live 3D Preview Column */}
          <div className="lg:col-span-6">
            <div className="relative h-[460px] sm:h-[580px] w-full overflow-hidden border border-[#C58A48]/22 bg-[radial-gradient(circle_at_50%_45%,#3A180F_0%,#160A07_72%)] shadow-2xl">
              {/* Decorative Orbital Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C58A48]/14"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[490px] w-[490px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F5E9D5]/6"
              />

              {/* Top Telemetry */}
              <div className="pointer-events-none absolute top-5 left-6 right-6 z-10 flex items-center justify-between text-[9px] uppercase tracking-[0.28em] text-[#C58A48]/85">
                <span className="flex items-center gap-2">
                  <Sparkles size={12} /> Live 3D Preview
                </span>
                <span className="text-[#F5E9D5]/55">Drag to Rotate</span>
              </div>

              {enable3D ? (
                <BuilderBarScene
                  base={currentBase}
                  cocoaPercent={cocoaPercent}
                  selectedAdditions={additions}
                  engraving={engraving}
                />
              ) : (
                <div className="flex h-full items-center justify-center p-10">
                  <div
                    className="relative flex h-80 w-56 flex-col items-center justify-center border border-[#C58A48]/50 p-6 shadow-2xl transition-colors duration-500"
                    style={{ background: currentBase.swatchGradient }}
                  >
                    <span className="font-serif text-2xl tracking-[0.2em] text-[#F5E9D5]">
                      CHOCOLATÉ
                    </span>
                    <span className="mt-2 text-xs tracking-[0.24em] text-[#C58A48]">
                      {cocoaPercent}% CACAO
                    </span>
                    <span className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#F5E9D5]/80 text-center">
                      {engraving || currentBase.label}
                    </span>
                  </div>
                </div>
              )}

              {/* Live Ingredient Summary Pill */}
              <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-center justify-between gap-2 border border-[#F5E9D5]/12 bg-[#160A07]/75 px-4 py-3 backdrop-blur-md">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#F5E9D5]/65">
                  <span className="text-[#C58A48] font-medium">
                    {cocoaPercent}% {currentBase.label}
                  </span>
                  {selectedObjects.length > 0 && (
                    <span>
                      {' '}
                      · {selectedObjects.map((o) => o.label).join(' · ')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

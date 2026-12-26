'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Flame, Sparkles } from 'lucide-react';
import { FACTORY_STAGES } from '../data/chocolateData';

export default function FactoryTimeline() {
  const [active, setActive] = useState(0);
  const stage = FACTORY_STAGES[active];
  const progress = ((active + 1) / FACTORY_STAGES.length) * 100;

  const prev = () => setActive((i) => Math.max(0, i - 1));
  const next = () => setActive((i) => Math.min(FACTORY_STAGES.length - 1, i + 1));

  return (
    <section
      id="factory"
      className="relative overflow-hidden bg-[#210E09] py-28 sm:py-36 text-[#F5E9D5]"
    >
      {/* Subtle Ambient Caramel Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-[#C58A48]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end border-b border-[#F5E9D5]/12 pb-12">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-[#C58A48]">
              <span className="h-px w-8 bg-[#C58A48]" />
              Interactive Chocolate Factory
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,5.6vw,5rem)] font-normal leading-[0.98] tracking-[-0.025em]">
              Six acts of <em className="text-[#C58A48] font-normal">alchemy.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#F5E9D5]/65">
            Select any stage along our bean-to-bar line to inspect temperatures, resting times, and hidden craft secrets.
          </p>
        </div>

        {/* Horizontal Interactive Timeline Selector */}
        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {FACTORY_STAGES.map((s, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={s.id}
                onClick={() => setActive(idx)}
                className={`group relative overflow-hidden border px-4 py-4 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-[#C58A48] bg-[#32150F] text-[#F5E9D5]'
                    : 'border-[#F5E9D5]/12 bg-[#180B08]/50 text-[#F5E9D5]/60 hover:border-[#C58A48]/45 hover:text-[#F5E9D5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="factory-active-bar"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C58A48]"
                  />
                )}
                <span className="block text-[9px] uppercase tracking-[0.26em] text-[#C58A48]">
                  {s.number}
                </span>
                <span className="mt-1.5 block font-serif text-base leading-tight">
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Stage Display */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 lg:grid-cols-12 lg:items-center"
            >
              {/* Photographic Viewport */}
              <div className="relative overflow-hidden border border-[#C58A48]/20 bg-[#160A07] lg:col-span-7 aspect-[16/10]">
                <motion.img
                  key={stage.image}
                  src={stage.image}
                  alt={stage.alt}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160A07]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#F5E9D5]/80">
                  <span>{stage.craftNote}</span>
                  <span className="text-[#C58A48]">
                    {stage.number} / 0{FACTORY_STAGES.length}
                  </span>
                </div>
              </div>

              {/* Detail Column */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#C58A48]">
                    {stage.subtitle}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#F5E9D5]">
                    {stage.title}
                  </h3>
                  <p className="mt-5 text-sm sm:text-[15px] leading-[1.9] text-[#F5E9D5]/74">
                    {stage.description}
                  </p>

                  {/* Metrics */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="border border-[#F5E9D5]/12 bg-[#160A07]/55 p-4">
                      <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-[#F5E9D5]/50">
                        <Clock size={12} className="text-[#C58A48]" /> Duration
                      </span>
                      <span className="mt-2 block font-serif text-2xl text-[#F5E9D5]">
                        {stage.duration}
                      </span>
                    </div>
                    <div className="border border-[#F5E9D5]/12 bg-[#160A07]/55 p-4">
                      <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-[#F5E9D5]/50">
                        <Flame size={12} className="text-[#C58A48]" /> Environment
                      </span>
                      <span className="mt-2 block font-serif text-2xl text-[#C58A48]">
                        {stage.temperature}
                      </span>
                    </div>
                  </div>

                  {/* Craft Fact */}
                  <div className="mt-6 flex items-start gap-3 border-l border-[#C58A48]/55 pl-4">
                    <Sparkles size={14} className="mt-1 shrink-0 text-[#C58A48]" />
                    <p className="font-serif italic text-sm text-[#EAD3B0]">{stage.fact}</p>
                  </div>
                </div>

                {/* Prev / Next Navigation */}
                <div className="mt-10 flex items-center justify-between border-t border-[#F5E9D5]/12 pt-6">
                  <button
                    onClick={prev}
                    disabled={active === 0}
                    className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.24em] text-[#F5E9D5]/80 hover:text-[#C58A48] disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={14} /> Previous
                  </button>
                  <button
                    onClick={next}
                    disabled={active === FACTORY_STAGES.length - 1}
                    className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.24em] text-[#C58A48] hover:text-[#F5E9D5] disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    Next Stage <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Continuous Progress Bar */}
        <div className="mt-12 h-px w-full bg-[#F5E9D5]/12 overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-gradient-to-r from-[#8D5B2B] via-[#C58A48] to-[#F5E9D5]"
          />
        </div>
      </div>
    </section>
  );
}

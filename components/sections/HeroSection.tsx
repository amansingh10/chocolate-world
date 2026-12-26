'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import { isWebGLAvailable } from '../three/SceneErrorBoundary';

const HeroChocolateScene = dynamic(
  () => import('../three/HeroChocolateScene'),
  { ssr: false }
);

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

const HEADLINE_LINES = [
  { text: 'ENTER THE', accent: false },
  { text: 'WORLD OF', accent: false },
  { text: 'CHOCOLATE', accent: true },
];

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.innerWidth < 640;
    if (!reduced && !isSmall && isWebGLAvailable()) {
      setEnable3D(true);
    }

    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      scrollProgressRef.current = progress;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#160A07] pt-24 pb-20"
    >
      {/* 3D Interactive Scene or Mobile/Fallback Hero Visual */}
      {enable3D ? (
        <div className="pointer-events-none sm:pointer-events-auto absolute inset-0 z-0">
          <HeroChocolateScene scrollProgressRef={scrollProgressRef} />
        </div>
      ) : (
        <div className="absolute inset-0 z-0">
          <img
            src="/images/scene-07-masterpiece.jpg"
            alt="Luxury handcrafted dark chocolate bar"
            className="h-full w-full object-cover object-center opacity-70 scale-105"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(197,138,72,0.18),transparent_55%)]" />
        </div>
      )}

      {/* Cinematic Gradient Scrims for Razor-Sharp Editorial Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#160A07]/95 via-[#160A07]/68 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-44 bg-gradient-to-t from-[#160A07] via-[#160A07]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-32 bg-gradient-to-b from-[#160A07]/75 to-transparent"
      />

      {/* Film Grain Overlay */}
      <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0 z-[2]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.3 }}
            className="mb-7 flex items-center gap-4 text-[10px] uppercase tracking-[0.34em] text-[#C58A48]"
          >
            <span className="inline-block h-px w-10 bg-[#C58A48]" />
            <span>Single Origin · Small Batch · Haute Chocolaterie</span>
          </motion.div>

          {/* Staggered Letter-by-Letter Monumental Headline */}
          <h1
            className="font-serif text-[clamp(3.3rem,8.4vw,7.4rem)] font-normal leading-[0.94] tracking-[-0.03em] text-[#F5E9D5]"
            aria-label="Enter the world of chocolate"
          >
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <span className="inline-flex flex-wrap">
                  {line.text.split('').map((char, charIdx) => {
                    const globalDelay = 1.25 + lineIdx * 0.16 + charIdx * 0.028;
                    return (
                      <motion.span
                        key={`${lineIdx}-${charIdx}`}
                        initial={{ y: '108%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.65,
                          delay: globalDelay,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`inline-block ${
                          line.accent ? 'italic text-[#C58A48]' : 'text-[#F5E9D5]'
                        }`}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    );
                  })}
                </span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-md text-sm sm:text-[15px] leading-[1.85] text-[#F5E9D5]/72"
          >
            Journey from mist-wrapped equatorial cacao groves to mirror-tempered obsidian perfection. Move your cursor to awaken the craft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.02, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <MagneticButton
              onClick={() => onNavigate('story')}
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-4 bg-[#C58A48] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#160A07] hover:bg-[#DDA565] transition-colors cursor-pointer"
            >
              Begin the Story
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </MagneticButton>

            <button
              onClick={() => onNavigate('collection')}
              className="group inline-flex items-center gap-3 py-3 text-[11px] uppercase tracking-[0.24em] text-[#F5E9D5]/85 hover:text-[#C58A48] transition-colors cursor-pointer"
            >
              <span>Discover Collection</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle Floating Atelier Seal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 12 }}
        transition={{ duration: 0.9, delay: 2.1 }}
        className="pointer-events-none hidden lg:flex absolute right-14 bottom-24 z-10 h-28 w-28 flex-col items-center justify-center rounded-full border border-[#C58A48]/45 bg-[#160A07]/35 text-center backdrop-blur-xs"
      >
        <Sparkles size={14} className="mb-1.5 text-[#C58A48]" />
        <span className="font-serif text-[10px] leading-[1.35] tracking-[0.18em] text-[#F5E9D5]/85">
          CRAFTED
          <br />
          IN 3D
        </span>
      </motion.div>

      {/* Bottom Telemetry & Animated Scroll Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14 text-[10px] uppercase tracking-[0.28em] text-[#F5E9D5]/55">
        <span className="hidden sm:inline">00 / 07 — THE UNIVERSE</span>
        <motion.button
          type="button"
          onClick={() => onNavigate('story')}
          className="pointer-events-auto flex items-center gap-3 text-[#C58A48] cursor-pointer mx-auto sm:mx-0"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span>Scroll to Indulge</span>
          <ArrowDown size={14} />
        </motion.button>
      </div>
    </section>
  );
}

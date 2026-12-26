'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';

interface ManifestoSectionProps {
  onNavigate: (id: string) => void;
}

export default function ManifestoSection({ onNavigate }: ManifestoSectionProps) {
  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#160A07] py-28">
      <img
        src="/images/scene-06-tempering.jpg"
        alt="Silk ribbons of tempered dark chocolate"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#160A07]/95 via-[#160A07]/70 to-[#160A07]/35" />

      {/* Giant decorative watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-8 select-none font-serif text-[22rem] sm:text-[32rem] leading-none text-[#F5E9D5]/[0.04]"
      >
        C
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-xl">
          <p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-[#C58A48]">
            <span className="h-px w-8 bg-[#C58A48]" />
            The Chocolaté Philosophy
          </p>
          <h2 className="font-serif text-[clamp(3.2rem,6.6vw,5.8rem)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F5E9D5]">
            Slow craft leaves <em className="text-[#C58A48] font-normal">a mark.</em>
          </h2>
          <p className="mt-7 max-w-md text-sm sm:text-base leading-[1.9] text-[#F5E9D5]/74">
            We source single-harvest heirloom cacao directly from small estates, roast by ear inside copper drums, and refuse shortcuts so every square breaks with a quiet chime.
          </p>
          <MagneticButton
            onClick={() => onNavigate('create')}
            data-cursor="CREATE"
            className="mt-10 inline-flex items-center gap-3 border border-[#C58A48] bg-transparent px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-[#F5E9D5] hover:bg-[#C58A48] hover:text-[#160A07] transition-colors cursor-pointer"
          >
            Enter the Atelier <ArrowUpRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

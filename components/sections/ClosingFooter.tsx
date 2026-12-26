'use client';

import React, { useMemo } from 'react';
import { ArrowUp, Instagram, Facebook, Mail, ArrowUpRight } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';

interface ClosingFooterProps {
  onNavigate: (id: string) => void;
}

export default function ClosingFooter({ onNavigate }: ClosingFooterProps) {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <>
      <section className="relative flex min-h-[560px] items-center overflow-hidden bg-[#160A07] py-28">
        <img
          src="/images/scene-07-masterpiece.jpg"
          alt="Handcrafted dark chocolate bar on honed obsidian stone"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120705] via-[#160A07]/72 to-[#160A07]/85" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 text-center">
          <p className="mb-5 text-[10px] uppercase tracking-[0.36em] text-[#C58A48]">
            Life Is Short · Make It Extraordinary
          </p>
          <h2 className="mx-auto max-w-3xl font-serif text-[clamp(3.2rem,7vw,6.2rem)] font-normal leading-[0.95] tracking-[-0.03em] text-[#F5E9D5]">
            Stay for one more <em className="text-[#C58A48] font-normal">square.</em>
          </h2>
          <p className="mx-auto mt-7 max-w-md text-sm leading-[1.9] text-[#F5E9D5]/70">
            Seasonal single-estate releases, private tasting notes, and stories straight from the roasting room.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton
              onClick={() => onNavigate('collection')}
              className="inline-flex items-center gap-3 bg-[#C58A48] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#160A07] hover:bg-[#DDA565] transition-colors cursor-pointer"
            >
              Explore Collection <ArrowUpRight size={15} />
            </MagneticButton>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-[#F5E9D5]/25 px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-[#F5E9D5] hover:border-[#C58A48] hover:text-[#C58A48] transition-colors"
            >
              <Instagram size={15} /> Follow @Chocolaté
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#110705] border-t border-[#F5E9D5]/10 px-6 sm:px-10 lg:px-14 pt-16 pb-10 text-[#F5E9D5]">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 pb-14 border-b border-[#F5E9D5]/10">
            <div>
              <button
                onClick={() => onNavigate('top')}
                className="font-serif text-2xl tracking-[0.22em] text-[#F5E9D5] cursor-pointer"
              >
                CHOCO<span className="text-[#C58A48] italic">LATÉ</span>
              </button>
              <p className="mt-4 font-serif italic text-lg leading-relaxed text-[#F5E9D5]/65">
                A quiet universe of cacao, heat, patience, and gold.
              </p>
            </div>

            <div>
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-[#C58A48] mb-5">
                Explore
              </h3>
              <ul className="space-y-3 text-xs tracking-[0.14em] uppercase text-[#F5E9D5]/70">
                {[
                  ['The Story', 'story'],
                  ['Chocolate Factory', 'factory'],
                  ['Collection', 'collection'],
                  ['Bespoke Atelier', 'create'],
                ].map(([label, id]) => (
                  <li key={id}>
                    <button
                      onClick={() => onNavigate(id)}
                      className="hover:text-[#C58A48] transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-[#C58A48] mb-5">
                Sourcing
              </h3>
              <ul className="space-y-3 text-xs text-[#F5E9D5]/60">
                <li>Esmeraldas, Ecuador</li>
                <li>Piura Valley, Peru</li>
                <li>Sambirano, Madagascar</li>
                <li>Piedmont, Italy</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-[#C58A48] mb-5">
                Connect
              </h3>
              <div className="flex items-center gap-4 text-[#C58A48]">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58A48]/35 hover:bg-[#C58A48] hover:text-[#160A07] transition-colors"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58A48]/35 hover:bg-[#C58A48] hover:text-[#160A07] transition-colors"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="mailto:atelier@chocolate-world.example"
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58A48]/35 hover:bg-[#C58A48] hover:text-[#160A07] transition-colors"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.24em] text-[#F5E9D5]/45">
            <span>© {year} CHOCOLATÉ. Crafted as an Interactive Experience.</span>
            <button
              onClick={() => onNavigate('top')}
              className="inline-flex items-center gap-2 text-[#C58A48] hover:text-[#F5E9D5] transition-colors cursor-pointer"
            >
              Back to Top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

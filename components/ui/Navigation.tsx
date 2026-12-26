'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavigationProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'Story', id: 'story' },
  { label: 'Factory', id: 'factory' },
  { label: 'Collection', id: 'collection' },
  { label: 'Atelier', id: 'create' },
];

export default function Navigation({ onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, openBag, lastAdded } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-500 ${
          scrolled
            ? 'bg-[#160A07]/85 backdrop-blur-xl border-b border-[#F5E9D5]/10 py-4'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLink('top');
            }}
            className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-[#F5E9D5] flex items-start group"
          >
            <span>
              CHOCO<span className="text-[#C58A48] italic transition-colors group-hover:text-[#F5E9D5]">LATÉ</span>
            </span>
            <span className="ml-1 text-[8px] tracking-normal text-[#C58A48]/80 font-sans mt-1">®</span>
          </a>

          <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLink(link.id)}
                className="relative text-[11px] uppercase tracking-[0.22em] text-[#F5E9D5]/75 hover:text-[#C58A48] transition-colors py-1 group cursor-pointer"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-px w-0 bg-[#C58A48] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button
              onClick={openBag}
              aria-label={`Open shopping bag (${totalItems} items)`}
              data-cursor="BAG"
              className="relative flex items-center gap-2.5 rounded-full border border-[#F5E9D5]/20 bg-[#160A07]/40 px-4 py-2 text-[#F5E9D5] hover:border-[#C58A48]/80 hover:text-[#C58A48] transition-colors cursor-pointer backdrop-blur-sm"
            >
              <ShoppingBag size={15} />
              <motion.span
                key={totalItems}
                initial={{ scale: 1.45, color: '#C58A48' }}
                animate={{ scale: 1, color: '#F5E9D5' }}
                transition={{ duration: 0.35 }}
                className="text-[11px] font-medium tracking-[0.14em]"
              >
                {String(totalItems).padStart(2, '0')}
              </motion.span>
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="flex md:hidden items-center justify-center w-10 h-10 rounded-full border border-[#F5E9D5]/20 text-[#F5E9D5] cursor-pointer"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Subtle added-to-bag toast */}
      <AnimatePresence>
        {lastAdded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-[110] flex items-center gap-4 rounded-sm border border-[#C58A48]/40 bg-[#1C0D09]/95 px-5 py-3.5 text-[#F5E9D5] shadow-2xl backdrop-blur-md"
          >
            <div className="h-2 w-2 rounded-full bg-[#C58A48]" />
            <div className="text-xs tracking-wide">
              Added <span className="font-serif italic text-[#C58A48]">{lastAdded}</span> to your bag
            </div>
            <button
              onClick={openBag}
              className="text-[10px] uppercase tracking-[0.18em] text-[#C58A48] underline underline-offset-4 cursor-pointer"
            >
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-[#160A07] px-8 pt-28 pb-12 md:hidden"
          >
            <nav className="flex flex-col border-t border-[#F5E9D5]/10">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx }}
                  onClick={() => handleLink(link.id)}
                  className="flex items-center justify-between border-b border-[#F5E9D5]/10 py-6 text-left font-serif text-4xl text-[#F5E9D5] hover:text-[#C58A48]"
                >
                  <span>
                    <span className="mr-4 font-sans text-[10px] tracking-[0.22em] text-[#C58A48]">
                      0{idx + 1}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight size={22} className="text-[#C58A48]" />
                </motion.button>
              ))}
            </nav>
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#F5E9D5]/50">
              <span>Small Batch · Single Origin</span>
              <span>Est. In Craft</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

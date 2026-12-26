'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function IntroCurtain() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setShow(false), reduced ? 250 : 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#120705] text-[#F5E9D5] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(197,138,72,0.14),transparent_58%)]" />
          <motion.div
            className="relative flex flex-col items-center gap-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.35 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#C58A48] to-transparent" />
            <div className="font-serif text-4xl sm:text-5xl tracking-[0.26em] font-normal">
              CHOCO<span className="text-[#C58A48] italic">LATÉ</span>
            </div>
            <div className="text-[10px] tracking-[0.42em] uppercase text-[#C58A48]/80">
              Haute Chocolaterie
            </div>
            <motion.div
              className="mt-3 h-[1px] w-36 bg-[#F5E9D5]/15 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="h-full bg-[#C58A48]"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

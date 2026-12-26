'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.35 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, input, [role="button"]');

      if (cursorTarget) {
        setLabel(cursorTarget.getAttribute('data-cursor'));
        setHovering(true);
      } else if (interactive) {
        setLabel(null);
        setHovering(true);
      } else {
        setLabel(null);
        setHovering(false);
      }
    };

    const handleDown = () => setClicking(true);
    const handleUp = () => setClicking(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: label ? 84 : hovering ? 46 : 12,
        height: label ? 84 : hovering ? 46 : 12,
        scale: clicking ? 0.85 : 1,
        backgroundColor: label
          ? 'rgba(245, 233, 213, 0.96)'
          : hovering
          ? 'rgba(197, 138, 72, 0.15)'
          : 'rgba(245, 233, 213, 0.95)',
        borderWidth: hovering && !label ? 1.5 : 0,
        borderColor: 'rgba(245, 233, 213, 0.9)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {label && (
        <span className="text-[9px] font-semibold tracking-[0.2em] uppercase text-[#160A07] whitespace-nowrap">
          {label}
        </span>
      )}
    </motion.div>
  );
}

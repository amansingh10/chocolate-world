'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { STORY_SCENES, type StoryScene } from '../data/chocolateData';

gsap.registerPlugin(ScrollTrigger);

function SceneParticles({ kind }: { kind: 'dust' | 'ember' | 'droplets' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = kind === 'ember' ? 42 : 28;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: kind === 'ember' ? 1.2 + Math.random() * 2.2 : 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * (kind === 'ember' ? 0.55 : 0.25),
      vy:
        kind === 'ember'
          ? -(0.45 + Math.random() * 1.05)
          : kind === 'droplets'
          ? 0.2 + Math.random() * 0.45
          : -(0.12 + Math.random() * 0.28),
      alpha: 0.2 + Math.random() * 0.55,
    }));

    const color =
      kind === 'ember'
        ? '235, 132, 58'
        : kind === 'droplets'
        ? '197, 138, 72'
        : '245, 225, 190';

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [kind]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full opacity-75"
    />
  );
}

const MOOD_OVERLAYS: Record<StoryScene['mood'], string> = {
  obsidian: 'radial-gradient(circle at 72% 48%, rgba(197,138,72,0.14), transparent 55%)',
  grove: 'radial-gradient(circle at 30% 60%, rgba(110,72,32,0.22), transparent 58%)',
  sun: 'radial-gradient(circle at 68% 35%, rgba(212,155,82,0.20), transparent 55%)',
  ember: 'radial-gradient(circle at 55% 65%, rgba(224,104,42,0.26), transparent 60%)',
  stone: 'radial-gradient(circle at 50% 50%, rgba(102,48,26,0.24), transparent 58%)',
  silk: 'radial-gradient(circle at 70% 42%, rgba(197,138,72,0.22), transparent 54%)',
  gold: 'radial-gradient(circle at 50% 48%, rgba(235,186,102,0.22), transparent 52%)',
};

export default function ScrollStorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.story-scene-panel');

      panels.forEach((panel, idx) => {
        const bg = panel.querySelector('.scene-bg-media');
        const revealEls = panel.querySelectorAll('.scene-reveal');
        const numberEl = panel.querySelector('.scene-bg-number');

        if (bg) {
          gsap.fromTo(
            bg,
            { scale: 1.18, yPercent: -8 },
            {
              scale: 1.0,
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }

        if (numberEl) {
          gsap.fromTo(
            numberEl,
            { yPercent: 25, opacity: 0.04 },
            {
              yPercent: -25,
              opacity: 0.11,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        gsap.fromTo(
          revealEls,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 66%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        ScrollTrigger.create({
          trigger: panel,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const jumpToScene = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="story"
      ref={containerRef}
      aria-label="Bean to bar cinematic storytelling"
      className="relative bg-[#160A07] text-[#F5E9D5]"
    >
      {/* Floating Side Chapter Progress Rail (Desktop) */}
      <div className="pointer-events-none fixed right-6 top-1/2 z-[55] hidden -translate-y-1/2 xl:flex flex-col items-end gap-3.5 opacity-90">
        {STORY_SCENES.map((scene, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => jumpToScene(scene.id)}
              aria-label={`Jump to ${scene.chapter}`}
              className="pointer-events-auto group flex items-center gap-3 cursor-pointer"
            >
              <span
                className={`text-[9px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  isCurrent
                    ? 'opacity-100 text-[#C58A48]'
                    : 'opacity-0 translate-x-2 group-hover:opacity-75 group-hover:translate-x-0 text-[#F5E9D5]'
                }`}
              >
                {scene.number}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isCurrent
                    ? 'w-8 bg-[#C58A48]'
                    : 'w-3 bg-[#F5E9D5]/25 group-hover:w-5 group-hover:bg-[#F5E9D5]/60'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Seven Connected Full-Screen Cinematic Scenes */}
      {STORY_SCENES.map((scene, idx) => {
        const alignRight = idx % 2 === 1;
        return (
          <article
            id={scene.id}
            key={scene.id}
            className="story-scene-panel relative flex min-h-screen w-full items-center overflow-hidden py-28 sm:py-36"
          >
            {/* Full-bleed Parallax Image */}
            <div className="scene-bg-media absolute inset-0 z-0 will-change-transform">
              <img
                src={scene.image}
                alt={scene.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Atmospheric Mood Light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{ background: MOOD_OVERLAYS[scene.mood] }}
            />

            {/* Seamless Cinematic Edge Dissolves */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-[2] ${
                alignRight
                  ? 'bg-gradient-to-l from-[#160A07]/94 via-[#160A07]/64 to-[#160A07]/22'
                  : 'bg-gradient-to-r from-[#160A07]/94 via-[#160A07]/64 to-[#160A07]/22'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-40 bg-gradient-to-b from-[#160A07] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-[#160A07] to-transparent"
            />

            {/* Optional Atmospheric Particles */}
            {scene.hasParticles && <SceneParticles kind={scene.hasParticles} />}

            {/* Giant Background Parallax Scene Index */}
            <div
              aria-hidden="true"
              className={`scene-bg-number pointer-events-none absolute z-[2] select-none font-serif text-[clamp(12rem,28vw,24rem)] leading-none text-[#F5E9D5] opacity-[0.06] ${
                alignRight ? 'left-4 sm:left-12' : 'right-4 sm:right-12'
              } top-1/2 -translate-y-1/2`}
            >
              {scene.number}
            </div>

            {/* Editorial Content */}
            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
              <div
                className={`max-w-xl ${alignRight ? 'ml-auto text-left md:text-right' : 'mr-auto'}`}
              >
                <div
                  className={`scene-reveal mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-[#C58A48] ${
                    alignRight ? 'md:justify-end' : ''
                  }`}
                >
                  <span className="h-px w-8 bg-[#C58A48]" />
                  <span>{scene.eyebrow}</span>
                </div>

                <h2 className="scene-reveal font-serif text-[clamp(3rem,6.4vw,5.6rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#F5E9D5]">
                  {scene.title}{' '}
                  <em className="text-[#C58A48] font-normal">{scene.accentWord}</em>
                </h2>

                <p className="scene-reveal mt-7 text-sm sm:text-base leading-[1.9] text-[#F5E9D5]/78">
                  {scene.body}
                </p>

                {/* Fact Callout */}
                <div
                  className={`scene-reveal mt-8 flex items-start gap-3 border-[#C58A48]/50 ${
                    alignRight
                      ? 'border-l md:border-l-0 md:border-r pl-4 md:pl-0 md:pr-4 md:flex-row-reverse'
                      : 'border-l pl-4'
                  }`}
                >
                  <Sparkles size={14} className="mt-1 shrink-0 text-[#C58A48]" />
                  <p className="font-serif italic text-sm sm:text-[15px] text-[#E6CFAF]">
                    {scene.fact}
                  </p>
                </div>

                {/* Metric & Chapter Footer */}
                <div
                  className={`scene-reveal mt-10 inline-flex items-center gap-8 border-t border-[#F5E9D5]/15 pt-5 ${
                    alignRight ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.28em] text-[#F5E9D5]/50">
                      {scene.metricLabel}
                    </span>
                    <span className="mt-1 block font-serif text-3xl text-[#C58A48]">
                      {scene.metricValue}
                    </span>
                  </div>
                  <div className="h-9 w-px bg-[#F5E9D5]/15" />
                  <div className="text-[10px] uppercase tracking-[0.26em] text-[#F5E9D5]/55">
                    Scene {scene.number} / 07
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

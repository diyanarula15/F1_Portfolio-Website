import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const photos = [
  {
    fig: 'Fig. 01',
    title: 'Scuderia Ferrari & Motorsport',
    caption:
      'Unapologetic Tifosi. Drawn to pit-wall strategy, tire degradation telemetry, and timeless Italian aerodynamic design.',
    image: '/assets/hobby-f1.jpg',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/11]',
  },
  {
    fig: 'Fig. 02',
    title: 'Painting',
    caption:
      'Digital and canvas studies — finding quiet equilibrium between structure, color, and texture.',
    image: '/assets/hobby-painting.jpg',
    span: 'lg:col-span-3',
    aspect: 'aspect-[4/5]',
  },
  {
    fig: 'Fig. 03',
    title: 'Basketball',
    caption:
      'Point guard — floor vision, spacing, and reading the geometry of a play half a second early.',
    image: '/assets/hobby-basketball.jpg',
    span: 'lg:col-span-3',
    aspect: 'aspect-[4/5]',
  },
];

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const BeyondScreen: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 45%'],
  });
  const monzaLength = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="beyond"
      ref={sectionRef}
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28"
    >
      <SectionHeader
        index="05"
        label="Beyond the Screen"
        title="What shapes the eye"
        italicWord="outside the editor."
      />

      {/* Tasteful Ferrari Nod: Scroll-Drawn Minimalist Monza Circuit Hairline */}
      <div className="mb-14 lg:mb-16 pb-10 border-b border-ink/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-rosso mb-2">
            Forza Ferrari · Inspiration
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-ink-secondary">
            Much of how I think about software comes from Formula 1 and Maranello — shaving
            milliseconds without sacrificing poise, designing for clarity under pressure, and
            respecting craft at every millimeter.
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col items-start lg:items-end">
          <svg
            viewBox="0 0 420 120"
            className="w-full max-w-[420px] h-auto overflow-visible"
            aria-label="Minimalist Autodromo Nazionale Monza circuit silhouette"
          >
            {/* Subtle base contour */}
            <path
              d="M 42 92 L 298 92 C 335 92 358 84 366 64 C 374 44 352 24 316 26 L 236 30 C 216 31 206 44 188 46 L 138 48 C 118 48 112 28 92 28 C 66 28 42 46 34 68 C 28 84 32 92 42 92 Z"
              fill="none"
              stroke="rgba(20,18,17,0.12)"
              strokeWidth="1.5"
            />
            {/* Scroll-drawn Rosso Maranello racing trace */}
            <motion.path
              d="M 42 92 L 298 92 C 335 92 358 84 366 64 C 374 44 352 24 316 26 L 236 30 C 216 31 206 44 188 46 L 138 48 C 118 48 112 28 92 28 C 66 28 42 46 34 68 C 28 84 32 92 42 92 Z"
              fill="none"
              stroke="#b8232e"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: monzaLength }}
            />
          </svg>
          <span className="mt-2 font-mono text-[11px] text-ink-muted tracking-[0.1em]">
            AUTODROMO NAZIONALE MONZA · 5.793 KM
          </span>
        </div>
      </div>

      {/* Magazine Editorial Photography Grid (Clean natural photos, captions underneath) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {photos.map((item, idx) => (
          <motion.figure
            key={item.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: idx * 0.08, ease: easeOutExpo }}
            className={`${item.span} group`}
          >
            <div className={`overflow-hidden bg-linen ${item.aspect} w-full`}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-4 space-y-1.5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-[1.65rem] leading-tight text-ink">
                  {item.title}
                </h3>
                <span className="font-mono text-[11px] text-ink-muted shrink-0">{item.fig}</span>
              </div>
              <p className="text-[14px] sm:text-[15px] leading-[1.6] text-ink-secondary">
                {item.caption}
              </p>
            </figcaption>
          </motion.figure>
        ))}

        {/* Editorial Reading Feature Row */}
        <motion.figure
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: easeOutExpo }}
          className="lg:col-span-12 pt-10 mt-2 border-t border-ink/12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center group"
        >
          <div className="lg:col-span-5 overflow-hidden bg-linen aspect-[16/10]">
            <img
              src="/assets/hobby-reading.jpg"
              alt="Reading and notebooks"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <figcaption className="lg:col-span-7 space-y-3">
            <span className="font-mono text-[11px] text-ink-muted tracking-[0.12em]">
              FIG. 04 · READING &amp; NOTEBOOKS
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-ink">
              Collecting quieter ways of seeing.
            </h3>
            <p className="text-[16px] sm:text-[17px] leading-[1.68] text-ink-secondary max-w-xl">
              Between science fiction worlds, distributed systems papers, and print design
              monographs, reading is where most of my favorite product ideas quietly start.
            </p>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

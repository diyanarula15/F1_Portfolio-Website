import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

const navLinks = [
  { id: 'work', label: 'Starting Grid' },
  { id: 'experience', label: 'Track Record' },
  { id: 'recognition', label: 'Podiums' },
  { id: 'about', label: 'Chassis' },
  { id: 'contact', label: 'Pit Wall' },
];

const sectorLabels: Record<string, string> = {
  hero: 'S0 · GRID',
  work: 'S1 · STARTING GRID',
  experience: 'S2 · TRACK RECORD',
  recognition: 'S3 · PODIUMS',
  about: 'S4 · CHASSIS',
  beyond: 'S5 · MONZA',
  contact: 'S6 · PIT WALL',
};

export const Navbar: React.FC = () => {
  const [active, setActive] = useState('hero');
  const [rawSection, setRawSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids = ['hero', 'work', 'experience', 'recognition', 'about', 'beyond', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRawSection(entry.target.id);
            setActive(entry.target.id === 'beyond' ? 'about' : entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-bone border-b border-ink/10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 h-16 flex items-center justify-between gap-6">
        {/* Bespoke Editorial Wordmark + Subtle No. 15 Monogram */}
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="inline-flex items-baseline gap-2.5 text-left group cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-rosso self-center transition-transform duration-300 group-hover:scale-125" />
          <span className="font-sans text-[15px] font-medium tracking-[-0.02em] text-ink">
            Diya Narula
          </span>
          <span className="font-mono text-[10px] text-rosso font-medium tracking-[0.08em]">
            NO.15
          </span>
        </button>

        {/* Inline Editorial Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative py-1 text-[13px] tracking-[-0.01em] transition-colors cursor-pointer ${
                  isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-rosso"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Quiet Live Sector Indicator + Direct Email */}
        <div className="flex items-center gap-5">
          <span className="hidden xl:inline-block font-mono text-[11px] tracking-[0.12em] text-ink-muted">
            {sectorLabels[rawSection] || 'S0 · GRID'}
          </span>
          <a
            href="mailto:naruladiya15@gmail.com"
            className="editorial-link text-[13px] font-medium text-ink hover:text-rosso transition-colors"
          >
            <span>Email</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Whisper-Thin Rosso Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-rosso pointer-events-none"
      />
    </header>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import { DNLogo } from './DNLogo';

const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Track Record' },
  { id: 'desk', label: 'Desk' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [active, setActive] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids = ['hero', 'work', 'experience', 'desk', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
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
        {/* Playful DN Monogram + Clean Wordmark */}
        <div className="inline-flex items-center gap-3">
          <DNLogo onActivate={() => scrollToSection('hero')} />
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="font-sans text-[15px] font-medium tracking-[-0.02em] text-ink hover:text-rosso transition-colors cursor-pointer"
          >
            Diya Narula
          </button>
        </div>

        {/* Streamlined Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative py-1 text-[13.5px] tracking-[-0.01em] transition-colors cursor-pointer ${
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

        {/* Direct Email CTA */}
        <a
          href="mailto:naruladiya15@gmail.com"
          className="editorial-link text-[13.5px] font-medium text-ink hover:text-rosso transition-colors"
        >
          <span>Say hi</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Whisper-Thin Rosso Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-rosso pointer-events-none"
      />
    </header>
  );
};

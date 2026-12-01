import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Camera,
  Compass,
  FlaskConical,
  Globe,
  Medal,
  Trophy,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import { MonzaAsciiStage } from './MonzaAsciiStage';

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

const marqueeItems: { Icon: LucideIcon; label: string }[] = [
  { Icon: FlaskConical, label: 'Hitachi · Multimodal AI (NeurIPS)' },
  { Icon: Trophy, label: 'P1 / 44,000+ · Booking Holdings HackCellence' },
  { Icon: Award, label: 'P1 / 9,000+ · Goldman Sachs India' },
  { Icon: Medal, label: 'P2 / 56,264 · Myntra WeForShe' },
  { Icon: Globe, label: 'Top 100 / 85K+ · Google Solution Challenge' },
  { Icon: Zap, label: 'Codeforces Expert · 1734' },
  { Icon: Compass, label: 'CS & Design · IIIT Delhi' },
];

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-7 sm:pt-9 lg:pt-10 pb-8 lg:pb-10"
    >
      {/* Side-by-Side Hero: Crisp Minimal Headline (Left) + Sculpted Monza ASCII Window (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-linen/90 border border-ink/10 font-mono text-[11px] tracking-[0.08em] text-ink-secondary mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rosso animate-pulse" />
            <span>CS &amp; DESIGN · IIIT DELHI · HITACHI AI</span>
          </motion.div>

          <h1 className="font-serif text-[3.25rem] sm:text-[4.45rem] lg:text-[4.9rem] xl:text-[5.5rem] leading-[0.93] tracking-[-0.025em] text-ink">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.05, ease: easeOutExpo }}
                className="block"
              >
                Building systems
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.13, ease: easeOutExpo }}
                className="block"
              >
                that think,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.21, ease: easeOutExpo }}
                className="block italic text-rosso"
              >
                interfaces that breathe.
              </motion.span>
            </span>
          </h1>

          {/* Tight 1-line punchy intro */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: easeOutExpo }}
            className="mt-5 sm:mt-6 text-[17px] sm:text-[18.5px] leading-[1.55] text-ink-secondary max-w-[30rem]"
          >
            <span className="text-ink font-medium">Diya Narula</span>, engineering fast AI systems
            &amp; playful, calm products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: easeOutExpo }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-6"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('work')}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ink hover:bg-rosso text-ivory text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300 cursor-pointer"
            >
              <span>Explore work</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.button>

            <button
              type="button"
              onClick={() => scrollToSection('desk')}
              className="editorial-link text-[15px] font-medium text-ink hover:text-rosso transition-colors cursor-pointer"
            >
              <span>Play with my desk</span>
              <Camera className="w-4 h-4" />
            </button>

            <a
              href="https://github.com/diyanarula15"
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-[14.5px] text-ink-muted hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Sculpted Architectural Monza Observation Window */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: easeOutExpo }}
          className="lg:col-span-6"
        >
          <MonzaAsciiStage />
        </motion.div>
      </div>

      {/* Smooth Infinite Kinetic Proof Marquee (GPU-only CSS, pauses on hover) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="mt-9 lg:mt-11 pt-5 border-t border-ink/12 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 z-10 bg-gradient-to-r from-bone to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 z-10 bg-gradient-to-l from-bone to-transparent"
        />

        <div className="marquee-track flex items-center gap-4">
          {[...marqueeItems, ...marqueeItems].map(({ Icon, label }, i) => (
            <span
              key={`${label}-${i}`}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper border border-ink/10 text-[13px] text-ink-secondary whitespace-nowrap shadow-[0_1px_2px_rgba(24,22,20,0.04)]"
            >
              <Icon aria-hidden="true" className="w-3.5 h-3.5 text-rosso shrink-0" strokeWidth={1.9} />
              <span className="font-medium text-ink">{label}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

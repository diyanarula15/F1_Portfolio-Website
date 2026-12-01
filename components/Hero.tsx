import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import { MonzaAsciiStage } from './MonzaAsciiStage';

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroHighlights = [
  { figure: 'Hitachi', detail: 'Multimodal AI Research (NeurIPS)' },
  { figure: 'P1 · 44,000+', detail: 'HackCellence · Booking Holdings' },
  { figure: 'P1 · 9,000+', detail: 'Goldman Sachs India Hackathon' },
  { figure: 'Top 100 · 85K+', detail: 'Google Solution Challenge 2026' },
];

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-7 sm:pt-9 lg:pt-11 pb-10 lg:pb-14"
    >
      {/* Side-by-Side 12-Column Editorial Spread: Left 6 cols Typography / Right 6 cols Living ASCII Art-Code Plate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT HALF: Calm Warm-Bone Typography, Story & Unboxed Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-6 sm:mb-7"
          >
            <span className="inline-flex items-center gap-1.5 text-rosso font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rosso" />
              NO. 15 · SCUDERIA ATELIER
            </span>
            <span aria-hidden="true" className="text-ink/25">
              /
            </span>
            <span className="text-ink font-medium">Design &amp; Systems Engineer</span>
            <span aria-hidden="true" className="hidden sm:inline text-ink/25">
              /
            </span>
            <span className="hidden sm:inline">IIIT Delhi</span>
          </motion.div>

          <h1 className="font-serif text-[3.15rem] sm:text-[4.35rem] lg:text-[4.75rem] xl:text-[5.35rem] leading-[0.94] tracking-[-0.025em] text-ink">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.06, ease: easeOutExpo }}
                className="block"
              >
                Building systems
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.14, ease: easeOutExpo }}
                className="block"
              >
                that think,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.22, ease: easeOutExpo }}
                className="block italic text-rosso"
              >
                interfaces that breathe.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: easeOutExpo }}
            className="mt-6 sm:mt-7 text-[17px] sm:text-[19px] leading-[1.62] text-ink-secondary max-w-[33rem]"
          >
            I&apos;m <span className="text-ink font-medium">Diya Narula</span> — Multimodal AI
            Research Intern at <span className="text-ink font-medium">Hitachi</span> and product
            designer. I work across PyTorch models, sub-50&thinsp;ms APIs, and calm, high-trust
            interfaces that feel effortless to use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: easeOutExpo }}
            className="mt-8 sm:mt-9 flex flex-wrap items-center gap-6 sm:gap-7"
          >
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ink hover:bg-rosso text-ivory text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300 cursor-pointer"
            >
              <span>Selected work</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="editorial-link text-[15px] font-medium text-ink hover:text-rosso transition-colors cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="https://github.com/diyanarula15"
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-[15px] text-ink-muted hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* RIGHT HALF: Luminous Generative ASCII Ferrari SF-26 + Live-Synced Python Specimen Plate */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: easeOutExpo }}
          className="lg:col-span-6"
        >
          <MonzaAsciiStage />
        </motion.div>
      </div>

      {/* Bottom Swiss Rule Proof Strip — Pure Unboxed Typography */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.48, ease: easeOutExpo }}
        className="mt-9 lg:mt-11 pt-6 border-t border-ink/12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
      >
        {heroHighlights.map((item) => (
          <div key={item.figure} className="space-y-1">
            <div className="font-serif text-[1.75rem] sm:text-[2.05rem] leading-none text-ink tracking-[-0.015em]">
              {item.figure}
            </div>
            <div className="text-[13px] text-ink-muted leading-snug">{item.detail}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { DNLogo } from './DNLogo';
import { scrollToSection } from '../utils/scroll';

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText('naruladiya15@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer id="contact" className="relative z-10 w-full bg-ink text-ivory mt-10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-24 lg:pt-20 lg:pb-24">
        {/* Top Row: Index + Live New Delhi Clock */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-ivory/15 text-[13px]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-rosso">04</span>
            <span className="uppercase tracking-[0.16em] text-stone text-[12px]">
              Pit Wall · Say Hi
            </span>
          </div>
          <div className="flex items-center gap-2.5 font-mono text-[12px] text-stone">
            <span className="w-1.5 h-1.5 rounded-full bg-rosso" />
            <span>New Delhi, India</span>
            {istTime && (
              <>
                <span aria-hidden="true" className="text-ivory/25">
                  ·
                </span>
                <span className="tabular-nums">{istTime}</span>
              </>
            )}
          </div>
        </div>

        {/* Punchy Editorial Closing Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeOutExpo }}
          className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[2.9rem] sm:text-[4.2rem] lg:text-[5.2rem] leading-[0.95] tracking-[-0.02em] text-ivory">
              Let&apos;s build something{' '}
              <span className="italic text-[#e0525d]">worth remembering.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <a
              href="mailto:naruladiya15@gmail.com"
              className="editorial-link font-serif text-2xl sm:text-3xl text-ivory hover:text-[#e0525d] transition-colors break-all"
            >
              naruladiya15@gmail.com
            </a>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-ivory/20 hover:border-ivory/50 text-[13px] text-ivory/90 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href="tel:+918287347923"
                className="font-mono text-[13px] text-stone hover:text-ivory transition-colors"
              >
                +91 82873 47923
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Hairline Links & DN Mark */}
        <div className="pt-7 border-t border-ivory/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-[13px]">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/diyanarula15"
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-ivory/90 hover:text-ivory transition-colors"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/diya-narula-54087b2a5/"
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-ivory/90 hover:text-ivory transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://codeforces.com/profile/Diya_N15"
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-ivory/90 hover:text-ivory transition-colors"
            >
              Codeforces <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="inline-flex items-center gap-3 font-mono text-[12px] text-stone">
            <DNLogo inverted size="sm" onActivate={() => scrollToSection('hero')} />
            <span>© {new Date().getFullYear()} Diya Narula</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

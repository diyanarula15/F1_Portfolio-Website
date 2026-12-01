import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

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
    <footer
      id="contact"
      className="relative z-10 w-full bg-ink text-ivory mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-24 pb-12 lg:pt-32 lg:pb-16">
        {/* Top Row: Index + Live Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-10 border-b border-ivory/15 text-[13px]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-rosso">06</span>
            <span className="uppercase tracking-[0.16em] text-stone text-[12px]">
              Pit Wall · Contact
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

        {/* Monumental Editorial Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end"
        >
          <div className="lg:col-span-8">
            <h2 className="font-serif text-[3.1rem] sm:text-[4.6rem] lg:text-[5.8rem] leading-[0.95] tracking-[-0.02em] text-ivory">
              Let&apos;s build something{' '}
              <span className="italic text-[#e0525d]">worth remembering.</span>
            </h2>
            <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-stone max-w-xl">
              Open to software engineering, applied AI research, and design-engineering roles &amp;
              collaborations. Always happy to talk systems, craft, or Ferrari race strategy.
            </p>
          </div>

          {/* Direct Email & Copy */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <a
              href="mailto:naruladiya15@gmail.com"
              className="editorial-link font-serif text-2xl sm:text-3xl text-ivory hover:text-[#e0525d] transition-colors break-all"
            >
              naruladiya15@gmail.com
            </a>

            <div className="flex items-center gap-4">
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
                    <span>Radio check · Copy</span>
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

        {/* Bottom Hairline Links & Colophon */}
        <div className="pt-8 border-t border-ivory/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-[13px]">
          <div className="flex flex-wrap items-center gap-7">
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
              Codeforces (Diya_N15) <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="font-mono text-[12px] text-stone">
            © {new Date().getFullYear()} Diya Narula · Forza Ferrari · New Delhi
          </div>
        </div>
      </div>
    </footer>
  );
};

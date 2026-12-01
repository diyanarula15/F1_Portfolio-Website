import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const honors = [
  {
    rank: 'P1 · 44,000+',
    title: 'HackCellence (Booking Holdings)',
    year: '2026',
    detail: 'National winner across 3 rounds; built Wanderline.',
  },
  {
    rank: 'P1 · 9,000+',
    title: 'Goldman Sachs India Hackathon',
    year: '2025',
    detail: 'Ranked 1st nationwide in the Computer Science track.',
  },
  {
    rank: 'P2 · 56,264',
    title: "Myntra's WeForShe Hackerramp",
    year: '2025',
    detail: 'National runner-up across multi-stage competing teams.',
  },
  {
    rank: 'Top 100 · 85K+',
    title: 'Google Solution Challenge',
    year: '2026',
    detail: 'Global finalist tier among 85,000+ participants worldwide.',
  },
  {
    rank: 'P1 · 6,700+',
    title: 'Witch Hunt Hackathon',
    year: '2026',
    detail: 'First place in Smart Cities with Nadi-Nagar.',
  },
  {
    rank: '1734 · Expert',
    title: 'Codeforces & IIWCPC Prelims',
    year: '2025',
    detail: 'Codeforces Expert (handle Diya_N15) and 1st at IIWCPC Prelims.',
  },
  {
    rank: 'P1 · Top 10',
    title: 'Belden InnovateX & WiSE Scholar',
    year: '2025–26',
    detail: 'Winner for fault-tolerant architecture; Top 10 of 20,000+ WiSE Scholars.',
  },
];

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Recognition: React.FC = () => {
  return (
    <section
      id="recognition"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28"
    >
      <SectionHeader
        index="03"
        label="Podiums & Honors"
        title="Tested under"
        italicWord="national & global pressure."
      />

      <div className="border-t border-b border-ink/15 divide-y divide-ink/10">
        {honors.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.04, ease: easeOutExpo }}
            className="py-5 sm:py-6 px-2 -mx-2 hover:bg-linen/55 transition-colors duration-200 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
          >
            {/* Cols 1-3: Standout Placement Metric */}
            <div className="md:col-span-3 font-serif text-2xl sm:text-[1.95rem] leading-none text-rosso">
              {item.rank}
            </div>

            {/* Cols 4-7: Award Name + Year */}
            <div className="md:col-span-4 flex items-baseline gap-3">
              <h3 className="text-[17px] sm:text-[18px] font-medium text-ink tracking-[-0.01em]">
                {item.title}
              </h3>
              <span className="font-mono text-[12px] text-ink-muted shrink-0">{item.year}</span>
            </div>

            {/* Cols 8-12: Context */}
            <p className="md:col-span-5 text-[15px] text-ink-secondary leading-relaxed">
              {item.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

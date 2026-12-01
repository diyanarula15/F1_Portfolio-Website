import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Award,
  Crown,
  FlaskConical,
  Globe,
  Medal,
  TrainFront,
  Trophy,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface Stint {
  id: string;
  tag: string;
  Icon: LucideIcon;
  company: string;
  role: string;
  period: string;
  highlight: string;
  bullets: string[];
  stack: string[];
}

const stints: Stint[] = [
  {
    id: 'hitachi',
    tag: 'STINT 01',
    Icon: FlaskConical,
    company: 'Hitachi',
    role: 'Multimodal AI Research Intern',
    period: 'May - Oct 2026',
    highlight: 'NeurIPS Track',
    bullets: [
      'Co-authored multimodal workflow automation research for NeurIPS.',
      'Modeled execution steps as PyTorch MDPs, beating topological baselines.',
      'Built reproducible IMPACT & VirtualHome benchmarking pipelines.',
    ],
    stack: ['Python', 'PyTorch', 'MDPs', 'Benchmarks'],
  },
  {
    id: 'cris',
    tag: 'STINT 02',
    Icon: TrainFront,
    company: 'CRIS · Indian Railways',
    role: 'Software Engineer Intern',
    period: 'Dec 2023 - Jan 2024',
    highlight: '1,100+ Users',
    bullets: [
      'Shipped production Django enterprise tracker for 1,100+ active users.',
      'Optimized PostgreSQL schemas, queries, and REST unit-test coverage.',
      'Enforced strict Role-Based Access Control (RBAC) across modules.',
    ],
    stack: ['Django', 'PostgreSQL', 'REST', 'RBAC'],
  },
];

interface TrophyItem {
  Icon: LucideIcon;
  rank: string;
  event: string;
  year: string;
  note: string;
}

const trophies: TrophyItem[] = [
  {
    Icon: Trophy,
    rank: 'P1 · 44,000+',
    event: 'Booking Holdings HackCellence',
    year: '2026',
    note: 'National winner · Wanderline',
  },
  {
    Icon: Award,
    rank: 'P1 · 9,000+',
    event: 'Goldman Sachs Hackathon',
    year: '2025',
    note: '1st nationwide · CS track',
  },
  {
    Icon: Medal,
    rank: 'P2 · 56,264',
    event: 'Myntra WeForShe',
    year: '2025',
    note: 'National runner-up · FitCheck',
  },
  {
    Icon: Globe,
    rank: 'Top 100 · 85K+',
    event: 'Google Solution Challenge',
    year: '2026',
    note: 'Global finalist tier',
  },
  {
    Icon: Zap,
    rank: '1734 · Expert',
    event: 'Codeforces & IIWCPC',
    year: '2025',
    note: 'Handle Diya_N15 · 1st Prelims',
  },
  {
    Icon: Crown,
    rank: 'P1 · Top 10',
    event: 'Belden, Witch Hunt & WiSE',
    year: '2025-26',
    note: 'P1 of 6.7K+ · Top 10 / 20K WiSE',
  },
];

const TiltTrophyCard: React.FC<{ item: TrophyItem; idx: number }> = ({ item, idx }) => {
  const Icon = item.Icon;
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 260, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 260, damping: 20 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(-py * 12);
    ry.set(px * 12);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group rounded-[20px] bg-paper border border-ink/12 hover:border-rosso/45 p-5 shadow-[0_8px_24px_-16px_rgba(24,22,20,0.2)] transition-colors duration-200 flex flex-col justify-between gap-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          aria-hidden="true"
          className="w-9 h-9 rounded-xl bg-linen/90 border border-ink/10 flex items-center justify-center text-ink group-hover:text-rosso transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6"
        >
          <Icon className="w-[17px] h-[17px]" strokeWidth={1.85} />
        </span>
        <span className="font-mono text-[10.5px] text-ink-muted">{item.year}</span>
      </div>

      <div>
        <div className="font-serif text-[1.75rem] leading-none text-rosso tracking-[-0.015em]">
          {item.rank}
        </div>
        <h4 className="mt-1.5 text-[14.5px] font-medium text-ink leading-snug">
          {item.event}
        </h4>
        <p className="mt-0.5 text-[12.5px] text-ink-muted">{item.note}</p>
      </div>
    </motion.div>
  );
};

export const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState(stints[0].id);
  const current = stints.find((s) => s.id === activeId) ?? stints[0];

  return (
    <section
      id="experience"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24 border-t border-ink/10"
    >
      {/* Compact Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-2">
            <span className="text-rosso font-medium">02</span>
            <span>/</span>
            <span>Track Record &amp; Podiums</span>
          </div>
          <h2 className="font-serif text-[2.4rem] sm:text-[3.2rem] leading-[0.98] tracking-[-0.02em] text-ink">
            Where I&apos;ve <span className="italic text-rosso">shipped &amp; won.</span>
          </h2>
        </div>
      </div>

      {/* 12-Col Bento Split: Left 5 cols Interactive Stint Card / Right 7 cols 3D-Tilt Trophy Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* LEFT: Interactive Stint Switcher */}
        <div className="lg:col-span-5 rounded-[26px] bg-ink text-ivory p-6 sm:p-7 flex flex-col justify-between shadow-[0_22px_50px_-24px_rgba(24,22,20,0.4)]">
          <div>
            {/* Pill Switcher */}
            <div className="inline-flex items-center p-1 rounded-full bg-white/10 mb-6">
              {stints.map((s) => {
                const StintIcon = s.Icon;
                const active = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    className={`relative px-4 py-1.5 rounded-full text-[12.5px] transition-colors cursor-pointer ${
                      active ? 'text-ink font-medium' : 'text-stone hover:text-ivory'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="stintActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-ivory"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <StintIcon aria-hidden="true" className="w-3.5 h-3.5" strokeWidth={1.9} />
                      {s.company.split(' · ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-stone mb-2">
                  <span>
                    {current.tag} · {current.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-rosso/25 text-[#f28a92] font-medium">
                    {current.highlight}
                  </span>
                </div>

                <h3 className="font-serif text-[2.2rem] leading-tight text-ivory">
                  {current.company}
                </h3>
                <p className="text-[14.5px] text-[#e6bd56] font-medium mt-0.5">
                  {current.role}
                </p>

                <ul className="mt-5 space-y-3 text-[14px] leading-[1.55] text-ivory/85">
                  {current.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-rosso font-mono mt-0.5">
                        -
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap gap-2">
            {current.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-white/10 font-mono text-[11px] text-ivory/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT: 6 Interactive 3D-Tilt Podium Badges */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {trophies.map((item, idx) => (
            <TiltTrophyCard key={item.event} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

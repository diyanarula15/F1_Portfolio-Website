import React, { useMemo, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

interface FlagshipProject {
  index: string;
  title: string;
  recognition: string;
  summary: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  image: string;
  demoUrl?: string;
  githubUrl: string;
  darkFrame?: boolean;
}

interface ArchiveProject {
  id: number;
  title: string;
  domain: string;
  category: 'ai' | 'fullstack' | 'design';
  highlight: string;
  stack: string;
  year: string;
  image: string;
  githubUrl: string;
  demoUrl?: string;
}

const flagships: FlagshipProject[] = [
  {
    index: '01',
    title: 'Wanderline',
    recognition: 'Winner · HackCellence (Booking Holdings) · 44,000+ registrations',
    summary:
      'Multi-city holiday planner that turns a single plain-English sentence into a complete itinerary of flights, hotels, transfers, and attractions. Powered by a zero-LLM 7-field deterministic NLP parser and a 6-constraint FastAPI + SQLite optimizer with Delay Rescue and flexible-date search.',
    metrics: [
      { value: '0', label: 'LLM calls required' },
      { value: '7', label: 'Parsed trip fields' },
      { value: '6', label: 'Enforced constraints' },
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'SQLite'],
    image: '/assets/project-wanderline.jpg',
    demoUrl: 'https://frontend-plum-iota-p7zijte5gx.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Hackexcellence',
  },
  {
    index: '02',
    title: 'TrustRail',
    recognition: 'SEBI TechSprint 2026 · Financial Provenance',
    summary:
      'Full-stack market compliance verifier ingesting exchange filings and DLT SMS streams into maker-checker signing and a PostgreSQL-backed Merkle transparency log verified client-side in TypeScript with Ed25519 signatures and perceptual hashing over Redis.',
    metrics: [
      { value: '1.00', label: 'Precision & recall' },
      { value: '0', label: 'False positives' },
      { value: '48.6 ms', label: 'p95 verification' },
    ],
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    image: '/assets/project-trustrail.jpg',
    demoUrl: 'https://trust-rail.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Trust_Rail',
  },
  {
    index: '03',
    title: 'ASHA Sathi',
    recognition: 'Zero-API Edge AI · Rural Health Records & Claims',
    summary:
      'Offline-first Hindi & Hinglish voice application pairing a RAM-only FastAPI speech service (faster-whisper INT8, Silero VAD) with a deterministic TypeScript safety state machine, immutable ANM review revisions, and a 1.3 MB pure-TS 3-layer INT8 Mini-Transformer.',
    metrics: [
      { value: '<15 ms', label: 'On-device inference' },
      { value: '1.3 MB', label: 'INT8 transformer' },
      { value: '1,530', label: 'Automated tests' },
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Docker', 'Vitest'],
    image: '/assets/project-asha.jpg',
    demoUrl: 'https://asha-sathi.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/ASHA_Sathi',
    darkFrame: true,
  },
  {
    index: '04',
    title: 'Sentinel',
    recognition: 'Privacy-First Digital Banking Guardian · Web & Android',
    summary:
      'Next.js, FastAPI, and Kotlin Android platform classifying SMS, screenshots, and Hindi voice across 150 scam patterns with SSE payment-hold alerts, prompt-injection defense, zero stored data, and an IRR bisection loan decoder exposing “0% EMI” as true 5.8% APR.',
    metrics: [
      { value: '150', label: 'Scam patterns' },
      { value: '0 bytes', label: 'Retained user data' },
      { value: '4-tier', label: 'On-device fallback' },
    ],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'Kotlin', 'ONNX'],
    image: '/assets/project-sentinel.jpg',
    githubUrl: 'https://github.com/diyanarula15/SENTINEL',
    darkFrame: true,
  },
];

const archiveProjects: ArchiveProject[] = [
  {
    id: 1,
    title: 'Vintage Photo Booth',
    domain: 'Product Design & Creative Web',
    category: 'design',
    highlight: 'Mechanical camera UI with live film filters & strip export',
    stack: 'TypeScript · React · Canvas',
    year: '2025',
    image: '/assets/project-vintage.jpg',
    demoUrl: 'https://vintage-photo-booth.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Vintage-Photo-Booth',
  },
  {
    id: 2,
    title: 'Cart Recommendation AI',
    domain: 'Low-Latency RecSys',
    category: 'ai',
    highlight: 'CrossNet + Transformer live cart ranker at 25 ms latency',
    stack: 'Python · PyTorch · FastAPI',
    year: '2026',
    image: '/assets/project-cart-ai.jpg',
    demoUrl: 'https://cart-recommendation-ai-system.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Cart-Recommendation-AI-System',
  },
  {
    id: 3,
    title: 'X-RAY: 2026 F1 MGU-K',
    domain: 'Motorsport Telemetry',
    category: 'ai',
    highlight: 'Estimates rival 350 kW F1 hybrid battery SoC from speed traces',
    stack: 'Python · FastAPI · Physics',
    year: '2026',
    image: '/assets/project-xray.jpg',
    githubUrl: 'https://github.com/diyanarula15/X-RAY',
  },
  {
    id: 4,
    title: 'Nadi-Nagar',
    domain: '1st / 6,700+ Teams · Smart Cities',
    category: 'fullstack',
    highlight: 'Distributed ML urban road, acoustic pipe & LSTM flood forecasting',
    stack: 'TypeScript · React · Python',
    year: '2026',
    image: '/assets/project-nadinagar.jpg',
    githubUrl: 'https://github.com/diyanarula15/Nadi-Nagar',
  },
  {
    id: 5,
    title: 'Myntra FitCheck',
    domain: 'Runner-Up / 56,264 Teams',
    category: 'ai',
    highlight: 'AI body-shape outfit curation, virtual try-on & group rooms',
    stack: 'TypeScript · React · AWS',
    year: '2025',
    image: '/assets/project-1.jpg',
    githubUrl: 'https://github.com/diyanarula15/Myntra-Fit-Check',
  },
  {
    id: 6,
    title: 'Psychosomatic Triage',
    domain: 'Clinical NLP Research',
    category: 'ai',
    highlight: 'Interpretable ClinicalBERT & weak supervision on MIMIC-IV EMRs',
    stack: 'Python · PyTorch · ClinicalBERT',
    year: '2025',
    image: '/assets/project-12.jpg',
    githubUrl:
      'https://github.com/diyanarula15/Psychosomatic-Triage-from-EMRs-An-Interpretable-NLP-Framework-',
  },
  {
    id: 7,
    title: 'ProofPath',
    domain: 'Explainable FinTech',
    category: 'ai',
    highlight: 'Auditable white-box “reason receipts” for credit ML decisions',
    stack: 'TypeScript · Python · Postgres',
    year: '2025',
    image: '/assets/project-10.jpg',
    githubUrl: 'https://github.com/diyanarula15/Proof_Path',
  },
  {
    id: 8,
    title: 'Entropy: Living Defense',
    domain: 'Game Design',
    category: 'design',
    highlight: 'Conway’s Game of Life evolving cellular strategy game',
    stack: 'Java · Cellular Automata',
    year: '2025',
    image: '/assets/project-entropy.jpg',
    githubUrl: 'https://github.com/diyanarula15/Entropy-The-Living-Defens',
  },
  {
    id: 9,
    title: 'Vantage Knowledge Graph',
    domain: 'Multi-Agent Analytics',
    category: 'fullstack',
    highlight: 'Self-service dataset-to-Knowledge-Graph workspace + Slack',
    stack: 'JavaScript · Multi-Agent AI',
    year: '2026',
    image: '/assets/project-11.jpg',
    githubUrl: 'https://github.com/diyanarula15/Vantage',
  },
  {
    id: 10,
    title: 'KUSH Shell & TempStat',
    domain: 'Systems Programming',
    category: 'fullstack',
    highlight: 'POSIX Unix shell + 50M-row memory-mapped I/O aggregator in C',
    stack: 'C · Linux · POSIX · mmap',
    year: '2025',
    image: '/assets/project-9.jpg',
    githubUrl: 'https://github.com/diyanarula15/Kush',
  },
];

type ArchiveFilter = 'all' | 'ai' | 'fullstack' | 'design';

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Work: React.FC = () => {
  const [filter, setFilter] = useState<ArchiveFilter>('all');
  const [hoveredItem, setHoveredItem] = useState<ArchiveProject | null>(null);

  // Zero-rerender spring cursor tracking for the floating gallery preview
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const previewX = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.45 });
  const previewY = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.45 });

  const filteredArchive = useMemo(
    () =>
      filter === 'all'
        ? archiveProjects
        : archiveProjects.filter((p) => p.category === filter),
    [filter]
  );

  const handleArchiveMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    // Keep floating preview clear of the left title column and within right viewport edge
    const minLeft = Math.max(e.clientX + 40, window.innerWidth * 0.36);
    const clampedX = Math.min(minLeft, window.innerWidth - 320);
    pointerX.set(clampedX);
    pointerY.set(e.clientY - 105);
  };

  return (
    <section
      id="work"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28"
    >
      <SectionHeader
        index="01"
        label="Starting Grid · Selected Work"
        title="Engineered for pace,"
        italicWord="designed to feel effortless."
        description="Four front-row systems shipped in 2026 — spanning deterministic optimization, cryptographic market verification, offline voice AI, and privacy-first fintech."
      />

      {/* === FLAGSHIP EDITORIAL CASE-STUDY SPREADS (UNBOXED, RULE OF THIRDS) === */}
      <div className="divide-y divide-ink/12 border-t border-b border-ink/12">
        {flagships.map((project, idx) => {
          const reverseOnDesktop = idx % 2 === 1;
          return (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
              className="py-14 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* Visual Spread (7 columns — ~2/3 visual anchor) */}
              <div
                className={`lg:col-span-7 ${
                  reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <a
                  href={project.demoUrl || project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`group block overflow-hidden p-3 sm:p-5 transition-colors duration-500 ${
                    project.darkFrame
                      ? 'bg-[#1a1718] hover:bg-[#141211]'
                      : 'bg-linen hover:bg-[#e5dccd]'
                  }`}
                >
                  <div className="overflow-hidden aspect-[16/10] w-full">
                    <img
                      src={project.image}
                      alt={`${project.title} interface preview`}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </a>
              </div>

              {/* Editorial Narrative (5 columns — ~1/3 reading rail) */}
              <div
                className={`lg:col-span-5 flex flex-col justify-between ${
                  reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 text-[12px] mb-4">
                    <span className="font-mono text-ink font-medium">P{project.index} / 04</span>
                    <span aria-hidden="true" className="text-ink/20">
                      —
                    </span>
                    <span className="text-rosso font-medium tracking-[-0.01em]">
                      {project.recognition}
                    </span>
                  </div>

                  <h3 className="font-serif text-[2.65rem] sm:text-[3.35rem] leading-[0.98] tracking-[-0.02em] text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-ink-secondary">
                    {project.summary}
                  </p>

                  {/* Unboxed Architectural Metrics */}
                  <div className="mt-8 pt-6 border-t border-ink/12 grid grid-cols-3 gap-4">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-serif text-[1.75rem] sm:text-[2rem] leading-none text-ink">
                          {m.value}
                        </div>
                        <div className="mt-1.5 text-[12px] text-ink-muted leading-snug">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack & Editorial Inline Links */}
                <div className="mt-8 pt-6 border-t border-ink/12 flex flex-col gap-5">
                  <div className="font-mono text-[12px] text-ink-muted">
                    {project.stack.join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-7">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link text-[15px] font-medium text-ink hover:text-rosso transition-colors"
                      >
                        <span>View live demo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link text-[15px] text-ink-secondary hover:text-ink transition-colors"
                    >
                      <span>Source code</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* === INTERACTIVE SWISS ARCHIVE INDEX (NO GIANT CARD GRID) === */}
      <div className="mt-20 lg:mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink-muted mb-2">
              Extended Index
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-ink">
              More shipped builds &amp; <span className="italic">experiments</span>
            </h3>
          </div>

          {/* Understated Pirelli Tire-Compound Typographic Filter Tabs */}
          <div className="flex flex-wrap items-center gap-6 text-[13px]">
            {(
              [
                ['all', 'All Sessions', null],
                ['ai', 'Soft · AI & Research', 'bg-rosso'],
                ['fullstack', 'Medium · Systems', 'bg-modena'],
                ['design', 'Hard · Creative', 'bg-ink'],
              ] as [ArchiveFilter, string, string | null][]
            ).map(([id, label, dotClass]) => {
              const active = filter === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className={`relative pb-1 inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    active ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {dotClass && <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />}
                  <span>{label}</span>
                  {active && (
                    <motion.span
                      layoutId="archiveFilterLine"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-rosso"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Editorial Table with Desktop Hover Preview */}
        <div
          className="border-t border-ink/15 divide-y divide-ink/10"
          onPointerMove={handleArchiveMove}
          onPointerLeave={() => setHoveredItem(null)}
        >
          {filteredArchive.map((item) => (
            <div
              key={item.id}
              onPointerEnter={() => setHoveredItem(item)}
              className="group py-5 sm:py-6 px-2 -mx-2 hover:bg-linen/60 transition-colors duration-200 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-serif text-[1.6rem] sm:text-[1.85rem] leading-tight text-ink group-hover:text-rosso transition-colors">
                  {item.title}
                </span>
              </div>

              <div className="md:col-span-4">
                <div className="text-[12px] font-medium text-modena mb-0.5">{item.domain}</div>
                <div className="text-[14px] text-ink-secondary leading-snug">{item.highlight}</div>
              </div>

              <div className="md:col-span-2 font-mono text-[12px] text-ink-muted">
                {item.stack}
              </div>

              <div className="md:col-span-2 flex items-center md:justify-end gap-5 text-[13px]">
                {item.demoUrl && (
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link font-medium text-ink hover:text-rosso transition-colors"
                  >
                    Demo <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-ink-muted hover:text-ink transition-colors"
                >
                  Code <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Spring-Tracked Gallery Preview (Desktop only) */}
        <AnimatePresence>
          {hoveredItem && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.18, ease: easeOutExpo }}
              style={{ x: previewX, y: previewY }}
              className="hidden lg:block fixed top-0 left-0 z-40 pointer-events-none w-[290px] bg-paper p-2 border border-ink/15 shadow-[0_24px_60px_-15px_rgba(20,18,17,0.28)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-ink">
                <img
                  src={hoveredItem.image}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-2 px-1 flex items-center justify-between text-[11px] font-mono text-ink-muted">
                <span className="truncate">{hoveredItem.title}</span>
                <span>{hoveredItem.year}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

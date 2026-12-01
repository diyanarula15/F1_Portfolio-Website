import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Dna,
  Gauge,
  Lock,
  Plane,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Waves,
  X,
  type LucideIcon,
} from 'lucide-react';

interface ProjectItem {
  id: string;
  Icon: LucideIcon;
  title: string;
  category: 'ai' | 'design';
  badge: string;
  tagline: string;
  details: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  image: string;
  demoUrl?: string;
  githubUrl: string;
  darkFrame?: boolean;
}

const projects: ProjectItem[] = [
  {
    id: 'wanderline',
    Icon: Plane,
    title: 'Wanderline',
    category: 'design',
    badge: 'P1 · 44,000+',
    tagline: 'One plain-English sentence to a complete multi-city holiday itinerary.',
    details:
      'Winner at HackCellence (Booking Holdings) across 44,000+ registrations. Combines a zero-LLM 7-field deterministic NLP parser with a 6-constraint FastAPI + SQLite optimizer, Delay Rescue, and flexible-date exploration.',
    metrics: [
      { value: '0', label: 'LLM calls needed' },
      { value: '7', label: 'Parsed fields' },
      { value: '6', label: 'Hard constraints' },
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'SQLite'],
    image: '/assets/project-wanderline.jpg',
    demoUrl: 'https://frontend-plum-iota-p7zijte5gx.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Hackexcellence',
  },
  {
    id: 'trustrail',
    Icon: ShieldCheck,
    title: 'TrustRail',
    category: 'ai',
    badge: '48.6 ms · 1.00 F1',
    tagline: 'Cryptographic Merkle provenance verifier for live market filings.',
    details:
      'Built for SEBI TechSprint 2026. Ingests exchange filings and DLT SMS streams into maker-checker signing and a PostgreSQL Merkle transparency log verified client-side with Ed25519 signatures and perceptual hashing over Redis.',
    metrics: [
      { value: '1.00', label: 'Precision & recall' },
      { value: '0', label: 'False positives' },
      { value: '48.6 ms', label: 'p95 verify' },
    ],
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis'],
    image: '/assets/project-trustrail.jpg',
    demoUrl: 'https://trust-rail.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Trust_Rail',
  },
  {
    id: 'asha',
    Icon: Stethoscope,
    title: 'ASHA Sathi',
    category: 'ai',
    badge: '<15 ms Offline AI',
    tagline: 'Offline Hindi & Hinglish voice health companion with INT8 edge AI.',
    details:
      'Pairs a RAM-only FastAPI speech service (faster-whisper INT8, Silero VAD) with a deterministic TypeScript safety state machine, immutable ANM revisions, and a 1.3 MB pure-TS 3-layer INT8 Mini-Transformer backed by 1,530 automated tests.',
    metrics: [
      { value: '<15 ms', label: 'On-device infer' },
      { value: '1.3 MB', label: 'INT8 transformer' },
      { value: '1,530', label: 'Automated tests' },
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Docker'],
    image: '/assets/project-asha.jpg',
    demoUrl: 'https://asha-sathi.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/ASHA_Sathi',
    darkFrame: true,
  },
  {
    id: 'sentinel',
    Icon: Lock,
    title: 'Sentinel',
    category: 'ai',
    badge: '150 Scam Patterns',
    tagline: 'Zero-retention banking guardian across SMS, screenshots & voice.',
    details:
      'Next.js, FastAPI, and Kotlin Android platform detecting 150 scam patterns with live SSE payment-hold alerts, prompt-injection defense, zero stored user data, and an IRR bisection loan decoder revealing true APR.',
    metrics: [
      { value: '150', label: 'Scam patterns' },
      { value: '0 B', label: 'Stored data' },
      { value: '4-tier', label: 'Edge fallback' },
    ],
    stack: ['Next.js', 'FastAPI', 'Kotlin', 'ONNX'],
    image: '/assets/project-sentinel.jpg',
    githubUrl: 'https://github.com/diyanarula15/SENTINEL',
    darkFrame: true,
  },
  {
    id: 'vintage',
    Icon: Camera,
    title: 'Vintage Photo Booth',
    category: 'design',
    badge: 'Creative Web',
    tagline: 'Tactile mechanical film camera UI with live analog strip export.',
    details:
      'Interactive browser photo booth designed around physical film-camera mechanics, custom canvas grain & color emulsions, countdown shutter choreography, and instant downloadable photo strips.',
    metrics: [
      { value: '60 fps', label: 'Live canvas' },
      { value: 'Analog', label: 'Film strips' },
      { value: '0', label: 'Backend needed' },
    ],
    stack: ['React', 'TypeScript', 'Canvas'],
    image: '/assets/project-vintage.jpg',
    demoUrl: 'https://vintage-photo-booth.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Vintage-Photo-Booth',
  },
  {
    id: 'cart-ai',
    Icon: ShoppingBag,
    title: 'Cart Recommendation AI',
    category: 'ai',
    badge: '25 ms Latency',
    tagline: 'CrossNet + Transformer live cart ranker tuned for instant add-ons.',
    details:
      'Low-latency neural recommendation engine combining explicit feature crosses with sequence attention to surface context-aware cart pairings under 25 ms end-to-end.',
    metrics: [
      { value: '25 ms', label: 'Live ranking' },
      { value: 'CrossNet', label: '+ Transformer' },
      { value: 'FastAPI', label: 'Serving API' },
    ],
    stack: ['Python', 'PyTorch', 'FastAPI'],
    image: '/assets/project-cart-ai.jpg',
    demoUrl: 'https://cart-recommendation-ai-system.vercel.app',
    githubUrl: 'https://github.com/diyanarula15/Cart-Recommendation-AI-System',
  },
  {
    id: 'xray',
    Icon: Gauge,
    title: 'X-RAY: 2026 F1 MGU-K',
    category: 'ai',
    badge: 'F1 Telemetry',
    tagline: 'Estimates rival 350 kW F1 hybrid battery SoC from speed traces.',
    details:
      'Physics-informed motorsport telemetry analyzer inferring 2026 Formula 1 electrical deployment and state-of-charge envelopes directly from public speed & throttle traces.',
    metrics: [
      { value: '350 kW', label: '2026 MGU-K' },
      { value: 'Physics', label: 'SoC estimator' },
      { value: 'Live', label: 'Lap traces' },
    ],
    stack: ['Python', 'FastAPI', 'Physics'],
    image: '/assets/project-xray.jpg',
    githubUrl: 'https://github.com/diyanarula15/X-RAY',
    darkFrame: true,
  },
  {
    id: 'nadinagar',
    Icon: Waves,
    title: 'Nadi-Nagar',
    category: 'ai',
    badge: 'P1 · 6,700+',
    tagline: 'Distributed ML for urban roads, acoustic pipes & flood alerts.',
    details:
      'First place at Witch Hunt Hackathon (Smart Cities, 6,700+ teams). Unifies computer-vision pothole detection, acoustic leak sensing, and LSTM flood forecasting in one municipal console.',
    metrics: [
      { value: 'P1', label: '6,700+ teams' },
      { value: 'LSTM', label: 'Flood forecast' },
      { value: '3x', label: 'Sensor fusion' },
    ],
    stack: ['TypeScript', 'React', 'Python'],
    image: '/assets/project-nadinagar.jpg',
    githubUrl: 'https://github.com/diyanarula15/Nadi-Nagar',
  },
  {
    id: 'myntra',
    Icon: Sparkles,
    title: 'Myntra FitCheck',
    category: 'design',
    badge: 'P2 · 56,264',
    tagline: 'AI body-shape outfit curation, virtual try-on & social rooms.',
    details:
      "National runner-up out of 56,264 teams at Myntra's WeForShe Hackerramp. Personalized wardrobe recommendations paired with virtual try-on previews and collaborative shopping rooms.",
    metrics: [
      { value: 'P2', label: '56,264 teams' },
      { value: 'Try-On', label: 'Visual AI' },
      { value: 'Live', label: 'Group rooms' },
    ],
    stack: ['TypeScript', 'React', 'AWS'],
    image: '/assets/project-1.jpg',
    githubUrl: 'https://github.com/diyanarula15/Myntra-Fit-Check',
  },
  {
    id: 'entropy',
    Icon: Dna,
    title: 'Entropy: Living Defense',
    category: 'design',
    badge: 'Cellular Game',
    tagline: "Conway's Game of Life turned into an evolving strategy game.",
    details:
      'Turns cellular automata rules into a real-time tactical defense loop where player-seeded structures evolve, propagate, and counter emergent waves.',
    metrics: [
      { value: 'Automata', label: 'Core engine' },
      { value: 'Java', label: 'Custom loop' },
      { value: 'Tactical', label: 'Emergent AI' },
    ],
    stack: ['Java', 'Cellular Automata', 'Design'],
    image: '/assets/project-entropy.jpg',
    githubUrl: 'https://github.com/diyanarula15/Entropy-The-Living-Defens',
    darkFrame: true,
  },
];

type FilterTab = 'all' | 'ai' | 'design';

export const Work: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const [maxTravel, setMaxTravel] = useState(2200);

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const travel = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth + 48);
      setMaxTravel(travel);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [filtered.length, isDesktop]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTravel]);

  const nudgeGallery = (dir: -1 | 1) => {
    if (!isDesktop && mobileRailRef.current) {
      mobileRailRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
      return;
    }
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const runway = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    const step = runway / Math.max(1, filtered.length - 2);
    const targetY = Math.min(
      sectionTop + runway,
      Math.max(sectionTop, window.scrollY + dir * step)
    );
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const desktopRunwayVh = Math.max(165, Math.round(100 + (maxTravel / 1000) * 85));
  const SelectedIcon = selected?.Icon;

  return (
    <section
      id="work"
      ref={sectionRef}
      style={isDesktop ? { height: `${desktopRunwayVh}vh` } : undefined}
      className="relative border-t border-ink/10"
    >
      <div
        className={
          isDesktop
            ? 'sticky top-16 h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-8'
            : 'py-16'
        }
      >
        {/* Top Compact Gallery Header + Filter Pills + Arrow Controls */}
        <div className="max-w-[1360px] w-full mx-auto px-6 sm:px-10 lg:px-14 mb-7 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-2">
              <span className="text-rosso font-medium">01</span>
              <span>/</span>
              <span>Selected Work · Scroll sideways</span>
            </div>
            <h2 className="font-serif text-[2.4rem] sm:text-[3.2rem] leading-[0.98] tracking-[-0.02em] text-ink">
              Things I&apos;ve <span className="italic text-rosso">built &amp; shipped.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Compact Filter Pills */}
            <div className="inline-flex items-center p-1 rounded-full bg-linen border border-ink/10 text-[12.5px]">
              {(
                [
                  ['all', `All (${projects.length})`],
                  ['ai', 'AI & Systems'],
                  ['design', 'Design & Web'],
                ] as [FilterTab, string][]
              ).map(([id, label]) => {
                const active = filter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    className={`relative px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                      active ? 'text-ivory font-medium' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="workFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Arrow Navigation Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => nudgeGallery(-1)}
                className="w-9 h-9 rounded-full border border-ink/15 hover:border-ink hover:bg-ink hover:text-ivory flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => nudgeGallery(1)}
                className="w-9 h-9 rounded-full border border-ink/15 hover:border-ink hover:bg-ink hover:text-ivory flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* === HORIZONTAL VISUAL GALLERY RAIL === */}
        <div ref={viewportRef} className="w-full overflow-hidden">
          {isDesktop ? (
            <motion.div
              ref={trackRef}
              style={{ x: trackX }}
              className="flex items-stretch gap-7 pl-6 sm:pl-10 lg:pl-[max(3.5rem,calc((100vw-1360px)/2+3.5rem))] pr-16 w-max"
            >
              {filtered.map((item, idx) => (
                <ProjectCard key={item.id} item={item} idx={idx} onOpen={() => setSelected(item)} />
              ))}
            </motion.div>
          ) : (
            <div
              ref={mobileRailRef}
              className="flex items-stretch gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 pb-2"
            >
              {filtered.map((item, idx) => (
                <div key={item.id} className="snap-start shrink-0">
                  <ProjectCard item={item} idx={idx} onOpen={() => setSelected(item)} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Horizontal Progress Scrubber (Desktop) */}
        {isDesktop && (
          <div className="max-w-[1360px] w-full mx-auto px-6 sm:px-10 lg:px-14 mt-7 flex items-center gap-4">
            <span className="font-mono text-[10.5px] text-ink-muted uppercase tracking-[0.14em] shrink-0">
              {filtered.length} builds · click any card for story
            </span>
            <div className="relative flex-1 h-[2px] bg-ink/10 overflow-hidden rounded-full">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
                className="absolute inset-0 bg-rosso"
              />
            </div>
          </div>
        )}
      </div>

      {/* === CLICK-TO-EXPAND PROJECT QUICK-VIEW SHEET (Portaled above Navbar & Dock) === */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selected.title} project details`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[100] bg-ink/70 flex items-center justify-center p-4 sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-bone border border-ink/15 rounded-[26px] shadow-[0_32px_90px_-20px_rgba(24,22,20,0.55)]"
                >
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-bone/95 border border-ink/15 hover:bg-ink hover:text-ivory flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div
                    className={`p-3 sm:p-4 ${
                      selected.darkFrame ? 'bg-[#1a1718]' : 'bg-linen'
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-[16px]">
                      <img
                        src={selected.image}
                        alt={selected.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-2">
                      {SelectedIcon && (
                        <span className="w-8 h-8 rounded-xl bg-linen border border-ink/10 flex items-center justify-center text-rosso">
                          <SelectedIcon className="w-4 h-4" strokeWidth={1.9} />
                        </span>
                      )}
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-rosso font-medium">
                        {selected.badge}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl text-ink leading-tight">
                      {selected.title}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-ink-secondary">
                      {selected.details}
                    </p>

                    <div className="mt-5 pt-5 border-t border-ink/12 grid grid-cols-3 gap-4">
                      {selected.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-serif text-2xl text-ink leading-none">{m.value}</div>
                          <div className="mt-1 text-[11.5px] text-ink-muted">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-ink/12 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {selected.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full bg-linen font-mono text-[11px] text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4">
                        {selected.demoUrl && (
                          <a
                            href={selected.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink hover:bg-rosso text-ivory text-[13px] font-medium transition-colors"
                          >
                            <span>Live demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={selected.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-ink/20 hover:border-ink text-ink text-[13px] font-medium transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

const ProjectCard: React.FC<{
  item: ProjectItem;
  idx: number;
  onOpen: () => void;
}> = ({ item, idx, onOpen }) => {
  const Icon = item.Icon;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      onClick={onOpen}
      className="group w-[310px] sm:w-[365px] xl:w-[390px] shrink-0 rounded-[24px] bg-paper border border-ink/12 overflow-hidden shadow-[0_12px_32px_-18px_rgba(24,22,20,0.22)] hover:shadow-[0_24px_48px_-20px_rgba(24,22,20,0.3)] transition-shadow duration-300 flex flex-col cursor-pointer"
    >
      {/* Visual Project Picture + Vector Icon Medallion & Metric Pill */}
      <div
        className={`relative p-2.5 ${
          item.darkFrame ? 'bg-[#1a1718]' : 'bg-linen/85'
        }`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
          <img
            src={item.image}
            alt={item.title}
            loading={idx < 4 ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </div>

        {/* Crisp Vector Icon Medallion */}
        <span
          aria-hidden="true"
          className="absolute top-4 left-4 w-10 h-10 rounded-2xl bg-bone/95 border border-ink/12 shadow-sm flex items-center justify-center text-ink group-hover:text-rosso transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6"
        >
          <Icon className="w-[18px] h-[18px]" strokeWidth={1.85} />
        </span>

        {/* Crisp Metric Badge */}
        <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-ink/90 text-ivory font-mono text-[10.5px] tracking-[0.04em]">
          {item.badge}
        </span>
      </div>

      {/* Concise Card Info */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-[1.8rem] leading-tight text-ink group-hover:text-rosso transition-colors">
              {item.title}
            </h3>
            <span className="font-mono text-[10.5px] text-ink-muted">
              {String(idx + 1).padStart(2, '0')}
            </span>
          </div>
          <p className="mt-1.5 text-[14px] leading-[1.48] text-ink-secondary line-clamp-2">
            {item.tagline}
          </p>
        </div>

        <div className="pt-3.5 border-t border-ink/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[12.5px]">
            {item.demoUrl && (
              <a
                href={item.demoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="editorial-link font-medium text-ink hover:text-rosso transition-colors"
              >
                Live <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="editorial-link text-ink-muted hover:text-ink transition-colors"
            >
              Code <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted group-hover:text-rosso transition-colors">
            <Plus className="w-3.5 h-3.5" />
            Details
          </span>
        </div>
      </div>
    </motion.article>
  );
};

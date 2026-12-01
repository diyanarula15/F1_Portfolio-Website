import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Brain,
  Cpu,
  Dribbble,
  Flag,
  Hand,
  Layers,
  Palette,
  RotateCcw,
  Shuffle,
  User,
  type LucideIcon,
} from 'lucide-react';

type SkillTab = 'core' | 'systems' | 'ai' | 'craft';

const skillGroups: Record<SkillTab, { label: string; Icon: LucideIcon; items: string[] }> = {
  core: {
    label: 'Core',
    Icon: Cpu,
    items: ['Python', 'TypeScript', 'C++', 'Java', 'Kotlin', 'SQL', 'DSA (CF 1734)', 'System Design'],
  },
  systems: {
    label: 'Systems',
    Icon: Layers,
    items: ['React', 'Next.js', 'FastAPI', 'Django', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'RBAC'],
  },
  ai: {
    label: 'AI & Edge',
    Icon: Brain,
    items: ['PyTorch', 'MDPs', 'ONNX', 'INT8 Quantization', 'RAG', 'LangGraph', 'MCP', 'Ollama'],
  },
  craft: {
    label: 'Craft',
    Icon: Palette,
    items: ['Figma', 'Design Systems', 'Motion Design', 'Product UX', 'Prototyping', 'Typography'],
  },
};

interface PolaroidItem {
  id: string;
  image: string;
  Icon: LucideIcon;
  caption: string;
  sub: string;
  left: string;
  top: string;
  rotate: number;
  objectPos?: string;
}

const initialPolaroids: PolaroidItem[] = [
  {
    id: 'f1',
    image: '/assets/hobby-f1.jpg',
    Icon: Flag,
    caption: 'Forza Ferrari',
    sub: 'Tifosa · Pit-wall nerd',
    left: '5%',
    top: '13%',
    rotate: -6,
  },
  {
    id: 'painting',
    image: '/assets/hobby-painting.jpg',
    Icon: Palette,
    caption: 'Canvas & Ink',
    sub: 'Color & texture studies',
    left: '60%',
    top: '13%',
    rotate: 6,
  },
  {
    id: 'basketball',
    image: '/assets/hobby-basketball.jpg',
    Icon: Dribbble,
    caption: 'Point Guard',
    sub: 'Floor vision & pace',
    left: '7%',
    top: '52%',
    rotate: 5,
  },
  {
    id: 'reading',
    image: '/assets/hobby-reading.jpg',
    Icon: BookOpen,
    caption: 'Late-Night Reads',
    sub: 'Sci-fi & design monographs',
    left: '58%',
    top: '50%',
    rotate: -5,
  },
  {
    id: 'portrait',
    image: '/assets/diyanarula.jpg',
    Icon: User,
    caption: 'Diya Narula',
    sub: 'IIIT Delhi · New Delhi',
    left: '33%',
    top: '26%',
    rotate: -2,
    objectPos: 'object-top',
  },
];

export const DeskSection: React.FC = () => {
  const [skillTab, setSkillTab] = useState<SkillTab>('core');
  const [deskSeed, setDeskSeed] = useState(0);
  const [shuffled, setShuffled] = useState(false);
  const [zMap, setZMap] = useState<Record<string, number>>({
    f1: 1,
    painting: 2,
    basketball: 3,
    reading: 4,
    portrait: 5,
    sticker1: 6,
    sticker2: 6,
  });
  const topZRef = useRef(7);
  const deskRef = useRef<HTMLDivElement>(null);

  const bringToFront = (id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZMap((prev) => ({ ...prev, [id]: nextZ }));
  };

  const handleReset = () => {
    setShuffled(false);
    setDeskSeed((n) => n + 1);
  };

  const handleShuffle = () => {
    setShuffled(true);
    setDeskSeed((n) => n + 1);
  };

  return (
    <section
      id="desk"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24 border-t border-ink/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT 5 COLS: Compact Profile + Interactive Skill Pills */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-2">
              <span className="text-rosso font-medium">03</span>
              <span>/</span>
              <span>About &amp; Studio Desk</span>
            </div>
            <h2 className="font-serif text-[2.4rem] sm:text-[3.2rem] leading-[0.98] tracking-[-0.02em] text-ink">
              Fast systems, <span className="italic text-rosso">human craft.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-ink-secondary">
              Studying Computer Science &amp; Design at{' '}
              <span className="text-ink font-medium">IIIT Delhi</span>, building low-latency AI
              underneath and tactile, memorable interfaces on top.
            </p>
          </div>

          {/* Education & Certifications */}
          <div className="pt-6 border-t border-ink/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted mb-2">
                Education
              </span>
              <div className="text-[15px] font-medium text-ink">IIIT Delhi</div>
              <div className="text-[13.5px] text-ink-secondary">
                B.Tech Computer Science &amp; Design
              </div>
              <div className="font-mono text-[11.5px] text-ink-muted mt-0.5">2023 - 2027</div>
            </div>

            <div>
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted mb-2">
                Certifications
              </span>
              <ul className="space-y-1.5 text-[13.5px] text-ink-secondary">
                <li>Ethical Hacking · EC-Council</li>
                <li>Edge AI · Edge Impulse</li>
              </ul>
            </div>
          </div>

          {/* Interactive Tabbed Skill Switcher */}
          <div className="pt-6 border-t border-ink/12">
            <div className="flex flex-wrap items-center gap-1.5 mb-4">
              {(Object.keys(skillGroups) as SkillTab[]).map((key) => {
                const g = skillGroups[key];
                const TabIcon = g.Icon;
                const active = skillTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSkillTab(key)}
                    className={`relative px-3.5 py-1.5 rounded-full text-[12.5px] transition-colors cursor-pointer ${
                      active
                        ? 'text-ivory font-medium'
                        : 'bg-linen/80 text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skillTabPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <TabIcon aria-hidden="true" className="w-3.5 h-3.5" strokeWidth={1.9} />
                      {g.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={skillTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex flex-wrap gap-2 min-h-[76px]"
              >
                {skillGroups[skillTab].items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full bg-paper border border-ink/12 text-[13px] text-ink shadow-[0_1px_2px_rgba(24,22,20,0.04)]"
                  >
                    {skill}
                  </span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT 7 COLS: INTERACTIVE DRAGGABLE POLAROID & STICKER DESK */}
        <div className="lg:col-span-7">
          <div
            ref={deskRef}
            className="relative w-full h-[460px] sm:h-[520px] rounded-[28px] bg-linen/75 border border-ink/12 overflow-hidden shadow-[inset_0_2px_12px_rgba(24,22,20,0.05)] select-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(24,22,20,0.11) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          >
            {/* Subtle Top Desk Bar */}
            <div className="absolute top-3.5 inset-x-4 z-30 flex items-center justify-between gap-2 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bone/95 border border-ink/10 font-mono text-[10.5px] tracking-[0.1em] uppercase text-ink-secondary">
                <Hand className="w-3 h-3 text-rosso" strokeWidth={2} />
                <span>Grab &amp; toss the photos</span>
              </span>

              <div className="flex items-center gap-1.5 pointer-events-auto">
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bone/95 border border-ink/12 hover:bg-ink hover:text-ivory font-mono text-[10.5px] text-ink transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3 h-3" />
                  <span>Shuffle</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bone/95 border border-ink/12 hover:bg-ink hover:text-ivory font-mono text-[10.5px] text-ink transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Subtle Background Monza Circuit Blueprint Watermark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 120"
              className="pointer-events-none absolute bottom-4 right-5 w-[200px] opacity-[0.13]"
            >
              <path
                d="M 42 92 L 298 92 C 335 92 358 84 366 64 C 374 44 352 24 316 26 L 236 30 C 216 31 206 44 188 46 L 138 48 C 118 48 112 28 92 28 C 66 28 42 46 34 68 C 28 84 32 92 42 92 Z"
                fill="none"
                stroke="#B4222C"
                strokeWidth="3"
              />
            </svg>

            {/* Draggable Polaroid Cards */}
            {initialPolaroids.map((card, i) => {
              const CardIcon = card.Icon;
              const randShiftX = shuffled ? ((i * 47 + deskSeed * 31) % 64) - 32 : 0;
              const randShiftY = shuffled ? ((i * 29 + deskSeed * 19) % 34) : 0;
              const randRot = shuffled
                ? (((i * 23 + deskSeed * 19) % 24) - 12)
                : card.rotate;

              return (
                <motion.div
                  key={`${card.id}-${deskSeed}`}
                  drag
                  dragConstraints={deskRef}
                  dragElastic={0.14}
                  dragMomentum
                  onPointerDown={() => bringToFront(card.id)}
                  initial={{ x: randShiftX, y: randShiftY, rotate: randRot }}
                  whileHover={{ scale: 1.05, cursor: 'grab' }}
                  whileDrag={{ scale: 1.08, cursor: 'grabbing', rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  style={{
                    left: card.left,
                    top: card.top,
                    zIndex: zMap[card.id] ?? 1,
                  }}
                  className="absolute w-[155px] sm:w-[192px] bg-paper p-2 pb-3.5 rounded-[12px] border border-ink/12 shadow-[0_14px_30px_-14px_rgba(24,22,20,0.34)]"
                >
                  <div className="aspect-[4/4] w-full overflow-hidden rounded-[7px] bg-linen pointer-events-none">
                    <img
                      src={card.image}
                      alt={card.caption}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className={`w-full h-full object-cover ${card.objectPos ?? 'object-center'}`}
                    />
                  </div>
                  <div className="mt-2.5 px-0.5 pointer-events-none">
                    <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink leading-tight">
                      <CardIcon className="w-3 h-3 text-rosso shrink-0" strokeWidth={2} />
                      <span>{card.caption}</span>
                    </div>
                    <div className="font-mono text-[10px] text-ink-muted mt-0.5">{card.sub}</div>
                  </div>
                </motion.div>
              );
            })}

            {/* Playful Draggable DN Studio Sticker */}
            <motion.div
              key={`sticker1-${deskSeed}`}
              drag
              dragConstraints={deskRef}
              dragElastic={0.2}
              onPointerDown={() => bringToFront('sticker1')}
              initial={{ rotate: 11 }}
              whileHover={{ scale: 1.12, cursor: 'grab' }}
              whileDrag={{ scale: 1.18, cursor: 'grabbing' }}
              style={{ right: '8%', bottom: '12%', zIndex: zMap.sticker1 ?? 6 }}
              className="absolute px-3 py-1.5 rounded-full bg-rosso text-ivory font-mono text-[11px] font-medium tracking-[0.1em] shadow-md border-2 border-paper"
            >
              DN · NO. 15
            </motion.div>

            {/* Playful Draggable Monza Pass Sticker */}
            <motion.div
              key={`sticker2-${deskSeed}`}
              drag
              dragConstraints={deskRef}
              dragElastic={0.2}
              onPointerDown={() => bringToFront('sticker2')}
              initial={{ rotate: -9 }}
              whileHover={{ scale: 1.12, cursor: 'grab' }}
              whileDrag={{ scale: 1.18, cursor: 'grabbing' }}
              style={{ left: '38%', bottom: '8%', zIndex: zMap.sticker2 ?? 6 }}
              className="absolute px-3 py-1 rounded-[10px] bg-ink text-[#E6BD56] font-mono text-[10.5px] tracking-[0.12em] shadow-md border-2 border-paper"
            >
              MONZA · P1
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

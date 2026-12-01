import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const capabilities = [
  {
    tag: 'POWER UNIT',
    title: 'Languages & Core',
    items: [
      'Python, TypeScript, C++, Java, Kotlin, SQL',
      'Data Structures & Algorithms (Codeforces 1734)',
      'System Design, RDBMS, REST APIs, Data Pipelines',
      'Unit & E2E Testing (pytest, Vitest, Playwright)',
    ],
  },
  {
    tag: 'CHASSIS',
    title: 'Systems & Cloud',
    items: [
      'React, Next.js, Node.js, FastAPI, Django',
      'PostgreSQL, SQLite, Redis, ChromaDB',
      'Docker, Nginx, AWS, Vercel, Linux, Git',
      'Cryptographic Merkle logs & RBAC compliance',
    ],
  },
  {
    tag: 'AERODYNAMICS',
    title: 'AI & Edge',
    items: [
      'PyTorch, Markov Decision Processes (MDPs)',
      'ONNX, INT8 Quantization, On-Device Transformers',
      'LLM APIs, RAG, LangGraph, MCP, Ollama',
      'Prompt-Injection Defense & Deterministic Guards',
    ],
  },
  {
    tag: 'ATELIER',
    title: 'Design & Craft',
    items: [
      'Figma, Design Systems & Typographic Hierarchy',
      'Human-Centered Product UX & Research',
      'Motion Choreography & Interactive Prototyping',
      'Calm, High-Trust Interfaces for Complex Tools',
    ],
  },
];

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28"
    >
      <SectionHeader
        index="04"
        label="Chassis & Craft"
        title="Precision underneath,"
        italicWord="calm on the surface."
      />

      {/* Editorial Portrait + Philosophy & Credentials (Rule-of-Thirds 4/8 split) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 lg:pb-24 border-b border-ink/12 items-start">
        {/* Left Third: Natural Editorial Portrait */}
        <motion.figure
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: easeOutExpo }}
          className="lg:col-span-4"
        >
          <div className="relative overflow-hidden bg-linen aspect-[4/5] w-full max-w-[380px]">
            <img
              src="/assets/diyanarula.jpg"
              alt="Portrait of Diya Narula"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 max-w-[380px] flex items-center justify-between text-[11px] text-ink-muted font-mono tracking-[0.06em]">
            <span>DIYA NARULA · NO. 15</span>
            <span>NEW DELHI · IIITD</span>
          </figcaption>
        </motion.figure>

        {/* Right Two-Thirds: Editorial Statement + Clean Two-Column Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: easeOutExpo }}
          className="lg:col-span-8 flex flex-col justify-between space-y-10"
        >
          <div className="space-y-6 text-[18px] sm:text-[20px] leading-[1.65] text-ink-secondary">
            <p className="text-ink font-normal">
              Studying Computer Science &amp; Design at IIIT Delhi taught me not to treat engineering
              and aesthetics as separate phases. A model that runs in 15 milliseconds on an offline
              phone only matters if a frontline health worker can trust the screen in front of her. A
              cryptographic verifier only works if an investor can read the verdict in two seconds.
            </p>
            <p>
              Whether I&apos;m modeling multimodal workflows as Markov Decision Processes at Hitachi,
              writing deterministic parsers that skip unnecessary LLM latency, or refining the
              spacing on a boarding-pass travel flow in Wanderline, I care about the same standard:
              nothing noisy, nothing superfluous — every detail earning its place.
            </p>
          </div>

          <div className="pt-8 border-t border-ink/12 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-3">
                Education
              </h3>
              <div className="space-y-3.5">
                <div>
                  <div className="text-[16px] font-medium text-ink">IIIT Delhi</div>
                  <div className="text-[14px] text-ink-secondary">
                    B.Tech in Computer Science &amp; Design
                  </div>
                  <div className="font-mono text-[12px] text-ink-muted mt-0.5">
                    2023 – 2027 · CGPA 7.93
                  </div>
                </div>
                <div className="pt-3 border-t border-ink/10">
                  <div className="text-[15px] font-medium text-ink">
                    Adarsh Jain Dharmic Shiksha Sadan
                  </div>
                  <div className="font-mono text-[12px] text-ink-muted mt-0.5">
                    Class XII, CBSE · 93.6%
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-3">
                Certifications
              </h3>
              <ul className="space-y-2.5 text-[14px] sm:text-[15px] text-ink-secondary">
                <li>Ethical Hacking Essentials — EC-Council</li>
                <li>Edge AI for Microcontrollers — Edge Impulse</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Unboxed 4-Column Capabilities Sheet */}
      <div className="pt-14 lg:pt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
        {capabilities.map((cap, idx) => (
          <motion.div
            key={cap.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.06, ease: easeOutExpo }}
            className="pt-4 border-t border-ink/20"
          >
            <span className="block font-mono text-[10px] tracking-[0.16em] text-rosso mb-1.5">
              {cap.tag}
            </span>
            <h3 className="font-serif text-[1.65rem] text-ink mb-4">{cap.title}</h3>
            <ul className="space-y-2.5 text-[14px] sm:text-[15px] leading-[1.55] text-ink-secondary">
              {cap.items.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

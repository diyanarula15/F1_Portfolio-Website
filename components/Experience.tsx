import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const roles = [
  {
    stint: 'STINT 01',
    company: 'Hitachi',
    role: 'Multimodal AI Research Intern',
    period: 'May 2026 – Oct 2026',
    context: 'NeurIPS Submission Track',
    points: [
      'Co-authored research being submitted to NeurIPS introducing an AI workflow automation framework that learns operating procedures directly from multimodal activity streams.',
      'Modeled execution steps as Markov Decision Processes (MDPs) in PyTorch, outperforming standard topological sorting baselines on workflow prediction.',
      'Built and benchmarked reproducible data pipelines across IMPACT and VirtualHome datasets, improving preprocessing throughput and lowering execution latency.',
    ],
    stack: ['Python', 'PyTorch', 'Markov Decision Processes', 'Data Pipelines', 'Benchmarking'],
  },
  {
    stint: 'STINT 02',
    company: 'Centre for Railway Information Systems',
    shortName: 'CRIS · Ministry of Railways',
    role: 'Software Engineer Intern',
    period: 'Dec 2023 – Jan 2024',
    context: 'Production Enterprise Systems',
    points: [
      'Engineered and deployed a production full-stack Django enterprise performance-tracking platform serving 1,100+ active users across railway operations.',
      'Designed and optimized PostgreSQL (RDBMS) schemas and queries, built unit test suites, and enforced strict Role-Based Access Control (RBAC) across REST APIs.',
      'Collaborated in peer code reviews, debugging, and cross-functional architecture discussions to raise release reliability.',
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'REST APIs', 'RBAC', 'Unit Testing'],
  },
];

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Experience: React.FC = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 65%'],
  });
  const racingLine = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28"
    >
      <SectionHeader
        index="02"
        label="Track Record · Experience"
        title="Research labs to"
        italicWord="national infrastructure."
      />

      <div ref={listRef} className="relative pl-6 sm:pl-8 border-t border-b border-ink/12">
        {/* Scroll-Drawn Thin Rosso Racing Line Rail */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-[1.5px] bg-ink/10"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: racingLine, transformOrigin: '50% 0%' }}
          className="absolute left-0 top-0 bottom-0 w-[2px] bg-rosso"
        />

        <div className="divide-y divide-ink/12">
          {roles.map((item) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: easeOutExpo }}
              className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative"
            >
              {/* Left Third: Organization & Timeline */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-3 font-mono text-[12px]">
                  <span className="text-rosso font-medium">{item.stint}</span>
                  <span className="text-ink/20">/</span>
                  <span className="text-ink-muted">{item.period}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight text-ink">
                  {item.company}
                </h3>
                <p className="text-[13px] text-ink-muted">
                  {item.shortName ? `${item.shortName} · ` : ''}
                  {item.context}
                </p>
              </div>

              {/* Right Two-Thirds: Role & Concrete Impact */}
              <div className="lg:col-span-8">
                <h4 className="text-xl sm:text-[22px] font-medium tracking-[-0.015em] text-ink mb-5">
                  {item.role}
                </h4>

                <ul className="space-y-4 text-[16px] sm:text-[17px] leading-[1.68] text-ink-secondary">
                  {item.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="text-rosso font-mono text-sm mt-1 select-none"
                      >
                        —
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-ink/10 font-mono text-[12px] text-ink-muted">
                  {item.stack.join(' · ')}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

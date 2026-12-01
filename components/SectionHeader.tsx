import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  italicWord?: string;
  description?: string;
}

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  title,
  italicWord,
  description,
}) => {
  return (
    <div className="pt-8 border-t border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-14 lg:mb-20">
      {/* Left Third: Quiet Index & Category */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: easeOutExpo }}
        className="lg:col-span-4 flex items-baseline gap-3 text-[13px]"
      >
        <span className="font-mono text-rosso font-medium">{index}</span>
        <span className="text-ink-muted uppercase tracking-[0.14em] text-[12px]">{label}</span>
      </motion.div>

      {/* Right Two-Thirds: Generous Editorial Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: easeOutExpo }}
        className="lg:col-span-8"
      >
        <h2 className="font-serif text-[2.5rem] sm:text-[3.35rem] lg:text-[4rem] leading-[0.98] tracking-[-0.02em] text-ink">
          {title}{' '}
          {italicWord && <span className="italic text-rosso">{italicWord}</span>}
        </h2>
        {description && (
          <p className="mt-4 text-[17px] sm:text-[18px] leading-[1.6] text-ink-secondary max-w-2xl">
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
};

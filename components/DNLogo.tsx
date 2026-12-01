import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const easterEggs = ['Forza #15', 'Design x Code', 'Monza pace', 'Hey there'];

interface DNLogoProps {
  onActivate?: () => void;
  size?: 'sm' | 'md';
  inverted?: boolean;
}

/**
 * Playful interactive DN monogram mark:
 * Sculpted D-apex flowing into a racing-line N with a live bouncing Rosso dot.
 * Hovering traces the chicane; clicking spins & flashes a cheeky micro-note.
 */
export const DNLogo: React.FC<DNLogoProps> = ({
  onActivate,
  size = 'md',
  inverted = false,
}) => {
  const [hovered, setHovered] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const dims = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  const handleClick = () => {
    const next = spinCount + 1;
    setSpinCount(next);
    setToast(easterEggs[(next - 1) % easterEggs.length]);
    setTimeout(() => setToast(null), 1500);
    onActivate?.();
  };

  return (
    <div className="relative inline-flex items-center">
      <motion.button
        type="button"
        aria-label="Diya Narula - DN monogram"
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={handleClick}
        animate={{ rotate: spinCount * 360 }}
        whileHover={{ scale: 1.08, rotate: spinCount * 360 - 5 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        className={`${dims} relative flex items-center justify-center rounded-[11px] cursor-pointer shadow-[0_6px_16px_-6px_rgba(24,22,20,0.4)] ${
          inverted
            ? 'bg-ivory text-ink'
            : 'bg-ink text-ivory hover:bg-[#231f1d]'
        } transition-colors`}
      >
        <svg viewBox="0 0 64 64" className="w-[78%] h-[78%]" fill="none">
          {/* Sculpted D */}
          <path
            d="M11 17H22.5C30.8 17 35 22.8 35 32C35 41.2 30.8 47 22.5 47H11V17Z"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Dynamic diagonal chicane N */}
          <motion.path
            d="M35 47V18.5L51.5 45.5V17"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={hovered ? { pathLength: [0.35, 1] } : { pathLength: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Playful Rosso Maranello apex spark dot */}
          <motion.circle
            cx="51.5"
            cy="17"
            r="4.8"
            fill="#B4222C"
            animate={
              hovered
                ? { scale: [1, 1.45, 1], y: [0, -2.5, 0] }
                : { scale: 1, y: 0 }
            }
            transition={{ duration: 0.45, ease: 'easeOut' }}
            style={{ transformOrigin: '51.5px 17px' }}
          />
        </svg>
      </motion.button>

      <AnimatePresence>
        {toast && (
          <motion.span
            initial={{ opacity: 0, y: -4, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -2, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className={`pointer-events-none absolute ${
              inverted ? 'bottom-full mb-2' : 'top-full mt-2'
            } left-0 px-2.5 py-1 rounded-full bg-ink text-ivory border border-white/15 font-mono text-[10.5px] whitespace-nowrap shadow-md z-50`}
          >
            {toast}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
};

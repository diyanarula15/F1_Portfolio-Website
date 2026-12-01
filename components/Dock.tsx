import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, LayoutGrid, Mail, Trophy, type LucideIcon } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

interface DockItem {
  id: string;
  label: string;
  Icon?: LucideIcon;
  monogram?: string;
}

const dockItems: DockItem[] = [
  { id: 'hero', label: 'Top', monogram: 'DN' },
  { id: 'work', label: 'Work', Icon: LayoutGrid },
  { id: 'experience', label: 'Podiums', Icon: Trophy },
  { id: 'desk', label: 'Desk', Icon: Camera },
  { id: 'contact', label: 'Say hi', Icon: Mail },
];

/**
 * Floating tactile spring dock inspired by Rauno Freiberg / macOS magnification.
 * Appears softly after leaving the top of the page so jumping anywhere takes 1 click.
 */
export const Dock: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick navigation dock"
          initial={{ y: 40, opacity: 0, scale: 0.92 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 30, opacity: 0, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          className="fixed bottom-5 inset-x-0 z-50 flex justify-center pointer-events-none"
        >
          <div className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-ink border border-white/12 shadow-[0_18px_40px_-12px_rgba(24,22,20,0.55)]">
            {dockItems.map((item) => {
              const Icon = item.Icon;
              const isHovered = hoveredId === item.id;
              return (
                <div key={item.id} className="relative flex flex-col items-center">
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        initial={{ opacity: 0, y: 4, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 2, scale: 0.9 }}
                        transition={{ duration: 0.14 }}
                        className="pointer-events-none absolute -top-9 px-2.5 py-1 rounded-full bg-ink text-ivory font-mono text-[10.5px] whitespace-nowrap border border-white/12 shadow-md"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="button"
                    aria-label={item.label}
                    onHoverStart={() => setHoveredId(item.id)}
                    onHoverEnd={() => setHoveredId(null)}
                    whileHover={{ scale: 1.24, y: -5 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                      item.monogram
                        ? 'bg-rosso text-ivory font-mono text-[11px] font-semibold tracking-tight'
                        : 'bg-white/10 hover:bg-white/20 text-ivory'
                    }`}
                  >
                    {item.monogram ? (
                      <span>{item.monogram}</span>
                    ) : (
                      Icon && <Icon className="w-[17px] h-[17px]" strokeWidth={1.85} />
                    )}
                  </motion.button>
                </div>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { scrollToSection } from '../utils/scroll';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Garage' },
  { id: 'experience', label: 'Track Record' },
  { id: 'contact', label: 'Pit Wall' },
];

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // A section is "active" while it crosses the middle band of the viewport.
    // (A visibility-ratio threshold breaks on sections taller than the screen.)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    // Sections mount inside the Canvas's HTML portal after the Navbar does,
    // so retry until they exist.
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const tryObserve = () => {
      if (cancelled) return;
      const elements = navItems.map((item) => document.getElementById(item.id));
      if (elements.every(Boolean)) {
        elements.forEach((el) => observer.observe(el!));
      } else {
        timer = setTimeout(tryObserve, 300);
      }
    };
    tryObserve();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const handleScrollTo = (id: string) => {
    scrollToSection(id);
  };

  return (
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      <div className="bg-[#0f0c29]/60 backdrop-blur-xl border border-white/10 rounded-full px-3 md:px-6 py-2 md:py-3 flex items-center gap-3 md:gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        
        {/* Logo / Home */}
        <button
           onClick={() => scrollToSection('hero')}
           className="w-8 h-8 bg-neon-pink rounded-full flex items-center justify-center font-display font-bold text-black text-sm italic shadow-[0_0_10px_#ff00cc] hover:scale-110 transition-transform"
        >
          D
        </button>

        <div className="h-6 w-[1px] bg-white/10"></div>

        {/* Links */}
        <div className="flex items-center gap-1 md:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`relative px-2.5 md:px-4 py-1.5 rounded-full text-[10px] md:text-xs font-mono tracking-wider whitespace-nowrap transition-all duration-300 ${
                  isActive 
                    ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(255,0,204,0.3)] border border-neon-pink/50' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label.toUpperCase()}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neon-pink shadow-[0_0_5px_#ff00cc]"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import { motion } from 'framer-motion';

import { scrollToSection } from './utils/scroll';
import { Navbar } from './components/Navbar';
import { BackgroundScene } from './components/BackgroundScene';
import { SectionWrapper } from './components/SectionWrapper';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { TrophyCabinet } from './components/TrophyCabinet';
import { TrackRecords } from './components/TrackRecords';
import { PitStop } from './components/PitStop';
import { Terminal } from './components/Terminal';

// Reports the real rendered height of the scrolled content so ScrollControls
// can size its scroll range to match (a fixed page count cuts off content on
// small screens, where sections stack much taller).
const MeasuredContent = ({ children, onHeight }: { children: React.ReactNode; onHeight: (h: number) => void }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const report = () => onHeight(el.scrollHeight);
    const observer = new ResizeObserver(report);
    observer.observe(el);
    window.addEventListener('resize', report);
    report();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', report);
    };
  }, [onHeight]);

  return <div ref={ref}>{children}</div>;
};

export default function App() {
  const [pages, setPages] = useState(9);

  const handleContentHeight = useCallback((height: number) => {
    const next = Math.max(1, Math.round((height / window.innerHeight) * 100) / 100);
    setPages((prev) => (Math.abs(prev - next) > 0.05 ? next : prev));
  }, []);

  const handleLaunch = () => {
    scrollToSection('about');
  };

  return (
    <div className="h-screen w-full bg-[#0f0c29] text-white selection:bg-neon-pink selection:text-white overflow-hidden">
      
      {/* 3D Background & Scroll Container */}
      <Canvas
        className="w-full h-full"
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ScrollControls pages={pages} damping={0.3}>

          {/* The Active Track Scene */}
          <BackgroundScene />

          {/* HTML Overlay Content */}
          <Scroll html style={{ width: '100%' }}>
            <MeasuredContent onHeight={handleContentHeight}>
              <>
                {/* Page 1: Hero */}
                <section id="hero" className="h-screen w-full flex items-center justify-center relative">
                  <div className="text-center px-4 z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                    >
                      <h2 className="font-mono text-neon-pink mb-4 tracking-[0.2em] text-sm md:text-base font-bold">
                        DIYA NARULA | CS & DESIGN @ IIIT DELHI
                      </h2>
                      <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight italic bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] leading-tight">
                        ENGINEERING<br/>SPEED & DESIGN
                      </h1>
                      
                      <motion.button
                        onClick={handleLaunch}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-12 group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-display font-bold tracking-tighter text-white transition-all duration-300 bg-neon-pink/10 border-2 border-neon-pink rounded-full hover:bg-neon-pink hover:text-black hover:shadow-[0_0_20px_#ff00cc]"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          LAUNCH CONTROL <span className="text-xl">→</span>
                        </span>
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Scroll hint */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
                  >
                    <span className="font-mono text-[10px] text-gray-500 tracking-[0.3em]">SCROLL TO RACE</span>
                    <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1"
                    >
                      <div className="w-1 h-2 rounded-full bg-neon-pink" />
                    </motion.div>
                  </motion.div>
                </section>

                {/* Page 2: About (Driver Profile) */}
                <SectionWrapper id="about" title="Driver Profile" subtitle="Bio & Identity" sector="1">
                  <About />
                </SectionWrapper>

                {/* Page 3: Telemetry (Stats) */}
                <SectionWrapper id="stats" title="Telemetry" subtitle="Performance Data" sector="2">
                  <TrackRecords />
                </SectionWrapper>

                {/* Page 4: Achievements */}
                <SectionWrapper id="achievements" title="Trophy Cabinet" subtitle="Race Results" sector="3">
                  <TrophyCabinet />
                </SectionWrapper>

                {/* Page 5: Projects */}
                <SectionWrapper id="projects" title="Starting Grid" subtitle="Featured Projects" sector="4">
                  <Projects />
                </SectionWrapper>

                {/* Page 6: Experience */}
                <SectionWrapper id="experience" title="Circuit Map" subtitle="Career Track" sector="5">
                  <Experience />
                </SectionWrapper>

                {/* Page 7: Pit Stop (Hobbies) */}
                <SectionWrapper id="pitstop" title="The Pit Stop" subtitle="Personality & Interests" sector="6">
                  <PitStop />
                </SectionWrapper>

                {/* Page 8: Contact */}
                <SectionWrapper id="contact" title="Pit Wall" subtitle="Comms Channel" sector="7">
                  <Contact />
                  <footer className="mt-20 py-8 border-t border-white/10 text-center">
                    <p className="font-mono text-xs text-gray-500">
                      © {new Date().getFullYear()} DIYA NARULA. BUILT WITH REACT & THREE.JS.
                    </p>
                  </footer>
                </SectionWrapper>
              </>

            </MeasuredContent>
          </Scroll>
        </ScrollControls>
      </Canvas>

      {/* UI Overlays (Outside Canvas) */}
      <Navbar />
      <Terminal />
      
    </div>
  );
}
import React from 'react';
import { MotionConfig } from 'framer-motion';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Experience } from './components/Experience';
import { Recognition } from './components/Recognition';
import { AboutSection } from './components/AboutSection';
import { BeyondScreen } from './components/BeyondScreen';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-bone text-ink">
        {/* Whisper-Subtle Rule-of-Thirds Architectural Swiss Grid Lines (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 hidden lg:block max-w-[1360px] mx-auto px-14"
        >
          <div className="w-full h-full grid grid-cols-12">
            <div className="col-span-4 border-r border-ink/[0.045]" />
            <div className="col-span-4 border-r border-ink/[0.045]" />
            <div className="col-span-4" />
          </div>
        </div>

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <Work />
          <Experience />
          <Recognition />
          <AboutSection />
          <BeyondScreen />
        </main>

        <Contact />
      </div>
    </MotionConfig>
  );
}

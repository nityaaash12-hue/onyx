import React, { useState, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Radar, Cpu, Crosshair } from 'lucide-react';
import { DOCTRINE_STEPS } from '../data/systemsData';

const ICONS = {
  SENSE: Radar,
  THINK: Cpu,
  ACT: Crosshair,
};

export default function DoctrineSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) setActiveIndex(0);
    else if (latest < 0.68) setActiveIndex(1);
    else setActiveIndex(2);
  });

  const activeStep = DOCTRINE_STEPS[activeIndex];

  return (
    <section
      id="doctrine"
      ref={containerRef}
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#09090C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-signal-orange mb-3">
            Operating Doctrine
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Sense. Think. Act.
          </h2>
          <p className="text-onyx-300 mt-4 text-base sm:text-lg leading-relaxed">
            Every Onyx Special Projects platform follows one disciplined architecture—grounded in local perception, deterministic reasoning, and strictly bounded execution.
          </p>
        </div>

        {/* Sticky Brewy-style Scrollytelling Split */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Scroll Steps */}
          <div className="lg:col-span-6 space-y-6">
            {DOCTRINE_STEPS.map((step, idx) => {
              const Icon = ICONS[step.key];
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={step.key}
                  onClick={() => setActiveIndex(idx)}
                  onViewportEnter={() => setActiveIndex(idx)}
                  viewport={{ amount: 0.6 }}
                  className={`cursor-pointer p-6 sm:p-8 rounded-sm border transition-all duration-500 ${
                    isActive
                      ? 'border-signal-orange/70 bg-[#111218] shadow-[0_0_40px_rgba(255,90,31,0.06)]'
                      : 'border-white/10 bg-white/[0.015] opacity-60 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs px-2 py-0.5 rounded-sm ${
                          isActive
                            ? 'bg-signal-orange text-black font-semibold'
                            : 'bg-white/10 text-onyx-300'
                        }`}
                      >
                        {step.index}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-onyx-300">
                        {step.key}
                      </span>
                    </div>
                    <Icon
                      className={`w-5 h-5 ${
                        isActive ? 'text-signal-orange' : 'text-onyx-400'
                      }`}
                    />
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-onyx-300 leading-relaxed">
                    {step.summary}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right Sticky Telemetry Console */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-sm border border-white/10 bg-[#0D0E12] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-onyx-400">
                  Architecture Loop // Phase {activeStep.index}
                </div>
                <div className="flex gap-1.5">
                  {DOCTRINE_STEPS.map((s, idx) => (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${s.key}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeIndex ? 'w-7 bg-signal-orange' : 'w-2.5 bg-white/15'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Dynamic SVG Loop Diagram */}
              <div className="relative py-6 px-4 rounded-sm bg-[#070709] border border-white/5 overflow-hidden">
                <div className="grid grid-cols-3 gap-3 items-center text-center relative z-10">
                  {['SENSE', 'THINK', 'ACT'].map((phase, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <div
                        key={phase}
                        className={`p-3 sm:p-4 rounded-sm border transition-all duration-500 ${
                          active
                            ? 'border-signal-orange bg-signal-orange/10 text-white'
                            : 'border-white/10 bg-white/[0.02] text-onyx-400'
                        }`}
                      >
                        <div className="font-mono text-[10px] tracking-[0.2em] mb-1">
                          0{idx + 1}
                        </div>
                        <div className="font-display text-sm sm:text-base font-semibold tracking-wider">
                          {phase}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-transparent via-signal-orange/40 to-transparent" />
                <div className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400">
                  Closed-loop industrial actuation · Human-commanded defence awareness
                </div>
              </div>

              {/* Dual Domain Mapping */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-sm border border-signal-orange/25 bg-signal-orange/[0.04]">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal-orange mb-2">
                    Industrial · Dust Suppression
                  </div>
                  <p className="text-xs sm:text-sm text-onyx-200 leading-relaxed">
                    {activeStep.industrial}
                  </p>
                </div>

                <div className="p-4 rounded-sm border border-[#7A8662]/35 bg-[#7A8662]/[0.06]">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A4B288] mb-2">
                    Defence Concept · OFPN
                  </div>
                  <p className="text-xs sm:text-sm text-onyx-200 leading-relaxed">
                    {activeStep.defence}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

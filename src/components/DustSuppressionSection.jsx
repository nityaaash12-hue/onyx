import React, { useState, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  DUST_SCROLL_STAGES,
  DUST_EXPLODED_PINS,
  DUST_TURNTABLE_ANGLES,
  DUST_ENVIRONMENTS,
} from '../data/systemsData';
import HardwareStage from './HardwareStage';
import DustPlumeSimulator from './DustPlumeSimulator';

export default function DustSuppressionSection() {
  const scrollRef = useRef(null);
  const [stageIndex, setStageIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.22) setStageIndex(0);
    else if (latest < 0.45) setStageIndex(1);
    else if (latest < 0.68) setStageIndex(2);
    else setStageIndex(3);
  });

  const activeStage = DUST_SCROLL_STAGES[stageIndex];

  return (
    <section
      id="dust-suppression"
      ref={scrollRef}
      className="relative py-24 sm:py-36 border-t border-white/10 bg-[#070709]"
    >
      <div className="pointer-events-none absolute top-0 right-0 w-[640px] h-[640px] bg-[radial-gradient(circle,rgba(255,90,31,0.06),transparent_65%)]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Product Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/10"
        >
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 bg-signal-orange text-black font-semibold rounded-sm">
                Product 01 · In Development
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-onyx-400">
                Autonomous Dust Suppression System
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Spray only where the dust plume is heading.
            </h2>
            <p className="text-onyx-300 mt-4 text-base sm:text-lg leading-relaxed">
              Conventional site sprinklers soak empty ground upwind while airborne dust escapes downwind. Our autonomous suppression system senses dust and wind in real time and turns a motorized mist ring to target the active plume.
            </p>
          </div>

          <div className="shrink-0 p-4 rounded-sm border border-white/10 bg-[#0D0E12] max-w-xs">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal-orange mb-1">
              Design Target
            </div>
            <div className="font-display text-sm text-white font-medium">
              360° Directional Ring Coverage
            </div>
            <p className="text-xs text-onyx-400 mt-1">
              Rotary mist actuation aligned dynamically to live wind heading. Currently in development.
            </p>
          </div>
        </motion.div>

        {/* Brewy-style Sticky Scrollytelling + Exploded Architectural Stage */}
        <div className="grid lg:grid-cols-12 gap-10 items-start mb-20">
          {/* Left Narrative Chapters */}
          <div className="lg:col-span-5 space-y-6">
            {DUST_SCROLL_STAGES.map((stage, idx) => {
              const isActive = idx === stageIndex;
              return (
                <motion.div
                  key={stage.id}
                  onClick={() => setStageIndex(idx)}
                  onViewportEnter={() => setStageIndex(idx)}
                  viewport={{ amount: 0.55 }}
                  className={`cursor-pointer p-6 sm:p-7 rounded-sm border transition-all duration-500 ${
                    isActive
                      ? 'border-signal-orange/80 bg-[#111218] shadow-[0_0_40px_rgba(255,90,31,0.07)]'
                      : 'border-white/10 bg-white/[0.015] opacity-60 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal-orange">
                      {stage.step}
                    </span>
                    <span className="font-mono text-[10px] text-onyx-400">
                      0{idx + 1} / 0{DUST_SCROLL_STAGES.length}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white mb-2.5">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-onyx-300 leading-relaxed mb-4">
                    {stage.description}
                  </p>
                  <ul className="space-y-2 border-t border-white/10 pt-3.5">
                    {stage.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-onyx-200"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-signal-orange shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Right Sticky Light-Plate Architectural CAD Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <HardwareStage
              stage={activeStage}
              pins={DUST_EXPLODED_PINS}
              angles={DUST_TURNTABLE_ANGLES}
              accent="orange"
              badgeText="INDUSTRIAL · IN DEVELOPMENT"
            />
          </div>
        </div>

        {/* Real-Time Canvas Plume & Wind Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <DustPlumeSimulator />
        </motion.div>

        {/* Deployment Environments */}
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-onyx-400 mb-5">
            Target Industrial Environments
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DUST_ENVIRONMENTS.map((env, idx) => (
              <motion.div
                key={env.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-5 rounded-sm border border-white/10 bg-[#0D0E12] hover:border-signal-orange/45 transition-colors"
              >
                <div className="font-mono text-[10px] text-signal-orange tracking-[0.2em] mb-2">
                  {env.code}
                </div>
                <h4 className="font-display text-lg font-medium text-white mb-2">
                  {env.title}
                </h4>
                <p className="text-xs sm:text-sm text-onyx-400 leading-relaxed">
                  {env.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

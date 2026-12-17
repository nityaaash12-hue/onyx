import React, { useState, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Lock } from 'lucide-react';
import {
  OFPN_SCROLL_STAGES,
  OFPN_EXPLODED_PINS,
  OFPN_TURNTABLE_ANGLES,
} from '../data/systemsData';
import HardwareStage from './HardwareStage';
import OfpnHudDemo from './OfpnHudDemo';

export default function OfpnSection() {
  const scrollRef = useRef(null);
  const [stageIndex, setStageIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.22) setStageIndex(0);
    else if (latest < 0.46) setStageIndex(1);
    else if (latest < 0.7) setStageIndex(2);
    else setStageIndex(3);
  });

  const activeStage = OFPN_SCROLL_STAGES[stageIndex];

  return (
    <section
      id="ofpn"
      ref={scrollRef}
      className="relative py-24 sm:py-36 border-t border-white/10 bg-[#09090C]"
    >
      <div className="pointer-events-none absolute top-20 left-0 w-[620px] h-[620px] bg-[radial-gradient(circle,rgba(122,134,98,0.08),transparent_65%)]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* OFPN Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/10"
        >
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 bg-[#7A8662] text-black font-semibold rounded-sm">
                Product 02 · Defence Concept
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-onyx-400">
                OFPN · Onyx Forward Post Network
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Shared threat picture. Strictly human command.
            </h2>
            <p className="text-onyx-300 mt-4 text-base sm:text-lg leading-relaxed">
              OFPN links acoustic-and-camera ground sentries, an aerial drone overlay, and a soldier helmet HUD so every threat detected across the post appears on every soldier’s display.
            </p>
          </div>

          {/* Human Command Invariant Callout */}
          <div className="shrink-0 p-4 rounded-sm border border-[#7A8662]/50 bg-[#7A8662]/10 max-w-sm">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B3C296] mb-1.5">
              <Lock className="w-3.5 h-3.5" />
              Command Invariant
            </div>
            <p className="font-display text-sm text-white font-medium leading-snug">
              A soldier makes every decision; the system never acts on its own.
            </p>
          </div>
        </motion.div>

        {/* Brewy-style Sticky Exploded Hardware Scrollytelling */}
        <div className="grid lg:grid-cols-12 gap-10 items-start mb-20">
          {/* Left Sticky Light-Plate Architectural Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 order-2 lg:order-1">
            <HardwareStage
              stage={activeStage}
              pins={OFPN_EXPLODED_PINS}
              angles={OFPN_TURNTABLE_ANGLES}
              accent="olive"
              badgeText="CONCEPT · NO AUTONOMOUS ACTION"
            />
          </div>

          {/* Right Scroll Narrative Chapters */}
          <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
            {OFPN_SCROLL_STAGES.map((stage, idx) => {
              const isActive = idx === stageIndex;
              return (
                <motion.div
                  key={stage.id}
                  onClick={() => setStageIndex(idx)}
                  onViewportEnter={() => setStageIndex(idx)}
                  viewport={{ amount: 0.55 }}
                  className={`cursor-pointer p-6 sm:p-7 rounded-sm border transition-all duration-500 ${
                    isActive
                      ? 'border-[#7A8662] bg-[#111317] shadow-[0_0_40px_rgba(122,134,98,0.08)]'
                      : 'border-white/10 bg-white/[0.015] opacity-60 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A4B288]">
                      {stage.step}
                    </span>
                    <span className="font-mono text-[10px] text-onyx-400">
                      0{idx + 1} / 0{OFPN_SCROLL_STAGES.length}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white mb-2.5">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-onyx-300 leading-relaxed mb-4">
                    {stage.description}
                  </p>
                  <ul className="space-y-2 border-t border-white/10 pt-3.5">
                    {stage.callouts.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-onyx-200"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#9BA882] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Three-Layer OFPN Architecture & Helmet HUD Demo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <OfpnHudDemo />
        </motion.div>
      </div>
    </section>
  );
}

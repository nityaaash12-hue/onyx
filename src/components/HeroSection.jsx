import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ShieldAlert, Wind } from 'lucide-react';
import { RENDERS } from '../data/systemsData';

export default function HeroSection() {
  const [activePlate, setActivePlate] = useState('dust');
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 700], [0, 90]);
  const opacityFade = useTransform(scrollY, [0, 520], [1, 0.18]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePlate((prev) => (prev === 'dust' ? 'ofpn' : 'dust'));
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-[#070709] bg-engineered-grid"
    >
      {/* Subtle radial spotlight behind hardware */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(255,90,31,0.07),transparent_55%),radial-gradient(ellipse_at_25%_20%,rgba(255,255,255,0.03),transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Editorial Column */}
        <motion.div
          style={{ opacity: opacityFade }}
          className="lg:col-span-6 space-y-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex flex-wrap items-center gap-3 px-3.5 py-1.5 border border-white/10 bg-white/[0.02] rounded-sm"
          >
            <span className="w-2 h-2 rounded-full bg-signal-orange" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-onyx-300">
              Onyx Special Projects
            </span>
            <span className="text-onyx-600">·</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-onyx-400">
              Public Release · Dec
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-[-0.03em] leading-[1.03] text-white">
              Autonomous systems for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-onyx-300 to-onyx-400">
                hostile environments.
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4 max-w-xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs sm:text-sm tracking-[0.26em] uppercase text-signal-orange font-medium">
              <span>Sense.</span>
              <span className="text-onyx-600">/</span>
              <span>Think.</span>
              <span className="text-onyx-600">/</span>
              <span>Act.</span>
            </div>
            <p className="text-onyx-300 text-base sm:text-lg leading-relaxed">
              We engineer field hardware built to operate where dust, weather, and uncertainty defeat standard machinery—translating live environmental sensing into disciplined, purpose-built response.
            </p>
          </motion.div>

          {/* Product Quick Navigation Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid sm:grid-cols-2 gap-3.5 pt-2"
          >
            <a
              href="#dust-suppression"
              onMouseEnter={() => setActivePlate('dust')}
              className={`group p-4 rounded-sm border transition-all duration-300 ${
                activePlate === 'dust'
                  ? 'border-signal-orange/70 bg-[#101116]'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-signal-orange">
                  01 · In Development
                </span>
                <Wind className="w-4 h-4 text-onyx-400 group-hover:text-signal-orange transition-colors" />
              </div>
              <div className="font-display text-sm font-medium text-white">
                Autonomous Dust Suppression
              </div>
              <p className="text-xs text-onyx-400 mt-1 leading-relaxed">
                Real-time dust & wind tracking with directional mist ring actuation.
              </p>
            </a>

            <a
              href="#ofpn"
              onMouseEnter={() => setActivePlate('ofpn')}
              className={`group p-4 rounded-sm border transition-all duration-300 ${
                activePlate === 'ofpn'
                  ? 'border-[#7A8662] bg-[#101116]'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9BA882]">
                  02 · Defence Concept
                </span>
                <ShieldAlert className="w-4 h-4 text-onyx-400 group-hover:text-[#9BA882] transition-colors" />
              </div>
              <div className="font-display text-sm font-medium text-white">
                OFPN Forward Post Network
              </div>
              <p className="text-xs text-onyx-400 mt-1 leading-relaxed">
                Sentries, drone overlay & helmet HUD. Soldiers make every decision.
              </p>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-2 flex items-center gap-4"
          >
            <a
              href="#doctrine"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-onyx-400 hover:text-white transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5 animate-bounce text-signal-orange" />
              Scroll to explore architecture
            </a>
          </motion.div>
        </motion.div>

        {/* Right Matte-Black Hardware Stage */}
        <motion.div
          style={{ y: yParallax }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-sm border border-white/10 bg-[#0E0E0E] overflow-hidden shadow-2xl">
            {/* Optical Rangefinder Corner Marks */}
            <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-white/30 z-20" />
            <div className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-white/30 z-20" />
            <div className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/30 z-20" />
            <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/30 z-20" />

            {/* Top HUD Strip */}
            <div className="relative z-20 flex items-center justify-between px-5 py-3 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    activePlate === 'dust' ? 'bg-signal-orange' : 'bg-[#7A8662]'
                  }`}
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-300">
                  {activePlate === 'dust'
                    ? 'SYSTEM 01 // DUST SUPPRESSION RING'
                    : 'SYSTEM 02 // OFPN GROUND SENTRY'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActivePlate('dust')}
                  className={`font-mono text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-wider transition-colors ${
                    activePlate === 'dust'
                      ? 'bg-signal-orange text-black font-semibold'
                      : 'text-onyx-400 hover:text-white bg-white/5'
                  }`}
                >
                  01
                </button>
                <button
                  type="button"
                  onClick={() => setActivePlate('ofpn')}
                  className={`font-mono text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-wider transition-colors ${
                    activePlate === 'ofpn'
                      ? 'bg-[#7A8662] text-black font-semibold'
                      : 'text-onyx-400 hover:text-white bg-white/5'
                  }`}
                >
                  02
                </button>
              </div>
            </div>

            {/* Hardware Render Viewport */}
            <div className="relative aspect-square sm:aspect-[5/4] bg-[#0E0E0E] flex items-center justify-center overflow-hidden">
              {/* Subtle optical scanline sweep */}
              <motion.div
                aria-hidden="true"
                animate={{ y: ['-100%', '220%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent z-10"
              />
              <motion.img
                key="dust-plate"
                src={RENDERS.dust.dark}
                alt="Autonomous Dust Suppression System CAD Render"
                initial={false}
                animate={{
                  opacity: activePlate === 'dust' ? 1 : 0,
                  scale: activePlate === 'dust' ? 1 : 1.03,
                }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="absolute inset-0 w-full h-full object-contain p-4"
              />
              <motion.img
                key="ofpn-plate"
                src={RENDERS.ofpn.dark}
                alt="OFPN Ground Sentry Concept CAD Render"
                initial={false}
                animate={{
                  opacity: activePlate === 'ofpn' ? 1 : 0,
                  scale: activePlate === 'ofpn' ? 1 : 1.03,
                }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="absolute inset-0 w-full h-full object-contain p-4"
              />

              {/* Subtle bottom gradient & functional label */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070709] via-[#070709]/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-[11px] font-mono text-onyx-300 z-20">
                <span>
                  {activePlate === 'dust'
                    ? 'SENSING MAST + DIRECTIONAL MIST RING'
                    : 'ACOUSTIC ARRAY + OPTICAL/THERMAL SENTRY'}
                </span>
                <span className="text-onyx-400 uppercase tracking-widest">
                  {activePlate === 'dust' ? 'IN DEVELOPMENT' : 'CONCEPT'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

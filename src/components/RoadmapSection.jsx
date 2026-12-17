import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileWarning } from 'lucide-react';
import { ROADMAP_ITEMS } from '../data/systemsData';

const CREDIBILITY_PILLARS = [
  'Subsystems are described strictly by operational function rather than commercial sales claims.',
  'Any quantitative target is explicitly labelled as a Design Target to reflect active engineering status.',
  'Autonomous industrial dust suppression and human-commanded OFPN concepts are clearly separated by maturity stage.',
  'Public documentation focuses strictly on functional purpose and mission boundaries, omitting internal engineering details.',
];

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#070709]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-14"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-signal-orange mb-3">
            Company Trajectory
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            What we do, make, and will make.
          </h2>
          <p className="text-onyx-300 mt-4 text-base sm:text-lg leading-relaxed">
            Onyx Special Projects exists to build field-ready autonomous systems with transparent engineering boundaries—moving deliberately from active industrial development to long-horizon defence concepts.
          </p>
        </motion.div>

        {/* Three-Column Trajectory */}
        <div className="grid lg:grid-cols-3 gap-6 mb-14">
          {ROADMAP_ITEMS.map((item, idx) => (
            <motion.div
              key={item.phase}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-sm border border-white/10 bg-[#0C0D11] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-white/10">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-onyx-400">
                    {item.phase}
                  </span>
                  <span
                    className={`font-mono text-[10px] tracking-[0.18em] uppercase ${item.accent}`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-onyx-300 leading-relaxed">{item.body}</p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400">
                0{idx + 1} // Onyx Special Projects
              </div>
            </motion.div>
          ))}
        </div>

        {/* Founder Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-sm border border-signal-orange/30 bg-gradient-to-br from-[#111218] to-[#0A0B0E] p-6 sm:p-8 mb-8"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal-orange mb-3">
            Founder’s Engineering Mandate
          </div>
          <blockquote className="font-display text-lg sm:text-2xl text-white font-medium leading-snug max-w-4xl">
            “Hostile environments expose shortcuts immediately. Whether suppressing airborne dust around an active crusher or putting forward threat awareness onto a soldier’s visor, credibility comes from disciplined engineering—never from overstated claims.”
          </blockquote>
          <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-onyx-400">
            Founder · Onyx Special Projects
          </div>
        </motion.div>

        {/* Engineering Credibility & Disclosure Standards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-sm border border-white/10 bg-[#0B0C10] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-onyx-200 mb-5">
            <FileWarning className="w-4 h-4 text-signal-orange" />
            Public Engineering Disclosure Standard
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {CREDIBILITY_PILLARS.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 p-4 rounded-sm border border-white/5 bg-[#070709]"
              >
                <CheckCircle2 className="w-4 h-4 text-signal-orange shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-onyx-300 leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

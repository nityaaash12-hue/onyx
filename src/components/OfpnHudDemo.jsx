import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, Eye, ShieldCheck, Lock, Volume2, Camera } from 'lucide-react';

const THREAT_EVENTS = [
  {
    id: 'sound',
    label: 'Sound Detection',
    source: 'Ground Sentry Alpha',
    modality: 'Acoustic Array',
    x: 150,
    y: 78,
    hudX: 165,
    hudY: 74,
    color: '#F59E0B',
    status: 'Acoustic bearing captured and projected to every soldier display.',
  },
  {
    id: 'camera',
    label: 'Camera Sighting',
    source: 'Ground Sentry Bravo',
    modality: 'Optical / Thermal Head',
    x: 365,
    y: 66,
    hudX: 385,
    hudY: 64,
    color: '#FF5A1F',
    status: 'Visual/thermal frame verified on sentry post and shared across squad.',
  },
  {
    id: 'overlay',
    label: 'Drone Overlay Track',
    source: 'Overhead Drone Overlay',
    modality: 'Aerial Terrain Context',
    x: 455,
    y: 132,
    hudX: 465,
    hudY: 112,
    color: '#A4B288',
    status: 'Overhead drone overlay correlated with ground sentry bearings.',
  },
];

export default function OfpnHudDemo() {
  const [showSentries, setShowSentries] = useState(true);
  const [showDrone, setShowDrone] = useState(true);
  const [showHud, setShowHud] = useState(true);
  const [activeThreatId, setActiveThreatId] = useState('sound');

  const activeThreat =
    THREAT_EVENTS.find((t) => t.id === activeThreatId) || THREAT_EVENTS[0];

  return (
    <div className="rounded-sm border border-white/10 bg-[#0B0C10] p-6 sm:p-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A4B288] mb-1.5">
            Interactive Concept Architecture · Zero Autonomous Action
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            From Ground Sentries &amp; Drone Overlay to Every Helmet HUD
          </h3>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm border border-[#7A8662]/50 bg-[#7A8662]/15 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6D4AA]">
          <Lock className="w-3.5 h-3.5" />
          Soldier Makes Every Decision
        </div>
      </div>

      {/* Three Functional Layer Toggles */}
      <div className="grid md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setShowSentries((v) => !v)}
          className={`p-5 rounded-sm border text-left transition-all ${
            showSentries
              ? 'border-[#7A8662] bg-[#7A8662]/10'
              : 'border-white/10 bg-[#070709] opacity-55'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B3C296]">
              Layer 01 · {showSentries ? 'Active' : 'Hidden'}
            </span>
            <Radio className="w-4 h-4 text-[#9BA882]" />
          </div>
          <div className="font-display text-lg font-medium text-white mb-1.5">
            Ground Sentries
          </div>
          <p className="text-xs sm:text-sm text-onyx-300 leading-relaxed">
            Detect threats continuously by sound and camera from forward perimeter posts.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setShowDrone((v) => !v)}
          className={`p-5 rounded-sm border text-left transition-all ${
            showDrone
              ? 'border-[#7A8662] bg-[#7A8662]/10'
              : 'border-white/10 bg-[#070709] opacity-55'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B3C296]">
              Layer 02 · {showDrone ? 'Active' : 'Hidden'}
            </span>
            <Eye className="w-4 h-4 text-[#9BA882]" />
          </div>
          <div className="font-display text-lg font-medium text-white mb-1.5">
            Drone Overlay
          </div>
          <p className="text-xs sm:text-sm text-onyx-300 leading-relaxed">
            Correlates overhead aerial perspective with ground sentry bearings across the terrain.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setShowHud((v) => !v)}
          className={`p-5 rounded-sm border text-left transition-all ${
            showHud
              ? 'border-[#7A8662] bg-[#7A8662]/10'
              : 'border-white/10 bg-[#070709] opacity-55'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B3C296]">
              Layer 03 · {showHud ? 'Active' : 'Hidden'}
            </span>
            <ShieldCheck className="w-4 h-4 text-[#9BA882]" />
          </div>
          <div className="font-display text-lg font-medium text-white mb-1.5">
            Helmet HUD
          </div>
          <p className="text-xs sm:text-sm text-onyx-300 leading-relaxed">
            Puts every threat on every soldier’s display. System informs; the soldier decides.
          </p>
        </button>
      </div>

      {/* Interactive Sector + Visor HUD Simulation */}
      <div className="rounded-sm border border-white/10 bg-[#060708] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400 mr-1">
              Simulate Contact:
            </span>
            {THREAT_EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setActiveThreatId(ev.id)}
                className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-sm border transition-colors ${
                  activeThreatId === ev.id
                    ? 'border-[#9BA882] bg-[#7A8662]/20 text-white'
                    : 'border-white/10 bg-white/[0.02] text-onyx-400 hover:text-white'
                }`}
              >
                {ev.id === 'sound' && <Volume2 className="w-3 h-3 text-amber-400" />}
                {ev.id === 'camera' && <Camera className="w-3 h-3 text-[#FF5A1F]" />}
                {ev.id === 'overlay' && <Eye className="w-3 h-3 text-[#A4B288]" />}
                {ev.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A4B288]">
            Autonomous Action: Disabled By Design
          </span>
        </div>

        {/* Visor SVG Display */}
        <div className="relative h-56 sm:h-64 rounded-sm border border-[#7A8662]/30 bg-[radial-gradient(ellipse_at_center,rgba(122,134,98,0.14)_0%,#050607_78%)] overflow-hidden flex items-center justify-center">
          <div className="pointer-events-none absolute inset-0 bg-engineered-grid opacity-30" />

          <svg viewBox="0 0 600 190" className="w-full h-full max-w-3xl">
            {/* Visor horizon & center reticle */}
            <line
              x1="40"
              y1="95"
              x2="560"
              y2="95"
              stroke="rgba(164,178,136,0.22)"
              strokeDasharray="4 6"
            />
            <circle
              cx="300"
              cy="95"
              r="46"
              fill="none"
              stroke="rgba(164,178,136,0.35)"
              strokeWidth="1"
            />
            <path
              d="M286,95 L314,95 M300,81 L300,109"
              stroke="rgba(164,178,136,0.45)"
              strokeWidth="1"
            />

            {/* Drone Overlay Sweep */}
            {showDrone && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <rect
                  x="90"
                  y="24"
                  width="420"
                  height="136"
                  fill="none"
                  stroke="rgba(164,178,136,0.22)"
                  strokeDasharray="6 6"
                />
                <motion.g
                  animate={{ x: [0, 420, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                >
                  <line
                    x1="90"
                    x2="90"
                    y1="24"
                    y2="160"
                    stroke="rgba(164,178,136,0.5)"
                    strokeWidth="1.5"
                  />
                </motion.g>
                <text
                  x="100"
                  y="38"
                  fill="#A4B288"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono"
                >
                  DRONE OVERLAY CORRELATION ACTIVE
                </text>
              </motion.g>
            )}

            {/* Sentry Nodes & Threat Markers on Helmet HUD */}
            {showHud &&
              THREAT_EVENTS.map((ev) => {
                const isSelected = ev.id === activeThreatId;
                const isSentryVisible =
                  ev.id === 'overlay' ? showDrone : showSentries;
                if (!isSentryVisible) return null;

                return (
                  <g
                    key={ev.id}
                    transform={`translate(${ev.hudX}, ${ev.hudY})`}
                    onClick={() => setActiveThreatId(ev.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <motion.circle
                        r="20"
                        fill="none"
                        stroke={ev.color}
                        strokeWidth="1"
                        animate={{ scale: [0.85, 1.35], opacity: [0.8, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                      />
                    )}
                    {ev.id === 'sound' && (
                      <polygon
                        points="0,-11 11,9 -11,9"
                        fill={isSelected ? 'rgba(245,158,11,0.18)' : 'none'}
                        stroke={ev.color}
                        strokeWidth="1.75"
                      />
                    )}
                    {ev.id === 'camera' && (
                      <rect
                        x="-10"
                        y="-10"
                        width="20"
                        height="20"
                        fill={isSelected ? 'rgba(255,90,31,0.18)' : 'none'}
                        stroke={ev.color}
                        strokeWidth="1.75"
                      />
                    )}
                    {ev.id === 'overlay' && (
                      <circle
                        r="10"
                        fill={isSelected ? 'rgba(164,178,136,0.2)' : 'none'}
                        stroke={ev.color}
                        strokeWidth="1.75"
                      />
                    )}
                    <text
                      x="0"
                      y="25"
                      textAnchor="middle"
                      fill={ev.color}
                      fontSize="9"
                      fontFamily="JetBrains Mono"
                    >
                      {ev.label.toUpperCase()}
                    </text>
                  </g>
                );
              })}

            {!showHud && (
              <text
                x="300"
                y="98"
                textAnchor="middle"
                fill="#8B909E"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                HELMET HUD LAYER HIDDEN — TOGGLE LAYER 03 TO PROJECT THREATS
              </text>
            )}
          </svg>

          <div className="absolute bottom-2.5 inset-x-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-onyx-300">
            <span>EVERY THREAT ON EVERY SOLDIER’S DISPLAY</span>
            <span className="text-white">SYSTEM NEVER ACTS ON ITS OWN</span>
          </div>
        </div>

        {/* Selected Threat Advisory Readout */}
        <div className="p-4 rounded-sm border border-[#7A8662]/30 bg-[#0C0E10] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A4B288]">
              Advisory Readout // {activeThreat.source} ({activeThreat.modality})
            </div>
            <p className="text-xs sm:text-sm text-onyx-200 mt-1">
              {activeThreat.status}
            </p>
          </div>
          <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-sm bg-white/5 border border-white/10 text-white">
            Decision: Soldier Only
          </div>
        </div>
      </div>
    </div>
  );
}

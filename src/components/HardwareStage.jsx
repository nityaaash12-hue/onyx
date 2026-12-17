import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveHorizontal, Crosshair, RotateCw } from 'lucide-react';

export default function HardwareStage({
  stage,
  pins = [],
  angles = [],
  accent = 'orange', // 'orange' | 'olive'
  badgeText = 'FUNCTIONAL CAD VIEW',
}) {
  const [selectedPinId, setSelectedPinId] = useState(pins[0]?.id || null);
  const [overrideAngleId, setOverrideAngleId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartIdx = useRef(0);

  const isExploded = !overrideAngleId && stage.id === 'exploded';
  const activeAngleObj = overrideAngleId
    ? angles.find((a) => a.id === overrideAngleId)
    : null;
  const displayImage = activeAngleObj ? activeAngleObj.image : stage.image;
  const displayCaption = activeAngleObj ? activeAngleObj.note : stage.caption;
  const showPins =
    (isExploded || overrideAngleId === 'exploded') && pins.length > 0;

  const activePin = pins.find((p) => p.id === selectedPinId) || pins[0];

  const accentBg = accent === 'orange' ? 'bg-[#FF5A1F]' : 'bg-[#7A8662]';
  const accentText = accent === 'orange' ? 'text-[#FF5A1F]' : 'text-[#5E6B47]';
  const accentBorder =
    accent === 'orange' ? 'border-[#FF5A1F]' : 'border-[#7A8662]';

  // Drag-to-orbit angle scrubbing across available CAD renders
  const handlePointerDown = (e) => {
    if (angles.length === 0) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    const currentIdx = overrideAngleId
      ? Math.max(
          0,
          angles.findIndex((a) => a.id === overrideAngleId)
        )
      : 0;
    dragStartIdx.current = currentIdx;
  };

  const handlePointerMove = (e) => {
    if (!isDragging || angles.length === 0) return;
    const deltaX = e.clientX - dragStartX.current;
    const stepShift = Math.round(deltaX / 45);
    const nextIdx =
      (((dragStartIdx.current + stepShift) % angles.length) + angles.length) %
      angles.length;
    setOverrideAngleId(angles[nextIdx].id);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="rounded-sm border border-black/15 bg-[#F4F4F1] text-[#111216] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
      {/* Top Architectural Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-black/10 bg-[#ECECE7]">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#323642]">
          <span className={`w-2 h-2 rounded-full ${accentBg}`} />
          <span>{overrideAngleId ? `TURNTABLE // ${activeAngleObj?.label}` : stage.step}</span>
        </div>

        <div className="flex items-center gap-2">
          {overrideAngleId && (
            <button
              type="button"
              onClick={() => setOverrideAngleId(null)}
              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-black text-white hover:opacity-85 transition-opacity"
            >
              <RotateCw className="w-2.5 h-2.5" />
              Sync Scroll
            </button>
          )}
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C6170]">
            {badgeText}
          </span>
        </div>
      </div>

      {/* Main Seamless Drafting Sheet Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative aspect-square bg-[#F7F7F4] select-none overflow-hidden flex items-center justify-center ${
          angles.length > 0 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {/* Subtle Drafting Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.045) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Corner Engineering Reticles */}
        <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-black/25" />
        <div className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-black/25" />
        <div className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-black/25" />
        <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-black/25" />

        {/* Drag-to-orbit hint */}
        {angles.length > 0 && (
          <div className="pointer-events-none absolute top-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/[0.06] border border-black/10 font-mono text-[9px] uppercase tracking-[0.18em] text-[#454A57]">
            <MoveHorizontal className="w-3 h-3" />
            Drag or select angle
          </div>
        )}

        {/* 1:1 Square Alignment Box matching CAD render aspect ratio so callout pins stay pixel-locked */}
        <div className="relative w-full h-full p-5 sm:p-7">
          <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={displayImage}
                src={displayImage}
                alt={displayCaption}
                draggable={false}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full h-full object-contain mix-blend-multiply pointer-events-none"
              />
            </AnimatePresence>

            {/* Interactive Exploded Callout Hotspots */}
            {showPins && (
              <div className="absolute inset-0 z-20">
                {pins.map((pin) => {
                  const active = activePin?.id === pin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPinId(pin.id);
                      }}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      aria-label={`Inspect ${pin.title}`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                    >
                      <span
                        className={`absolute inset-0 -m-2 rounded-full animate-ping opacity-35 ${accentBg}`}
                      />
                      <span
                        className={`relative flex items-center justify-center w-6 h-6 rounded-full border-2 border-white shadow-md transition-transform ${
                          active
                            ? `${accentBg} text-white scale-115`
                            : 'bg-[#16181F] text-white group-hover:scale-110'
                        }`}
                      >
                        <Crosshair className="w-3 h-3" />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active Exploded Pin Functional Readout */}
      {showPins && activePin && (
        <motion.div
          key={activePin.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`px-4 sm:px-5 py-3.5 border-t border-black/10 bg-[#ECECE7] flex flex-col sm:flex-row sm:items-center justify-between gap-2`}
        >
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${accentText}`}>
                {activePin.code}
              </span>
              <span className="font-display text-sm font-semibold text-[#111216]">
                {activePin.title}
              </span>
            </div>
            <p className="text-xs text-[#454A57] mt-0.5 leading-relaxed">
              {activePin.functionText}
            </p>
          </div>
          <span className={`shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] px-2 py-1 border rounded-sm ${accentBorder} ${accentText}`}>
            By Function Only
          </span>
        </motion.div>
      )}

      {/* Multi-Angle Turntable Strip */}
      {angles.length > 0 && (
        <div className="px-3 sm:px-4 py-2.5 border-t border-black/10 bg-[#E6E6E0] flex items-center gap-1.5 overflow-x-auto">
          {angles.map((ang) => {
            const isSelected = overrideAngleId === ang.id;
            return (
              <button
                key={ang.id}
                type="button"
                onClick={() => setOverrideAngleId(ang.id)}
                className={`shrink-0 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-sm transition-colors ${
                  isSelected
                    ? `${accentBg} text-white font-semibold`
                    : 'bg-black/[0.06] text-[#323642] hover:bg-black/15'
                }`}
              >
                {ang.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Caption Bar */}
      <div className="px-4 sm:px-5 py-2.5 border-t border-black/10 bg-[#F4F4F1] flex items-center justify-between gap-4 text-[11px] font-mono text-[#454A57]">
        <span className="truncate">{displayCaption}</span>
        <span className="shrink-0 text-[10px] uppercase tracking-widest text-[#111216] font-semibold">
          CAD PLATE
        </span>
      </div>
    </div>
  );
}

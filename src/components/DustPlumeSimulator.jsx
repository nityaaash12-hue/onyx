import React, { useState, useEffect, useRef } from 'react';
import { Wind, Compass, Play, Pause, RotateCw, Droplets } from 'lucide-react';

const COMPASS_PRESETS = [
  { label: 'N', deg: 0 },
  { label: 'NE', deg: 45 },
  { label: 'E', deg: 90 },
  { label: 'SE', deg: 135 },
  { label: 'S', deg: 180 },
  { label: 'SW', deg: 225 },
  { label: 'W', deg: 270 },
  { label: 'NW', deg: 315 },
];

export default function DustPlumeSimulator() {
  const [windDeg, setWindDeg] = useState(55);
  const [autoDrift, setAutoDrift] = useState(true);
  const [mode, setMode] = useState('targeted'); // 'targeted' | 'conventional'
  const [dustLoad, setDustLoad] = useState('high'); // 'moderate' | 'high'

  const canvasRef = useRef(null);
  const stateRef = useRef({
    windDeg: 55,
    ringDeg: 55,
    mode: 'targeted',
    dustLoad: 'high',
    dustParticles: [],
    mistParticles: [],
  });

  useEffect(() => {
    stateRef.current.windDeg = windDeg;
  }, [windDeg]);

  useEffect(() => {
    stateRef.current.mode = mode;
  }, [mode]);

  useEffect(() => {
    stateRef.current.dustLoad = dustLoad;
  }, [dustLoad]);

  useEffect(() => {
    if (!autoDrift) return;
    const timer = setInterval(() => {
      setWindDeg((prev) => (prev + 0.5) % 360);
    }, 45);
    return () => clearInterval(timer);
  }, [autoDrift]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const size = 400;
    const cx = size / 2;
    const cy = size / 2;

    const shortestAngleDiff = (target, current) => {
      let diff = ((target - current + 540) % 360) - 180;
      return diff;
    };

    const tick = () => {
      const s = stateRef.current;

      // Smoothly slew motorized ring toward wind heading
      const diff = shortestAngleDiff(s.windDeg, s.ringDeg);
      s.ringDeg = (s.ringDeg + diff * 0.085 + 360) % 360;

      // Convert compass degrees (0 = North/Up) to canvas radians
      const windRad = ((s.windDeg - 90) * Math.PI) / 180;
      const ringRad = ((s.ringDeg - 90) * Math.PI) / 180;

      // Spawn dust particles from central chute
      const spawnCount = s.dustLoad === 'high' ? 4 : 2;
      for (let i = 0; i < spawnCount; i++) {
        const spread = (Math.random() - 0.5) * 0.52;
        const speed = 1.15 + Math.random() * 1.1;
        const angle = windRad + spread;
        const startOffset = 18 + Math.random() * 10;
        s.dustParticles.push({
          x: cx + Math.cos(angle) * startOffset,
          y: cy + Math.sin(angle) * startOffset,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 2.2 + Math.random() * 3.5,
          life: 1.0,
          suppressed: false,
        });
      }

      // Spawn mist particles
      if (s.mode === 'targeted') {
        for (let i = 0; i < 5; i++) {
          const spread = (Math.random() - 0.5) * 0.62;
          const nozzleAngle = ringRad + spread;
          const speed = 1.85 + Math.random() * 0.9;
          s.mistParticles.push({
            x: cx + Math.cos(nozzleAngle) * 58,
            y: cy + Math.sin(nozzleAngle) * 58,
            vx: Math.cos(nozzleAngle) * speed,
            vy: Math.sin(nozzleAngle) * speed,
            r: 1.4 + Math.random() * 1.6,
            life: 1.0,
          });
        }
      } else {
        // Conventional indiscriminate 360 spray
        for (let i = 0; i < 6; i++) {
          const nozzleAngle = Math.random() * Math.PI * 2;
          const speed = 1.25 + Math.random() * 0.65;
          s.mistParticles.push({
            x: cx + Math.cos(nozzleAngle) * 58,
            y: cy + Math.sin(nozzleAngle) * 58,
            vx: Math.cos(nozzleAngle) * speed,
            vy: Math.sin(nozzleAngle) * speed,
            r: 1.2 + Math.random() * 1.4,
            life: 0.78,
          });
        }
      }

      // Update particles & check mist-dust interaction
      s.mistParticles = s.mistParticles.filter((m) => {
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.022;
        return m.life > 0;
      });

      s.dustParticles = s.dustParticles.filter((d) => {
        d.x += d.vx;
        d.y += d.vy;
        // Check proximity to active mist droplets
        if (!d.suppressed) {
          for (let j = 0; j < s.mistParticles.length; j++) {
            const m = s.mistParticles[j];
            const dx = d.x - m.x;
            const dy = d.y - m.y;
            if (dx * dx + dy * dy < 165) {
              d.suppressed = true;
              d.vx *= 0.4;
              d.vy *= 0.4;
              break;
            }
          }
        }
        d.life -= d.suppressed ? 0.065 : 0.0095;
        const distSq = (d.x - cx) ** 2 + (d.y - cy) ** 2;
        return d.life > 0 && distSq < 185 * 185;
      });

      // Draw frame
      ctx.clearRect(0, 0, size, size);

      // Subtle radar rings
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      [62, 105, 148].forEach((radius) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Axis hairlines
      ctx.beginPath();
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, size - 16);
      ctx.moveTo(16, cy);
      ctx.lineTo(size - 16, cy);
      ctx.stroke();

      // Compass labels
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('N', cx, 14);
      ctx.fillText('S', cx, size - 6);
      ctx.fillText('W', 12, cy + 3);
      ctx.fillText('E', size - 12, cy + 3);

      // Draw dust particles
      for (const d of s.dustParticles) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.suppressed
          ? `rgba(56, 189, 248, ${d.life * 0.35})`
          : `rgba(180, 186, 198, ${d.life * 0.42})`;
        ctx.fill();
      }

      // Draw mist particles
      for (const m of s.mistParticles) {
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${m.life * 0.72})`;
        ctx.fill();
      }

      // Motorized Ring Perimeter
      ctx.beginPath();
      ctx.arc(cx, cy, 58, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Active Nozzle Sector Arc (Targeted mode)
      if (s.mode === 'targeted') {
        ctx.beginPath();
        ctx.arc(cx, cy, 58, ringRad - 0.4, ringRad + 0.4);
        ctx.strokeStyle = '#FF5A1F';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Rotary drive housing dot on ring
        const dx = cx + Math.cos(ringRad) * 58;
        const dy = cy + Math.sin(ringRad) * 58;
        ctx.beginPath();
        ctx.arc(dx, dy, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#0B0C10';
        ctx.fill();
        ctx.strokeStyle = '#FF5A1F';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, 58, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56,189,248,0.65)';
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      // Central Square Chute
      ctx.fillStyle = '#14161D';
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 1.5;
      ctx.fillRect(cx - 26, cy - 26, 52, 52);
      ctx.strokeRect(cx - 26, cy - 26, 52, 52);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('CHUTE', cx, cy + 3);

      // Sensing Mast Marker on Left
      ctx.beginPath();
      ctx.arc(34, cy, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#14161D';
      ctx.fill();
      ctx.strokeStyle = '#FF5A1F';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(34, cy, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#10B981';
      ctx.fill();
      ctx.fillStyle = '#94A3B8';
      ctx.fillText('MAST', 34, cy + 20);

      // Wind Vector Arrow
      const wx1 = cx + Math.cos(windRad) * 76;
      const wy1 = cy + Math.sin(windRad) * 76;
      const wx2 = cx + Math.cos(windRad) * 144;
      const wy2 = cy + Math.sin(windRad) * 144;
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(wx1, wy1);
      ctx.lineTo(wx2, wy2);
      ctx.strokeStyle = 'rgba(236,238,242,0.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="rounded-sm border border-white/10 bg-[#0A0B0F] text-[#ECEEF2] p-6 sm:p-8 shadow-2xl">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5A1F]">
            <Wind className="w-3.5 h-3.5" />
            Interactive Plume Simulation · Design Target Behavior
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Spray only where the dust plume is heading.
          </h3>

          <p className="text-sm text-[#B5BAC7] leading-relaxed">
            Compare Onyx’s real-time directional mist ring against a conventional fixed perimeter spray. Adjust wind direction to see the ring rotate and track the escaping dust plume without soaking clean upwind ground.
          </p>

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode('targeted')}
              className={`p-3 rounded-sm border text-left transition-colors ${
                mode === 'targeted'
                  ? 'border-[#FF5A1F] bg-[#FF5A1F]/15 text-white'
                  : 'border-white/10 bg-white/[0.02] text-[#8B909E] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider">
                <RotateCw className="w-3 h-3 text-[#FF5A1F]" />
                Onyx Targeted Ring
              </div>
              <div className="text-[11px] opacity-80 mt-1">
                Tracks plume vector
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMode('conventional')}
              className={`p-3 rounded-sm border text-left transition-colors ${
                mode === 'conventional'
                  ? 'border-sky-400 bg-sky-400/15 text-white'
                  : 'border-white/10 bg-white/[0.02] text-[#8B909E] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider">
                <Droplets className="w-3 h-3 text-sky-400" />
                Fixed 360° Spray
              </div>
              <div className="text-[11px] opacity-80 mt-1">
                Sprays upwind & downwind
              </div>
            </button>
          </div>

          {/* Wind Heading Controls */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#B5BAC7] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#FF5A1F]" />
                Wind Heading: <strong className="text-white">{Math.round(windDeg)}°</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDustLoad((d) => (d === 'high' ? 'moderate' : 'high'))
                  }
                  className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1.5 rounded-sm border border-white/15 bg-white/5 text-[#B5BAC7] hover:text-white"
                >
                  Plume: {dustLoad}
                </button>
                <button
                  type="button"
                  onClick={() => setAutoDrift((v) => !v)}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-sm border border-white/15 bg-white/5 hover:border-[#FF5A1F] text-white transition-colors"
                >
                  {autoDrift ? (
                    <>
                      <Pause className="w-3 h-3 text-[#FF5A1F]" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-[#FF5A1F]" /> Drift
                    </>
                  )}
                </button>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={359}
              value={Math.round(windDeg)}
              onChange={(e) => {
                setAutoDrift(false);
                setWindDeg(Number(e.target.value));
              }}
              aria-label="Wind Direction Degrees"
              className="w-full accent-[#FF5A1F] cursor-pointer"
            />

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {COMPASS_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setAutoDrift(false);
                    setWindDeg(preset.deg);
                  }}
                  className={`font-mono text-[10px] py-1.5 rounded-sm border transition-colors ${
                    Math.abs(windDeg - preset.deg) < 15
                      ? 'border-[#FF5A1F] bg-[#FF5A1F]/15 text-white'
                      : 'border-white/10 bg-white/[0.02] text-[#8B909E] hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Canvas Viewport */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative w-full max-w-[420px] aspect-square rounded-sm border border-white/10 bg-[#060709] p-3 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={400}
              height={400}
              className="w-full h-full"
            />
            <div className="absolute bottom-2.5 inset-x-3.5 flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-[#8B909E]">
              <span>ORANGE ARC: ACTIVE NOZZLE SECTOR</span>
              <span>BLUE PARTICLES: SUPPRESSED DUST</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

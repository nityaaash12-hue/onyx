import React from 'react';
import onyxLogoImg from '../assets/onyx-logo.png';

/**
 * Onyx Special Projects primary geometric delta emblem.
 */
export default function OnyxLogo({ className = 'w-9 h-9', showWordmark = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative shrink-0 overflow-hidden rounded-sm bg-[#0D0D0D] border border-white/10 ${className}`}
      >
        <img
          src={onyxLogoImg}
          alt="Onyx Special Projects Logo"
          className="w-full h-full object-contain scale-115 mix-blend-lighten"
        />
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-semibold tracking-[0.22em] text-onyx-100 uppercase">
            Onyx
          </span>
          <span className="font-mono text-[10px] tracking-[0.26em] text-onyx-400 uppercase mt-0.5">
            Special Projects
          </span>
        </div>
      )}
    </div>
  );
}

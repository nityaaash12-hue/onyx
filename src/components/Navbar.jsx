import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import OnyxLogo from './OnyxLogo';

const NAV_LINKS = [
  { label: 'Doctrine', href: '#doctrine' },
  { label: 'Dust Suppression', href: '#dust-suppression' },
  { label: 'OFPN Concept', href: '#ofpn' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070709]/85 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Top engineered scroll progress hairline */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-[#FF5A1F] via-amber-400 to-[#7A8662] origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="focus:outline-none">
          <OnyxLogo className="w-9 h-9" showWordmark />
        </a>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-onyx-300 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <span className="hidden xl:inline-flex items-center gap-2 whitespace-nowrap font-mono text-[10px] tracking-[0.18em] uppercase text-onyx-400 border border-white/10 bg-white/[0.02] px-3 py-1.5 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-orange animate-pulse" />
            Sense · Think · Act
          </span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-onyx-100 border border-white/20 hover:border-signal-orange hover:text-signal-orange px-3.5 py-1.5 rounded-sm transition-colors"
          >
            Briefing
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 text-onyx-300 hover:text-white"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile & Tablet drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0B0E]/95 backdrop-blur-xl border-b border-white/10 px-6 py-5 space-y-4">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block font-mono text-xs uppercase tracking-[0.2em] text-onyx-300 hover:text-white py-1"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

import React, { useState } from 'react';
import type { PortfolioData } from '../../types';
import { FullscreenMenu } from './FullscreenMenu';
import { Menu, UserCheck } from 'lucide-react';

interface HeaderNavProps {
  data: PortfolioData;
  onOpenAdmin: () => void;
  onOpenResume: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ data, onOpenAdmin, onOpenResume }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top Floating Controls */}
      <header className="fixed top-0 left-0 right-0 z-40 p-4 sm:p-8 pointer-events-none flex items-center justify-between">
        {/* Top-Left: Branding logo / name */}
        <a
          href="#hero"
          data-cursor="HOME"
          className="pointer-events-auto group flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full glass-card border border-white/10 hover:border-white/30 transition-all backdrop-blur-md shadow-2xl max-w-[60vw] sm:max-w-none"
        >
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-accent group-hover:scale-125 transition-transform shrink-0" />
          <span className="text-[10px] sm:text-xs font-black tracking-widest uppercase font-mono text-white truncate">
            SONIGARA TIRTH <span className="text-indigo-400 font-normal hidden sm:inline">/ TS</span>
          </span>
        </a>

        {/* Top-Right: MENU & ADMIN CTA */}
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            onClick={onOpenAdmin}
            data-cursor="ADMIN"
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full glass-card border border-white/10 hover:border-indigo-500/40 text-xs font-mono text-gray-300 hover:text-white transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            CMS
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            data-cursor="MENU"
            className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white text-black font-extrabold text-xs tracking-wider uppercase shadow-xl hover:bg-indigo-400 hover:text-white transition-all transform hover:scale-105 active:scale-95"
          >
            <Menu size={16} className="group-hover:rotate-90 transition-transform duration-300" />
            <span>MENU</span>
          </button>
        </div>
      </header>

      {/* Bottom Floating Indicators */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-4 sm:p-8 pointer-events-none hidden md:flex items-center justify-between text-[11px] font-mono text-gray-400">
        {/* Bottom-Left: Live Availability Badge */}
        <div className="pointer-events-auto px-4 py-2 rounded-full glass-card border border-white/10 backdrop-blur-md flex items-center gap-2.5 text-white">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <UserCheck size={14} className="text-emerald-400" />
          <span className="font-semibold">{data.profile.availability.toUpperCase()}</span>
        </div>

        {/* Bottom-Right: Current Year / Location */}
        <div className="pointer-events-auto px-4 py-2 rounded-full glass-card border border-white/10 backdrop-blur-md flex items-center gap-3 text-gray-300">
          <span>{data.profile.location.toUpperCase()}</span>
          <span className="w-1 h-1 rounded-full bg-gray-500" />
          <span className="text-white font-bold">2026</span>
        </div>
      </div>

      {/* Fullscreen Overlay Menu Component */}
      <FullscreenMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        data={data}
        onOpenAdmin={onOpenAdmin}
        onOpenResume={onOpenResume}
      />
    </>
  );
};

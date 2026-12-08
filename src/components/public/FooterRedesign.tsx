import React from 'react';
import type { PortfolioData } from '../../types';
import { ArrowUp, Lock, Sparkles } from 'lucide-react';

interface FooterRedesignProps {
  data: PortfolioData;
  onOpenAdmin: () => void;
}

export const FooterRedesign: React.FC<FooterRedesignProps> = ({ data, onOpenAdmin }) => {
  const { profile, socialLinks } = data;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-24 px-6 sm:px-12 bg-zinc-950/85 backdrop-blur-sm text-white border-t border-white/10 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Large Editorial Footer Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-none text-white font-heading">
            SEE YOU <br />
            ON THE <br />
            <span className="gradient-accent">OTHER SIDE.</span>
          </h2>

          <button
            onClick={scrollToTop}
            data-cursor="TOP"
            className="p-5 rounded-full glass-card border border-white/20 hover:border-indigo-400 text-white transition-all hover:scale-110 flex items-center justify-center shrink-0"
          >
            <ArrowUp size={24} />
          </button>
        </div>

        {/* Dynamic Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10 text-xs font-mono">
          <div className="space-y-2">
            <span className="text-gray-500 uppercase block text-[10px]">DEVELOPER</span>
            <div className="text-base font-bold text-white uppercase">{profile.name}</div>
            <div className="text-gray-400">{profile.positioning}</div>
          </div>

          <div className="space-y-2">
            <span className="text-gray-500 uppercase block text-[10px]">LOCATION</span>
            <div className="text-base font-bold text-white uppercase">{profile.location}</div>
            <div className="text-emerald-400 font-semibold">{profile.availability}</div>
          </div>

          <div className="space-y-2">
            <span className="text-gray-500 uppercase block text-[10px]">CONNECT & SOCIALS</span>
            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.filter(s => s.enabled).map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-lg glass-card text-gray-300 hover:text-white border border-white/10"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-gray-500 uppercase block text-[10px]">ADMIN CONTROL</span>
            <button
              onClick={onOpenAdmin}
              data-cursor="ADMIN"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold flex items-center gap-2 border border-white/15 transition-all"
            >
              <Lock size={14} className="text-cyan-400" /> Open CMS Portal
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div>© 2026 {profile.name.toUpperCase()} — ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-2 text-indigo-400">
            <Sparkles size={14} /> THREE.JS / R3F / DREI / GSAP / CMS ENGINE
          </div>
        </div>
      </div>
    </footer>
  );
};

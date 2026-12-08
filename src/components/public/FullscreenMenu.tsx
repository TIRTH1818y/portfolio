import React, { useEffect } from 'react';
import type { PortfolioData } from '../../types';
import { X, ArrowUpRight, Sparkles, Terminal, FileText, Lock } from 'lucide-react';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  onOpenAdmin: () => void;
  onOpenResume: () => void;
}

export const FullscreenMenu: React.FC<FullscreenMenuProps> = ({
  isOpen,
  onClose,
  data,
  onOpenAdmin,
  onOpenResume,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const menuItems = [
    { label: 'WORK', href: '#projects', num: '01', sub: 'Selected Projects & Apps' },
    { label: 'ABOUT', href: '#about', num: '02', sub: 'Developer & AI Vision' },
    { label: 'SKILLS', href: '#skills', num: '03', sub: '3D Constellation & Tech' },
    { label: 'EXPERIENCE', href: '#experience', num: '04', sub: 'Career Timeline' },
    { label: 'SERVICES', href: '#services', num: '05', sub: 'Mobile, AI & Automation' },
    { label: 'DIGITAL LAB', href: '#digitallab', num: '06', sub: 'Experimental WebGL' },
    { label: 'BLOG', href: '#blog', num: '07', sub: 'Articles & Guides' },
    { label: 'CONTACT', href: '#contact', num: '08', sub: 'Send Transmission' },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-950/95 backdrop-blur-2xl text-white flex flex-col justify-between p-6 sm:p-12 animate-in fade-in zoom-in-95 duration-300 overflow-y-auto">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-8 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">
            SYSTEM NAVIGATION // {data.profile.name.toUpperCase()}
          </span>
        </div>

        <button
          onClick={onClose}
          data-cursor="CLOSE"
          className="p-3 rounded-full glass-card hover:bg-white/20 border border-white/10 text-white transition-all hover:scale-110 flex items-center justify-center"
        >
          <X size={24} />
        </button>
      </div>

      {/* Main Grid: Menu Links & Profile Meta */}
      <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Navigation Links Column */}
        <div className="lg:col-span-8 space-y-2">
          {menuItems.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              data-cursor="NAVIGATE"
              className="group flex items-baseline justify-between py-2 border-b border-white/5 hover:border-indigo-500/50 transition-all duration-300"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="text-xs sm:text-sm font-mono text-gray-500 group-hover:text-indigo-400 transition-colors">
                  ({item.num})
                </span>
                <span className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight group-hover:translate-x-3 transition-transform duration-300 font-heading">
                  {item.label}
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-gray-500 group-hover:text-white transition-colors">
                <span>{item.sub}</span>
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>

        {/* Side Information Column */}
        <div className="lg:col-span-4 space-y-8 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block">
              LOCATION & STATUS
            </span>
            <div className="text-lg font-bold text-white">{data.profile.location}</div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              {data.profile.availability}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
              QUICK ACTIONS
            </span>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
                data-cursor="RESUME"
                className="w-full py-3 px-4 rounded-2xl glass-card text-xs font-bold text-white hover:border-indigo-500/50 flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <FileText size={16} className="text-indigo-400" /> View Developer Resume
                </span>
                <ArrowUpRight size={14} />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenAdmin();
                }}
                data-cursor="ADMIN"
                className="w-full py-3 px-4 rounded-2xl glass-card text-xs font-bold text-gray-300 hover:text-white hover:border-cyan-500/50 flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <Lock size={16} className="text-cyan-400" /> Admin CMS Login
                </span>
                <Terminal size={14} />
              </button>
            </div>
          </div>

          {/* Social Icons */}
          <div className="pt-4 border-t border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
              CONNECT
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {data.socialLinks.filter(s => s.enabled).map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="VISIT"
                  className="px-3 py-1.5 rounded-xl glass-card text-gray-300 hover:text-white hover:border-white/30 transition-all"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
        <div>© 2026 {data.profile.name.toUpperCase()} — ALL RIGHTS RESERVED.</div>
        <div className="flex items-center gap-2 text-indigo-400">
          <Sparkles size={14} /> THREE.JS INTERACTIVE EXPERIENCE
        </div>
      </div>
    </div>
  );
};

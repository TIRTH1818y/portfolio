import React from 'react';
import type { PortfolioData } from '../../types';
import { Hero3DObject } from '../3d/Hero3DObject';
import { TechLogo } from '../common/TechLogo';
import { ArrowDownRight, Sparkles, FileText, Mail } from 'lucide-react';

interface HeroRedesignProps {
  data: PortfolioData;
  onOpenResume: () => void;
}

export const HeroRedesign: React.FC<HeroRedesignProps> = ({ data, onOpenResume }) => {
  const { profile, themeSettings } = data;

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 px-6 sm:px-12 flex flex-col justify-between overflow-hidden">
      {/* Editorial Viewport Title & 3D Centerpiece */}
      <div className="max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Massive Editorial Typography */}
        <div className="lg:col-span-7 space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 text-xs font-mono text-indigo-400">
            <Sparkles size={14} className="animate-spin" />
            <span>CREATIVE DEVELOPER & AI SYSTEMS ARCHITECT</span>
          </div>

          <h1 className="text-3xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] text-white font-heading break-words">
            {profile.heroTitle || 'DEVELOPER BUILDING MOBILE APPS, AI SYSTEMS AND DIGITAL PRODUCTS.'}
          </h1>

          <div className="flex flex-wrap items-center gap-2 max-w-xl">
            {['Flutter', 'Dart', 'Python', 'Gemini', 'React', 'Firebase', 'n8n'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full glass-card border border-white/10 text-xs font-mono text-gray-200 flex items-center gap-1.5"
              >
                <TechLogo name={tech} size={14} />
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-gray-300 max-w-lg leading-relaxed">
            {profile.heroSub}
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              data-cursor="OPEN"
              className="px-7 py-3.5 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-widest hover:bg-indigo-400 hover:text-white transition-all transform hover:scale-105 flex items-center gap-2 shadow-2xl"
            >
              <span>VIEW PROJECTS</span>
              <ArrowDownRight size={18} />
            </a>

            <a
              href="#contact"
              data-cursor="OPEN"
              className="px-6 py-3.5 rounded-full glass-card border border-white/15 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Mail size={15} className="text-cyan-400" />
              <span>CONTACT ME</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              data-cursor="OPEN"
              className="px-6 py-3.5 rounded-full glass-card border border-white/15 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <FileText size={15} className="text-indigo-400" />
              <span>DOWNLOAD RESUME</span>
            </button>
          </div>
        </div>

        {/* Right Column: 3D Interactive Centerpiece Object */}
        <div className="lg:col-span-5 relative z-10 flex items-center justify-center">
          <div className="w-full max-w-md aspect-square relative">
            <Hero3DObject
              primaryColor={themeSettings?.primaryColor}
              accentColor={themeSettings?.accentColor}
              threeSettings={data.threeSettings}
            />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Metas */}
      <div className="max-w-7xl mx-auto w-full pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
        <div>BASED IN {profile.location.toUpperCase()}</div>
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          {profile.availability.toUpperCase()}
        </div>
        <div>SCROLL TO ENTER CONTINUOUS JOURNEY ↓</div>
      </div>
    </section>
  );
};

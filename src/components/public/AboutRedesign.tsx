import React from 'react';
import type { PortfolioData } from '../../types';
import { About3DNetwork } from '../3d/About3DNetwork';
import { Sparkles } from 'lucide-react';

interface AboutRedesignProps {
  data: PortfolioData;
}

export const AboutRedesign: React.FC<AboutRedesignProps> = ({ data }) => {
  const { profile, skills, projects } = data;

  return (
    <section id="about" className="py-24 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
              (02) // PHILOSOPHY & VISION
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-heading">
              WHO IS BEHIND THE CODE?
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-500 uppercase">
            SONIGARA TIRTH • MCA / DEVELOPER
          </div>
        </div>

        {/* Editorial Statement & 3D Tech Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & Profile Story */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-snug font-heading">
              "BUILDING DIGITAL PRODUCTS WITH CODE AND CREATIVITY."
            </h3>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
              {profile.aboutIntro}
            </p>

            <div className="p-6 rounded-3xl glass-card border border-white/10 space-y-4">
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block">
                CMS BACKEND BIO & PHILOSOPHY
              </span>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed whitespace-pre-line">
                {profile.aboutStory}
              </p>
            </div>

            {/* Profile Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl glass-card border border-white/10">
                <div className="text-2xl font-black text-indigo-400">{profile.yearsExperience}</div>
                <div className="text-[11px] font-mono text-gray-400 mt-1">Years Exp.</div>
              </div>

              <div className="p-4 rounded-2xl glass-card border border-white/10">
                <div className="text-2xl font-black text-cyan-400">{profile.projectsCompleted}</div>
                <div className="text-[11px] font-mono text-gray-400 mt-1">Projects</div>
              </div>

              <div className="p-4 rounded-2xl glass-card border border-white/10">
                <div className="text-2xl font-black text-emerald-400">{profile.satisfiedClients}</div>
                <div className="text-[11px] font-mono text-gray-400 mt-1">Clients</div>
              </div>

              <div className="p-4 rounded-2xl glass-card border border-white/10">
                <div className="text-2xl font-black text-amber-400">{profile.coffeeCups}</div>
                <div className="text-[11px] font-mono text-gray-400 mt-1">Coffee Cups</div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Tech Network */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1.5 text-indigo-400">
                <Sparkles size={14} /> 3D TECH NODE MATRIX
              </span>
              <span>HOVER NODES TO INSPECT</span>
            </div>

            <About3DNetwork skills={skills} projects={projects} threeSettings={data.threeSettings} />
          </div>
        </div>
      </div>
    </section>
  );
};

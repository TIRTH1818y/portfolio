import React from 'react';
import type { PortfolioData } from '../../types';
import { Briefcase, GraduationCap, MapPin, Award, CheckCircle2 } from 'lucide-react';

interface AboutSectionProps {
  data: PortfolioData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ data }) => {
  const profile = data.profile;
  const metrics = [
    { label: 'Years Experience', value: profile.yearsExperience, icon: Briefcase },
    { label: 'Projects Completed', value: profile.projectsCompleted, icon: Award },
    { label: 'Satisfied Clients', value: profile.satisfiedClients, icon: CheckCircle2 },
    { label: 'Current Role', value: 'MCA Student', icon: GraduationCap },
  ];

  return (
    <section id="about" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Tag Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-px bg-indigo-500" />
        <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">
          01 // ABOUT ME
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Big Headline & Highlights */}
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase leading-tight gradient-text">
            PASSIONATE ABOUT BUILDING PRACTICAL SOFTWARE & AI.
          </h2>

          <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <MapPin className="text-indigo-400" size={18} />
              <span>Location: <strong className="text-white">{profile.location}</strong></span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Briefcase className="text-cyan-400" size={18} />
              <span>Positioning: <strong className="text-white">{profile.positioning}</strong></span>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            {metrics.map((m, idx) => {
              const IconComp = m.icon;
              return (
                <div key={idx} className="glass-card p-5 rounded-2xl border border-white/10">
                  <IconComp size={20} className="text-indigo-400 mb-2" />
                  <div className="text-2xl font-black text-white">{m.value}</div>
                  <div className="text-xs text-gray-400">{m.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Bio Story Paragraphs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-xl font-bold text-white tracking-tight border-b border-white/10 pb-4">
              {profile.aboutIntro}
            </h3>

            <div className="text-gray-300 space-y-4 leading-relaxed text-sm sm:text-base whitespace-pre-line">
              {profile.aboutStory}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between text-xs text-gray-400 font-mono">
              <div>STATUS: <span className="text-emerald-400 font-semibold">{profile.availability}</span></div>
              <div>LOCATION: <span className="text-white">Rajkot, Gujarat</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

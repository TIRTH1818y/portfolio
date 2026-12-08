import React, { useState } from 'react';
import type { PortfolioData } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { ArrowUpRight } from 'lucide-react';

interface ServicesRedesignProps {
  data: PortfolioData;
}

export const ServicesRedesign: React.FC<ServicesRedesignProps> = ({ data }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const enabledServices = data.services?.filter((s) => s.enabled) || [];

  return (
    <section id="services" className="py-24 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
              (05) // ARCHITECTURAL OFFERINGS
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
              SERVICES
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-500 uppercase">
            DYNAMIC CMS CAPABILITIES
          </div>
        </div>

        {/* Services List / Expandable Modules */}
        <div className="space-y-4">
          {enabledServices.map((service, idx) => {
            const isHovered = hoveredId === service.id;
            const indexStr = idx < 9 ? `0${idx + 1}` : `${idx + 1}`;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                data-cursor="EXPAND"
                className={`glass-card p-6 sm:p-10 rounded-3xl border transition-all duration-500 cursor-pointer overflow-hidden ${
                  isHovered
                    ? 'border-indigo-500/60 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-zinc-950/90 shadow-2xl scale-[1.01]'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start md:items-center gap-6">
                    <span className="text-2xl sm:text-4xl font-black font-mono text-indigo-400/50">
                      {indexStr}
                    </span>

                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <DynamicIcon name={service.icon} size={22} className="text-indigo-400" />
                        <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight font-heading">
                          {service.title}
                        </h3>
                      </div>
                      <p className={`text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed transition-all duration-300 ${
                        isHovered ? 'line-clamp-none' : 'line-clamp-2'
                      }`}>
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className={`px-6 py-3 rounded-full text-xs font-bold font-mono tracking-wider uppercase transition-all flex items-center gap-2 shrink-0 ${
                      isHovered
                        ? 'bg-white text-black shadow-lg hover:bg-indigo-400 hover:text-white'
                        : 'glass-card text-gray-300 border border-white/10'
                    }`}
                  >
                    <span>{service.ctaText || 'GET STARTED'}</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

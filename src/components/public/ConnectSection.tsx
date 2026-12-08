import React from 'react';
import type { PortfolioData } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { ArrowUpRight } from 'lucide-react';

interface ConnectSectionProps {
  data: PortfolioData;
}

export const ConnectSection: React.FC<ConnectSectionProps> = ({ data }) => {
  const socialLinks = data.socialLinks?.filter((s) => s.enabled) || [];

  return (
    <section className="py-20 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
              // NETWORK & ECOSYSTEM
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
              CONNECT
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-500 uppercase">
            VERIFIED CMS CHANNELS ({socialLinks.length})
          </div>
        </div>

        {/* Social Grid with Connecting Animated Lines */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative">
          {socialLinks.map((link, idx) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="VISIT"
              className="group p-6 rounded-3xl glass-card border border-white/10 hover:border-indigo-500/60 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between h-40 relative"
            >
              <div className="flex items-center justify-between text-indigo-400 group-hover:text-white transition-colors">
                <DynamicIcon name={link.icon} size={24} />
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase block">CHANNEL 0{idx + 1}</span>
                <span className="text-lg font-black text-white uppercase tracking-tight font-heading group-hover:text-indigo-400 transition-colors">
                  {link.platform}
                </span>
              </div>

              {/* Animated bottom beam line */}
              <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

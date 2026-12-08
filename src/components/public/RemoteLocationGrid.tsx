import React from 'react';
import type { PortfolioData } from '../../types';
import { MapPin, Globe } from 'lucide-react';

interface RemoteLocationGridProps {
  data: PortfolioData;
}

export const RemoteLocationGrid: React.FC<RemoteLocationGridProps> = () => {
  const locations = [
    { city: 'RAJKOT', region: 'GUJARAT, INDIA', primary: true },
    { city: 'AHMEDABAD', region: 'GUJARAT', primary: false },
    { city: 'MUMBAI', region: 'MAHARASHTRA', primary: false },
    { city: 'GLOBAL REMOTE', region: 'WORLDWIDE', primary: true },
  ];

  return (
    <section className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 space-y-8 bg-gradient-to-br from-indigo-950/30 via-slate-900/40 to-zinc-950/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-2">
              <Globe size={16} /> GEOGRAPHIC BASE // REMOTE & ON-SITE
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight gradient-text font-heading">
              LOCATION & REACH
            </h2>
          </div>

          <div className="glass-card px-5 py-3 rounded-2xl border border-emerald-500/30 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <div>
              <div className="text-xs font-bold text-white">OPEN TO CONTRACTS & FULL-TIME</div>
              <div className="text-[11px] text-gray-400 font-mono">IST (UTC +5:30) • GLOBAL SYNC</div>
            </div>
          </div>
        </div>

        {/* Big Location Pills Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {locations.map((loc, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl glass-card border transition-all ${
                loc.primary
                  ? 'border-indigo-500/50 bg-indigo-950/20 hover:border-cyan-400'
                  : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <MapPin size={18} className={loc.primary ? 'text-indigo-400' : 'text-gray-500'} />
                {loc.primary && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-indigo-500/20 text-indigo-300">
                    HUB
                  </span>
                )}
              </div>
              <div className="text-xl font-extrabold uppercase text-white tracking-tight">{loc.city}</div>
              <div className="text-xs text-gray-400 font-mono mt-1">{loc.region}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

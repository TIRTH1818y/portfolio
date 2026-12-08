import React from 'react';
import type { PortfolioData } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  data: PortfolioData;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ data }) => {
  const services = data.services?.filter((s) => s.enabled) || [];

  return (
    <section id="services" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-indigo-500" />
        <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">
          05 // SERVICES OFFERED
        </span>
      </div>

      <div className="mb-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight gradient-text">
          SOLUTIONS & EXPERTISE
        </h2>
        <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
          High-value development services tailored for startups, businesses, and product owners.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between group hover:border-indigo-500/50 hover:scale-[1.02] transition-all"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-cyan-400 group-hover:bg-gradient-accent group-hover:text-white transition-all mb-6">
                <DynamicIcon name={service.icon} size={26} />
              </div>

              <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                {service.title}
              </h3>

              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                {service.description}
              </p>
            </div>

            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-cyan-400 transition-colors group/link"
              >
                {service.ctaText || 'Get Started'}
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

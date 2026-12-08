import React from 'react';
import type { PortfolioData } from '../../types';
import { ArrowRight } from 'lucide-react';

interface DesignPublicCarouselProps {
  data: PortfolioData;
}

export const DesignPublicCarousel: React.FC<DesignPublicCarouselProps> = ({ data }) => {
  const projects = data.projects?.filter((p) => p.published) || [];

  return (
    <section className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-px bg-indigo-500" />
            <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">
              DESIGN IN PUBLIC // RECENT CASE STUDIES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight gradient-text font-heading">
            FEATURED HIGHLIGHTS CAROUSEL
          </h2>
        </div>

        <div className="text-xs font-mono text-gray-400 flex items-center gap-2">
          <span>DRAG OR SCROLL HORIZONTALLY</span>
          <ArrowRight size={14} className="text-indigo-400" />
        </div>
      </div>

      {/* Horizontal Carousel Container */}
      <div className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-none">
        {projects.map((proj) => (
          <a
            key={proj.id}
            href="#projects"
            className="min-w-[300px] sm:min-w-[360px] glass-card p-6 rounded-3xl border border-white/10 shrink-0 snap-start flex flex-col justify-between group hover:border-cyan-500/50 hover:scale-[1.02] transition-all"
          >
            <div className="space-y-4">
              <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gray-900">
                <img
                  src={proj.heroImage}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 glass-card px-3 py-1 rounded-full text-[10px] font-mono text-white">
                  {proj.category}
                </div>
              </div>

              <h3 className="text-xl font-bold uppercase text-white group-hover:text-cyan-300 transition-colors">
                {proj.title}
              </h3>

              <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                {proj.shortDesc}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-indigo-400 group-hover:text-cyan-400 mt-4">
              <span>View Project</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

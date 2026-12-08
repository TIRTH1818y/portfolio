import React, { useState } from 'react';
import type { PortfolioData, Project } from '../../types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { DynamicIcon } from '../common/DynamicIcon';
import { ArrowUpRight, Sparkles, Eye, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

interface FloatingCardCanvasProps {
  data: PortfolioData;
}

export const FloatingCardCanvas: React.FC<FloatingCardCanvasProps> = ({ data }) => {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const projects = data.projects?.filter((p) => p.published) || [];

  return (
    <section id="canvas" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-px bg-cyan-400" />
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              INTERACTIVE CANVAS // SHOPIFY DESIGN RENAISSANCE
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight gradient-text">
            VISUAL ARTIFACTS GRID
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2 glass-card px-4 py-2 rounded-full text-xs font-mono text-gray-300">
          <Layers size={14} className="text-indigo-400" /> STAGGERED PARALLAX CANVAS
        </div>
      </div>

      {/* Floating Staggered Grid Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => {
          // Staggered top offset calculation for parallax feel
          const translateYClass = idx % 3 === 1 ? 'lg:translate-y-12' : idx % 3 === 2 ? 'lg:translate-y-24' : '';

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.15 }}
              className={`glass-card rounded-3xl overflow-hidden border border-white/10 group flex flex-col justify-between hover:border-indigo-500/50 transform-3d-card cursor-pointer ${translateYClass}`}
              onClick={() => setActiveModalProject(project)}
            >
              {/* Media Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gray-900">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="glass-card px-3 py-1 rounded-full text-xs font-mono font-semibold text-white border border-white/20">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="glass-card px-3 py-1 rounded-full text-[11px] font-semibold text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <Sparkles size={12} /> FEATURED
                    </span>
                  )}
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-extrabold text-white tracking-tight uppercase group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs font-mono text-gray-400 block mt-0.5">
                    {project.projectType} • {project.projectDate}
                  </span>
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                  {project.shortDesc}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-400 group-hover:text-cyan-400 flex items-center gap-1 transition-colors">
                    <Eye size={14} /> View Artifact Details
                  </span>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <span className="p-1.5 rounded-lg glass-card text-gray-400 group-hover:text-white">
                        <DynamicIcon name="Github" size={14} />
                      </span>
                    )}
                    <span className="p-1.5 rounded-lg glass-card text-gray-400 group-hover:text-white">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};

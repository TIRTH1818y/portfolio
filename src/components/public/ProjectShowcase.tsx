import React, { useState } from 'react';
import type { PortfolioData, Project } from '../../types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { DynamicIcon } from '../common/DynamicIcon';
import { Search, ExternalLink, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectShowcaseProps {
  data: PortfolioData;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ data }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const projects = data.projects?.filter((p) => p.published) || [];
  const uniqueCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-indigo-500" />
        <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">
          03 // FEATURED WORK
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight gradient-text">
            SELECTED PROJECTS
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
            Explore Flutter applications, AI models, desktop tools, and autonomous n8n workflows built with modern tech.
          </p>
        </div>

        <div className="relative min-w-[280px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search projects or tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl glass-card text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500/60 border border-white/10 transition-all"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2">
        {uniqueCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-gradient-accent text-white shadow-lg shadow-indigo-500/20'
                : 'glass-card text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl text-center border border-white/10 my-10">
          <p className="text-gray-400 font-mono text-xs">No projects match your search query.</p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-3xl overflow-hidden border border-white/10 group flex flex-col justify-between hover:border-indigo-500/40 transition-all"
              >
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gray-900 cursor-pointer" onClick={() => setActiveModalProject(project)}>
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />

                  {project.featured && (
                    <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full text-[11px] font-semibold text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <Sparkles size={12} /> FEATURED
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 glass-card px-3 py-1 rounded-full text-xs font-mono font-medium text-white border border-white/20">
                    {project.category}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3
                        onClick={() => setActiveModalProject(project)}
                        className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase hover:text-indigo-400 cursor-pointer transition-colors"
                      >
                        {project.title}
                      </h3>
                      <span className="text-xs font-mono text-gray-500">{project.projectDate}</span>
                    </div>

                    <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 mb-6 leading-relaxed">
                      {project.shortDesc}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies?.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 text-gray-300 border border-white/5">
                          {tech}
                        </span>
                      ))}
                      {project.technologies && project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-md text-[11px] font-mono text-gray-400">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="text-xs font-bold text-white hover:text-indigo-400 flex items-center gap-1 group/btn transition-colors"
                      >
                        View Project Details
                        <ArrowUpRight size={15} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </button>

                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                            title="GitHub Repository"
                          >
                            <DynamicIcon name="Github" size={16} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};

import React, { useMemo, useState } from 'react';
import type { Project, PortfolioData } from '../../types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ProjectVideoPlayer } from './ProjectVideoPlayer';
import { ProjectWorldVisual } from './ProjectWorldVisual';
import { TechLogo } from '../common/TechLogo';
import { ArrowUpRight, Star, GitFork } from 'lucide-react';

interface ProjectsRedesignProps {
  data: PortfolioData;
}

export const ProjectsRedesign: React.FC<ProjectsRedesignProps> = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const publishedProjects = useMemo(
    () =>
      (data.projects || [])
        .filter((p) => p.published && !p.archived)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [data.projects]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(publishedProjects.map((p) => p.category)))],
    [publishedProjects]
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? publishedProjects
        : publishedProjects.filter((p) => p.category === activeCategory),
    [publishedProjects, activeCategory]
  );

  return (
    <section id="projects" className="py-24 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
              (01) // INTERACTIVE PROJECT WORLDS
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
              SELECTED WORK
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-cursor="FILTER"
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 border border-indigo-400'
                    : 'glass-card text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Immersive Asymmetric Project Worlds */}
        <div className="space-y-14">
          {filteredProjects.map((project, idx) => {
            const indexStr = idx < 9 ? `0${idx + 1}` : `${idx + 1}`;
            const isEven = idx % 2 === 1;
            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                data-cursor="VIEW"
                className="group relative cursor-pointer glass-card p-6 sm:p-10 rounded-3xl border border-white/10 hover:border-indigo-500/50 transition-all duration-500 overflow-hidden perspective-container"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Details + Project World HUD */}
                  <div className={`lg:col-span-6 min-w-0 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-3xl sm:text-4xl font-black text-indigo-500/40 group-hover:text-indigo-400 group-hover:scale-110 transition-all origin-left">
                        {indexStr}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {project.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300 border border-white/10">
                          {project.projectType}
                        </span>
                        {typeof project.stars === 'number' && project.stars > 0 && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                            <Star size={11} /> {project.stars}
                          </span>
                        )}
                        {typeof project.forks === 'number' && project.forks > 0 && (
                          <span className="px-2.5 py-1 rounded-full bg-white/10 text-gray-300 border border-white/10 flex items-center gap-1">
                            <GitFork size={11} /> {project.forks}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-4xl xl:text-[2.5rem] font-black uppercase tracking-tight text-white break-words leading-tight font-heading">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-300 line-clamp-3 leading-relaxed">
                      {project.shortDesc}
                    </p>

                    {/* Project-Specific Interactive Visual World */}
                    <ProjectWorldVisual visualType={project.visualType} category={project.category} />

                    {/* Tech Pills with Brand Logos */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies?.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/10 text-[11px] font-mono text-gray-300 flex items-center gap-1.5"
                        >
                          <TechLogo name={tech} size={13} />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex items-center gap-2 text-xs font-bold font-mono text-indigo-400 group-hover:text-white transition-colors">
                      <span>INSPECT FULL PROJECT SPECIFICATION</span>
                      <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>

                  {/* Media / Demo Video Column */}
                  <div className={`lg:col-span-6 min-w-0 relative transform-3d-card ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ProjectVideoPlayer
                      title={project.title}
                      posterUrl={project.videoThumbnail || project.heroImage}
                      videoUrl={project.demoVideoUrl}
                      videoTitle={project.videoTitle}
                      videoDuration={project.videoDuration}
                      demoEnabled={project.demoEnabled}
                      showComingSoon={project.showComingSoon}
                      coverIsIllustrative={project.coverIsIllustrative}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        allProjects={publishedProjects}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

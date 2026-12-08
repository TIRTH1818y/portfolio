import React, { useEffect, useMemo, useState } from 'react';
import type { Project } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { TechLogo } from '../common/TechLogo';
import { ProjectVideoPlayer } from './ProjectVideoPlayer';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Cpu,
  AlertCircle,
  Award,
  Star,
  GitFork,
  Wrench,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  allProjects?: Project[];
  onSelectProject?: (project: Project) => void;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  allProjects = [],
  onSelectProject,
  onClose,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const screenshots = useMemo(() => {
    if (!project) return [];
    const list = [project.heroImage, ...(project.gallery || [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [project]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') setLightboxIndex(null);
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
          );
        }
        return;
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, lightboxIndex, screenshots.length]);

  const relatedProjects = useMemo(() => {
    if (!project || allProjects.length === 0) return [];
    return allProjects
      .filter((p) => p.id !== project.id && p.published && !p.archived)
      .filter(
        (p) =>
          p.category === project.category ||
          p.technologies?.some((t) => project.technologies?.includes(t))
      )
      .slice(0, 3);
  }, [project, allProjects]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl glass-panel border border-white/15 rounded-3xl overflow-hidden shadow-2xl my-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-black/60 text-gray-300 hover:text-white hover:bg-black border border-white/20 transition-all"
        >
          <X size={20} />
        </button>

        {/* Cinematic Hero */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-gray-900 group">
          <img
            src={project.heroImage}
            alt={project.title}
            onClick={() => setLightboxIndex(0)}
            className="w-full h-full object-cover cursor-zoom-in"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label="View full screenshot"
            className="absolute top-5 left-5 z-20 px-3 py-1.5 rounded-full bg-black/60 text-gray-200 hover:text-white hover:bg-black border border-white/20 text-[11px] font-mono flex items-center gap-1.5 transition-all"
          >
            <Maximize2 size={13} /> Full View
          </button>

          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-500/80 text-white border border-indigo-400/40">
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-gray-300 border border-white/10">
                  {project.projectType}
                </span>
                {project.status && (
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {project.status}
                  </span>
                )}
                {typeof project.stars === 'number' && project.stars > 0 && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                    <Star size={12} /> {project.stars}
                  </span>
                )}
                {typeof project.forks === 'number' && project.forks > 0 && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/10 text-gray-300 border border-white/10 flex items-center gap-1">
                    <GitFork size={12} /> {project.forks}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
                {project.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <DynamicIcon name="Github" size={15} /> GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold flex items-center gap-1.5 shadow-lg transition-all"
                >
                  <ExternalLink size={15} /> Live Demo
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Details Body */}
        <div className="p-6 sm:p-10 space-y-8 max-h-[65vh] overflow-y-auto">
          {/* Demo Video Section */}
          {(project.demoVideoUrl || project.showComingSoon) && (
            <div className="space-y-2">
              <span className="text-xs font-mono text-cyan-400 block uppercase tracking-wider">
                {project.videoTitle || 'PROJECT DEMONSTRATION'}
              </span>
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
              {project.videoDescription && (
                <p className="text-xs text-gray-400">{project.videoDescription}</p>
              )}
            </div>
          )}

          <div>
            <span className="text-xs font-mono text-gray-400 block mb-2 uppercase">TECH STACK USED:</span>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-indigo-500/10 text-indigo-200 border border-indigo-500/20 flex items-center gap-1.5"
                >
                  <TechLogo name={tech} size={14} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-2">Project Overview</h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{project.fullDesc}</p>
          </div>

          {(project.problem || project.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.problem && (
                <div className="glass-card p-5 rounded-2xl border border-rose-500/20 bg-rose-950/10">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-2">
                    <AlertCircle size={18} /> Problem Statement
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="glass-card p-5 rounded-2xl border border-emerald-500/20 bg-emerald-950/10">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-2">
                    <CheckCircle2 size={18} /> The Solution
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{project.solution}</p>
                </div>
              )}
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-300">
                    <CheckCircle2 size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(project.architecture || project.challenges || project.results) && (
            <div className="space-y-4 pt-4 border-t border-white/10">
              {project.architecture && (
                <div className="glass-card p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase mb-1">
                    <Cpu size={14} /> Architecture & Design
                  </div>
                  <p className="text-xs text-gray-300">{project.architecture}</p>
                </div>
              )}
              {project.challenges && (
                <div className="glass-card p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase mb-1">
                    <Wrench size={14} /> Technical Challenges
                  </div>
                  <p className="text-xs text-gray-300">{project.challenges}</p>
                </div>
              )}
              {project.results && (
                <div className="glass-card p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase mb-1">
                    <Award size={14} /> Impact & Results
                  </div>
                  <p className="text-xs text-gray-300">{project.results}</p>
                </div>
              )}
            </div>
          )}

          {screenshots.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">
                Project Screenshots <span className="text-xs font-mono text-gray-400">(Click to view full)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {screenshots.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    data-cursor="VIEW"
                    className="group relative overflow-hidden rounded-2xl border border-white/10 hover:border-cyan-400/60 transition-all text-left"
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-48 object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 right-2.5 p-2 rounded-full bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity border border-white/20">
                      <Maximize2 size={14} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="pt-6 border-t border-white/10 space-y-3">
              <h3 className="text-sm font-mono font-bold text-gray-400 uppercase tracking-wider">
                Related Projects
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedProjects.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectProject?.(rel)}
                    className="p-3 rounded-2xl glass-card border border-white/10 hover:border-cyan-400/50 text-left transition-all flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">{rel.title}</div>
                      <div className="text-[10px] font-mono text-gray-400">{rel.category}</div>
                    </div>
                    <ArrowUpRight size={14} className="text-cyan-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full-Screen Screenshot Lightbox */}
      {lightboxIndex !== null && screenshots[lightboxIndex] && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIndex(null);
          }}
          className="fixed inset-0 z-[80] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close full screenshot"
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
          >
            <X size={22} />
          </button>

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + screenshots.length) % screenshots.length);
                }}
                aria-label="Previous screenshot"
                className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % screenshots.length);
                }}
                aria-label="Next screenshot"
                className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center gap-3 max-w-[94vw] max-h-[90vh]"
          >
            <img
              src={screenshots[lightboxIndex]}
              alt={`${project.title} full screenshot ${lightboxIndex + 1}`}
              className="max-w-full max-h-[82vh] object-contain rounded-2xl border border-white/15 shadow-2xl"
            />
            <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-gray-200">
              {project.title} — Screenshot {lightboxIndex + 1} / {screenshots.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

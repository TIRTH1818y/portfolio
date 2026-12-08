import React, { useMemo, useState } from 'react';
import type { PortfolioData, Project } from '../../types';
import { LabExperiments, computeLanguageStats } from '../3d/LabExperiments';
import type { LabExperimentType } from '../3d/LabExperiments';
import { TechLogo } from '../common/TechLogo';
import { ProjectDetailModal } from './ProjectDetailModal';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Layers, ArrowLeft, ArrowUpRight } from 'lucide-react';

interface DigitalLabSectionProps {
  data: PortfolioData;
}

export const DigitalLabSection: React.FC<DigitalLabSectionProps> = ({ data }) => {
  const [activeExp, setActiveExp] = useState<LabExperimentType>('languages');
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const publishedProjects = useMemo(
    () =>
      (data.projects || [])
        .filter((p) => p.published && !p.archived)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [data.projects]
  );

  const languageStats = useMemo(
    () => computeLanguageStats(data.projects || []),
    [data.projects]
  );

  const maxCount = Math.max(...languageStats.map((s) => s.count), 1);

  const selectedLangProjects = useMemo(() => {
    if (!selectedLang) return [];
    const q = selectedLang.toLowerCase();
    return publishedProjects.filter(
      (p) =>
        p.language?.toLowerCase() === q ||
        p.technologies?.some((t) => t.toLowerCase() === q)
    );
  }, [selectedLang, publishedProjects]);

  const experiments = [
    {
      id: 'languages' as LabExperimentType,
      name: 'LANGUAGE PROJECT MATRIX',
      desc: '3D pillar chart showing how many projects use each language & stack',
    },
    {
      id: 'network' as LabExperimentType,
      name: 'TECH-TO-PROJECT FORCE FIELD',
      desc: 'Orbital particle graph linking core technologies to live projects',
    },
    {
      id: 'architecture' as LabExperimentType,
      name: 'STACK ARCHITECTURE PULSE',
      desc: 'Layered orbital rings for Mobile, AI, Automation, and Full-Stack',
    },
  ];

  return (
    <section id="digitallab" className="py-24 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
              (06) // DATA-DRIVEN CREATIVE LAB
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
              DIGITAL LAB
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-400 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {publishedProjects.length} PUBLISHED PROJECTS • {languageStats.length} TECHNOLOGIES
          </div>
        </div>

        {/* Interactive 3D Lab + Smooth Language-to-Projects Transition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <LabExperiments
              activeExperiment={activeExp}
              languageStats={languageStats}
              totalProjects={publishedProjects.length}
              selectedLanguage={selectedLang}
              onSelectLanguage={(lang) => setSelectedLang(lang)}
              threeSettings={data.threeSettings}
            />

            {/* Mode Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {experiments.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveExp(exp.id)}
                  data-cursor="EXPERIMENT"
                  className={`p-3.5 rounded-2xl text-left transition-all border ${
                    activeExp === exp.id
                      ? 'bg-gradient-accent text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                      : 'glass-card text-gray-300 hover:text-white border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="text-[11px] font-bold font-mono tracking-wide uppercase flex items-center gap-1.5">
                    <Activity size={12} /> {exp.name}
                  </div>
                  <div className="text-[10px] text-gray-200/80 mt-1 line-clamp-2">{exp.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel: Smooth Animated Switch between Overview & Selected Language Projects */}
          <div className="lg:col-span-5 glass-card p-6 rounded-3xl border border-white/10 overflow-hidden min-h-[420px]">
            <AnimatePresence mode="wait">
              {selectedLang ? (
                <motion.div
                  key={`lang-${selectedLang}`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedLang(null)}
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono font-bold text-white flex items-center gap-1.5 transition-all"
                    >
                      <ArrowLeft size={14} /> Back to Main View
                    </button>

                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
                      <TechLogo name={selectedLang} size={16} />
                      <span>{selectedLang}</span>
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-gray-400 uppercase">
                    {selectedLangProjects.length} {selectedLangProjects.length === 1 ? 'Project' : 'Projects'} built with {selectedLang}
                  </div>

                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {selectedLangProjects.map((proj, idx) => (
                      <motion.button
                        key={proj.id}
                        type="button"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.05 }}
                        onClick={() => setModalProject(proj)}
                        className="w-full p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 text-left transition-all flex items-center gap-3.5 group"
                      >
                        <img
                          src={proj.heroImage}
                          alt={proj.title}
                          loading="lazy"
                          className="w-16 h-12 rounded-xl object-cover border border-white/10 shrink-0 bg-zinc-900"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors truncate">
                            {proj.title}
                          </div>
                          <div className="text-[10px] font-mono text-indigo-300">{proj.category}</div>
                          <p className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                            {proj.shortDesc}
                          </p>
                        </div>
                        <ArrowUpRight size={16} className="text-cyan-400 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="lang-overview"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                      <Layers size={14} /> CLICK A LANGUAGE TO INSPECT
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">LIVE CMS DATA</span>
                  </div>

                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {languageStats.slice(0, 10).map((stat) => {
                      const pct = Math.round((stat.count / maxCount) * 100);
                      return (
                        <button
                          key={stat.name}
                          type="button"
                          onClick={() => setSelectedLang(stat.name)}
                          data-cursor="OPEN"
                          className="w-full p-2.5 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 text-left space-y-1.5 group transition-all"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2 font-mono font-bold text-white group-hover:text-cyan-400 transition-colors">
                              <TechLogo name={stat.name} size={16} brandColor={stat.color} />
                              <span>{stat.name}</span>
                            </div>
                            <span className="text-[11px] font-mono text-cyan-400 font-bold flex items-center gap-1">
                              {stat.count} {stat.count === 1 ? 'Project' : 'Projects'}
                              <ArrowUpRight size={12} className="opacity-60 group-hover:opacity-100" />
                            </span>
                          </div>

                          <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: stat.color,
                                boxShadow: `0 0 12px ${stat.color}66`,
                              }}
                            />
                          </div>

                          <div className="text-[10px] font-mono text-gray-400 truncate">
                            {stat.projects.join(' • ')}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={modalProject}
        allProjects={publishedProjects}
        onSelectProject={(proj) => setModalProject(proj)}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
};

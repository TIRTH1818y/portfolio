import React, { useMemo, useState } from 'react';
import type { Skill, Project, PortfolioData } from '../../types';
import { SkillsConstellation } from '../3d/SkillsConstellation';
import { TechLogo, getTechBrandColor } from '../common/TechLogo';
import { ProjectDetailModal } from './ProjectDetailModal';
import { Cpu, X, ArrowUpRight } from 'lucide-react';

interface SkillsRedesignProps {
  data: PortfolioData;
}

export const SkillsRedesign: React.FC<SkillsRedesignProps> = ({ data }) => {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const enabledSkills = useMemo(
    () => (data.skills || []).filter((s) => s.enabled).sort((a, b) => a.displayOrder - b.displayOrder),
    [data.skills]
  );

  const publishedProjects = useMemo(
    () => (data.projects || []).filter((p) => p.published && !p.archived),
    [data.projects]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(enabledSkills.map((s) => s.category)))],
    [enabledSkills]
  );

  const mobileFilteredSkills = useMemo(
    () =>
      activeCategory === 'All'
        ? enabledSkills
        : enabledSkills.filter((s) => s.category === activeCategory),
    [enabledSkills, activeCategory]
  );

  const relatedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const q = selectedSkill.name.toLowerCase();
    return publishedProjects.filter((p) =>
      p.technologies?.some((t) => t.toLowerCase().includes(q) || q.includes(t.toLowerCase()))
    );
  }, [selectedSkill, publishedProjects]);

  return (
    <section id="skills" className="py-24 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-2">
              (03) // 3D TECHNOLOGY CONSTELLATION
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
              TECH STACK
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-500 uppercase">
            INTERACTIVE BRAND LOGOS ({enabledSkills.length})
          </div>
        </div>

        {/* Desktop 3D Constellation + Mobile Touch Hybrid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="hidden md:block">
              <SkillsConstellation
                skills={enabledSkills}
                projects={publishedProjects}
                selectedSkillId={selectedSkill?.id}
                onSelectSkill={(skill) => setSelectedSkill(skill)}
                threeSettings={data.threeSettings}
              />
            </div>

            <div className="md:hidden space-y-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all ${
                      activeCategory === cat
                        ? 'bg-indigo-600 text-white border-indigo-400'
                        : 'glass-card text-gray-400 border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3">
                {mobileFilteredSkills.map((skill) => {
                  const color = getTechBrandColor(skill.name, skill.brandColor);
                  const isSelected = selectedSkill?.id === skill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`p-3 rounded-2xl glass-card border flex flex-col items-center justify-center gap-2 text-center transition-all active:scale-95 ${
                        isSelected ? 'border-cyan-400 bg-white/10' : 'border-white/10'
                      }`}
                      style={{
                        boxShadow: isSelected ? `0 0 18px ${color}55` : undefined,
                      }}
                    >
                      <TechLogo
                        name={skill.name}
                        size={28}
                        brandColor={color}
                        logoUrl={skill.logoUrl}
                      />
                      <span className="text-[11px] font-mono font-bold text-white truncate w-full">
                        {skill.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            {selectedSkill ? (
              <div className="glass-card p-6 rounded-3xl border border-cyan-500/40 bg-zinc-950/90 space-y-5 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {selectedSkill.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    aria-label="Close technology details"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                    <TechLogo
                      name={selectedSkill.name}
                      size={32}
                      brandColor={selectedSkill.brandColor}
                      logoUrl={selectedSkill.logoUrl}
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                      {selectedSkill.name}
                    </h3>
                    {selectedSkill.showProficiency !== false && (
                      <div className="text-xs font-mono text-cyan-400 mt-0.5">
                        Proficiency: {selectedSkill.level}%
                      </div>
                    )}
                  </div>
                </div>

                {selectedSkill.description && (
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {selectedSkill.description}
                  </p>
                )}

                {selectedSkill.showProficiency !== false && (
                  <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-accent h-full rounded-full transition-all duration-500"
                      style={{ width: `${selectedSkill.level}%` }}
                    />
                  </div>
                )}

                <div className="space-y-2.5 pt-3 border-t border-white/10">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                    RELATED PROJECTS ({relatedProjects.length})
                  </span>
                  {relatedProjects.length > 0 ? (
                    <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                      {relatedProjects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => setModalProject(proj)}
                          className="w-full p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-left transition-all"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">{proj.title}</div>
                            <div className="text-[10px] font-mono text-gray-400">{proj.category}</div>
                          </div>
                          <ArrowUpRight size={14} className="text-cyan-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-gray-500 font-mono">
                      Core ecosystem skill used across development workflows.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="glass-card p-8 rounded-3xl border border-white/10 text-center space-y-4">
                <Cpu size={36} className="text-cyan-400 mx-auto animate-pulse" />
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                  EXPLORE A TECHNOLOGY
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Hover or click any floating technology logo to inspect its role, category, and related portfolio projects.
                </p>
              </div>
            )}

            <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-3">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                STACK CATEGORIES
              </span>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {categories
                  .filter((c) => c !== 'All')
                  .map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1.5 rounded-xl glass-card text-gray-300 border border-white/5"
                    >
                      {cat}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProjectDetailModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
};

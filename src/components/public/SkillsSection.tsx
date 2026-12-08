import React, { useState } from 'react';
import type { PortfolioData } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { motion, AnimatePresence } from 'framer-motion';

interface SkillsSectionProps {
  data: PortfolioData;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ data }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const skills = data.skills?.filter((s) => s.enabled) || [];

  const categories = ['All', 'Mobile', 'AI & ML', 'Languages', 'Backend & Cloud', 'Tools & Automation', 'Web'];

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-cyan-400" />
        <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
          02 // TECH STACK & SKILLS
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight gradient-text">
            TECHNOLOGY ECOSYSTEM
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
            Tools, frameworks, and programming languages I use to build scalable products and automation systems.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-accent text-white shadow-lg shadow-indigo-500/20'
                  : 'glass-card text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence>
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-5 rounded-2xl border border-white/10 group hover:border-indigo-500/50 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-indigo-400 group-hover:text-cyan-400 group-hover:scale-110 transition-all">
                    <DynamicIcon name={skill.icon} size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {skill.name}
                    </h3>
                    <span className="text-[11px] text-gray-400 font-mono">{skill.category}</span>
                  </div>
                </div>

                <span className="text-xs font-mono font-semibold text-indigo-400">{skill.level}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-accent h-full rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

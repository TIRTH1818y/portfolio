import React from 'react';
import type { PortfolioData } from '../../types';
import { Sparkles, Code2, Cpu, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';

interface StickyPhilosophySectionProps {
  data: PortfolioData;
}

export const StickyPhilosophySection: React.FC<StickyPhilosophySectionProps> = ({ data }) => {
  const profile = data.profile;

  const pillars = [
    {
      title: 'CROSS-PLATFORM MOBILE EXCELLENCE',
      desc: 'Building responsive Flutter mobile applications engineered with clean architecture, reactive state management (GetX/Provider), and 60 FPS fluid rendering.',
      icon: Code2,
      tag: 'FLUTTER & DART',
    },
    {
      title: 'INTELLIGENT AI & MULTIMODAL PRODUCTS',
      desc: 'Integrating Google Gemini API, OpenAI models, and computer vision pipelines to create context-aware chatbots and desktop speech assistants.',
      icon: Cpu,
      tag: 'AI & MACHINE LEARNING',
    },
    {
      title: 'AUTONOMOUS n8n & PYTHON WORKFLOWS',
      desc: 'Constructing webhook-based Telegram bots, automated video processing pipelines, and REST API integrations that run 24/7 without manual intervention.',
      icon: Workflow,
      tag: 'AUTOMATION & APIs',
    },
  ];

  return (
    <section className="py-28 relative bg-zinc-950/90 border-y border-white/10 overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Statement Block */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase">
              <Sparkles size={14} /> THE PHILOSOPHY // RENAISSANCE
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight gradient-text font-heading">
              BUILDING DIGITAL PRODUCTS WITH CODE + AI.
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Software engineering is undergoing a renaissance. By combining Flutter mobile app development with Generative AI APIs and n8n backend automation, we unlock unprecedented product speed and efficiency.
            </p>

            <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">BASE LOCATION:</span>
              <span className="text-emerald-400 font-bold">{profile.location}</span>
            </div>
          </div>

          {/* Right Unlocking Pillar Cards */}
          <div className="lg:col-span-7 space-y-6">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10 space-y-4 hover:border-indigo-500/50 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {pillar.tag}
                    </span>
                    <div className="p-3 rounded-2xl bg-white/5 text-indigo-400 group-hover:text-cyan-400 group-hover:scale-110 transition-all">
                      <IconComp size={22} />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold uppercase text-white tracking-tight group-hover:text-indigo-300 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-gray-300 text-xs sm:text-sm sm:leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

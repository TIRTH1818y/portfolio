import React from 'react';
import type { PortfolioData } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { ArrowDown, MapPin, Sparkles, Download, Send, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ShopifyHeroProps {
  data: PortfolioData;
  onOpenResume: () => void;
}

export const ShopifyHero: React.FC<ShopifyHeroProps> = ({ data, onOpenResume }) => {
  const profile = data.profile;
  const socialLinks = data.socialLinks?.filter((s) => s.enabled) || [];

  return (
    <section id="hero" className="relative min-h-[92vh] pt-32 pb-16 flex flex-col justify-between overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-cyan-500/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-between">
        {/* Top Badges & Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="glass-card px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold text-emerald-400 border border-emerald-500/30 badge-glow">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              {profile.availability}
            </div>
            <div className="glass-card px-3.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs text-gray-300">
              <MapPin size={13} className="text-cyan-400" />
              {profile.location}
            </div>
          </div>

          <div className="glass-card px-4 py-1.5 rounded-full text-xs font-mono text-indigo-400 border border-indigo-500/30 flex items-center gap-2">
            <Sparkles size={13} /> LIVE — FROM CMS
          </div>
        </div>

        {/* Center Editorial Stacked Display Headline */}
        <div className="my-auto py-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1 sm:space-y-3"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[110px] xl:text-[130px] font-black uppercase tracking-tight leading-[0.88] gradient-text font-heading">
              MAKE THE
            </h1>
            <div className="flex flex-wrap items-center gap-4 sm:gap-8">
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[110px] xl:text-[130px] font-black uppercase tracking-tight leading-[0.88] text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 font-heading">
                NEW NORMAL
              </h1>
              <span className="hidden md:inline-block px-5 py-2 rounded-full glass-card text-xs font-mono text-gray-300 border border-white/15 align-middle">
                CODE + AI RENAISSANCE
              </span>
            </div>
          </motion.div>

          {/* Subtitle Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-2xl flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <img
              src={profile.profileImage}
              alt={profile.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-xl shrink-0"
            />
            <div>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                Hi, I'm <strong className="text-white">{profile.name}</strong> — {profile.heroSub}
              </p>
              <div className="text-xs font-mono text-indigo-400 mt-1">
                {profile.positioning} • {profile.location}
              </div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#canvas"
              className="px-8 py-4 rounded-2xl bg-gradient-accent text-white font-extrabold text-sm shadow-2xl hover:shadow-indigo-500/30 hover:scale-105 transition-all flex items-center gap-2.5 group"
            >
              Explore Visual Canvas
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="px-7 py-4 rounded-2xl glass-card text-white font-bold text-sm border border-white/15 hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Send size={16} className="text-cyan-400" /> Let's Work Together
            </a>

            <button
              onClick={onOpenResume}
              className="px-6 py-4 rounded-2xl glass-card text-gray-300 hover:text-white font-semibold text-sm border border-white/10 hover:border-white/20 transition-all flex items-center gap-2"
            >
              <Download size={16} /> Resume PDF <ArrowUpRight size={14} />
            </button>
          </motion.div>
        </div>

        {/* Bottom Social Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <div className="flex items-center gap-3">
            <span>CONNECT:</span>
            {socialLinks.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl glass-card text-gray-300 hover:text-white hover:border-indigo-500/40 transition-all"
                title={s.platform}
              >
                <DynamicIcon name={s.icon} size={16} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 text-indigo-400 animate-bounce">
            <span>SCROLL FOR 3D CANVAS</span>
            <ArrowDown size={14} />
          </div>
        </div>
      </div>
    </section>
  );
};

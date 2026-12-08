import React from 'react';
import type { PortfolioData } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { ArrowDownRight, MapPin, Sparkles, Download, Send } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  data: PortfolioData;
  onOpenResume: () => void;
}

const floatingBadges = [
  { name: 'Flutter', icon: 'Smartphone', top: '15%', left: '8%', delay: 0 },
  { name: 'Dart', icon: 'Code', top: '65%', left: '5%', delay: 1 },
  { name: 'Python', icon: 'Terminal', top: '20%', right: '8%', delay: 0.5 },
  { name: 'Firebase', icon: 'Flame', top: '68%', right: '6%', delay: 1.5 },
  { name: 'AI & Gemini', icon: 'Sparkles', top: '40%', right: '2%', delay: 0.8 },
  { name: 'n8n Bot', icon: 'Workflow', top: '42%', left: '2%', delay: 1.2 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ data, onOpenResume }) => {
  const profile = data.profile;
  const socialLinks = data.socialLinks?.filter((s) => s.enabled) || [];

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/15 via-purple-600/10 to-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Interactive Tech Badges */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden max-w-7xl mx-auto">
        {floatingBadges.map((badge, idx) => (
          <motion.div
            key={idx}
            initial={{ y: 0 }}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: badge.delay }}
            style={{
              position: 'absolute',
              top: badge.top,
              left: badge.left,
              right: badge.right,
            }}
            className="pointer-events-auto cursor-pointer glass-card px-4 py-2 rounded-2xl flex items-center gap-2 text-xs font-semibold text-gray-200 border border-white/10 hover:scale-105 transition-transform"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <DynamicIcon name={badge.icon} size={14} className="text-indigo-400" />
            {badge.name}
          </motion.div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Availability Badge & Location */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="glass-card px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-medium text-emerald-400 border border-emerald-500/30 badge-glow">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {profile.availability}
          </div>

          <div className="glass-card px-3.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs text-gray-300">
            <MapPin size={13} className="text-cyan-400" />
            {profile.location}
          </div>
        </div>

        {/* Profile Avatar Frame */}
        <div className="relative w-28 h-28 mx-auto mb-8">
          <div className="absolute inset-0 rounded-3xl bg-gradient-accent blur-lg opacity-50 animate-pulse" />
          <img
            src={profile.profileImage}
            alt={profile.name}
            className="w-28 h-28 rounded-3xl object-cover border-2 border-white/20 relative z-10 shadow-2xl"
          />
          <div className="absolute -bottom-2 -right-2 z-20 bg-indigo-600 text-white p-2 rounded-xl shadow-lg border border-white/20">
            <Sparkles size={16} />
          </div>
        </div>

        {/* Hero Editorial Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.95] mb-6 gradient-text"
        >
          {profile.heroTitle}
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-gray-400 font-normal mb-10 leading-relaxed"
        >
          Hi, I'm <span className="text-white font-semibold">{profile.name}</span> — {profile.heroSub}
        </motion.p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="px-8 py-4 rounded-2xl bg-gradient-accent text-white font-bold text-sm shadow-xl hover:shadow-indigo-500/25 hover:scale-105 transition-all flex items-center gap-2 group"
          >
            View Projects
            <ArrowDownRight size={18} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="px-8 py-4 rounded-2xl glass-card text-white font-bold text-sm border border-white/15 hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <Send size={16} className="text-cyan-400" /> Let's Work Together
          </a>

          <button
            onClick={onOpenResume}
            className="px-6 py-4 rounded-2xl glass-card text-gray-300 hover:text-white font-semibold text-sm border border-white/10 hover:border-white/20 transition-all flex items-center gap-2"
          >
            <Download size={16} /> Resume PDF
          </button>
        </div>

        {/* Social Links Bar */}
        <div className="flex items-center justify-center gap-4 pt-4 border-t border-white/10 max-w-md mx-auto">
          <span className="text-xs text-gray-400 font-mono">CONNECT:</span>
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass-card text-gray-400 hover:text-white hover:border-indigo-500/40 hover:scale-110 transition-all"
              title={social.platform}
            >
              <DynamicIcon name={social.icon} size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

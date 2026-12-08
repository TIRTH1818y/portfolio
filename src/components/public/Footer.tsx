import React from 'react';
import type { PortfolioData } from '../../types';
import { DynamicIcon } from '../common/DynamicIcon';
import { Shield, ArrowUp } from 'lucide-react';

interface FooterProps {
  data: PortfolioData;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ data, onOpenAdmin }) => {
  const profile = data.profile;
  const socialLinks = data.socialLinks?.filter((s) => s.enabled) || [];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 glass-panel py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center font-bold text-white text-xs">
                {profile.name.charAt(0)}
              </div>
              <span className="text-xl font-extrabold uppercase text-white tracking-tight">
                {profile.name}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono">
              {profile.positioning} • {profile.location}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-card text-gray-400 hover:text-white hover:border-indigo-500/50 transition-all"
                title={s.platform}
              >
                <DynamicIcon name={s.icon} size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom copyright & actions */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-mono">
          <div>
            © {new Date().getFullYear()} {profile.name}. All rights reserved. Powered by Portfoliyo CMS.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenAdmin}
              className="hover:text-indigo-400 flex items-center gap-1 transition-colors"
            >
              <Shield size={14} /> Admin Portal
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl glass-card text-gray-300 hover:text-white transition-all"
              title="Scroll to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import type { PortfolioData } from '../../../types';
import { dataService } from '../../../services/dataService';
import { Image as ImageIcon, Film, User, Trash2, ExternalLink } from 'lucide-react';

interface MediaManagerProps {
  data: PortfolioData;
}

export const MediaManager: React.FC<MediaManagerProps> = ({ data }) => {
  const projects = data.projects || [];
  const videos = projects.filter((p) => p.demoVideoUrl);

  const handleClearVideo = (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    if (confirm(`Remove demo video from "${target.title}"?`)) {
      dataService.saveProject({ ...target, demoVideoUrl: '', demoEnabled: false });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
          <ImageIcon className="text-cyan-400" size={22} /> Media & Assets Manager
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Inspect all profile images, project covers, screenshots, and demo videos connected to your portfolio.
        </p>
      </div>

      {/* Profile Image */}
      <div className="glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
        <img
          src={data.profile.profileImage}
          alt={data.profile.name}
          className="w-16 h-16 rounded-2xl object-cover border border-white/15 bg-zinc-900"
        />
        <div>
          <div className="text-xs font-mono text-indigo-400 flex items-center gap-1.5">
            <User size={13} /> PROFILE AVATAR
          </div>
          <div className="text-sm font-bold text-white mt-0.5">{data.profile.name}</div>
          <div className="text-[11px] font-mono text-gray-400 truncate max-w-md">
            {data.profile.profileImage}
          </div>
        </div>
      </div>

      {/* Demo Videos */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
          <Film size={14} /> Project Demo Videos ({videos.length})
        </h3>
        {videos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videos.map((proj) => (
              <div
                key={proj.id}
                className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">{proj.title}</div>
                  <div className="text-[11px] font-mono text-gray-400 truncate">
                    {proj.videoTitle || 'Demo Video'} {proj.videoDuration ? `• ${proj.videoDuration}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleClearVideo(proj.id)}
                  className="p-2 rounded-xl bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 shrink-0"
                  title="Remove video"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 rounded-2xl glass-card border border-white/10 text-xs font-mono text-gray-400">
            No demo videos uploaded yet. Add MP4/WebM demo videos inside Projects CMS.
          </div>
        )}
      </div>

      {/* Project Covers & Screenshots */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
          Project Covers & Galleries ({projects.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((proj) => (
            <div key={proj.id} className="glass-card rounded-2xl border border-white/10 overflow-hidden">
              <div className="relative h-36 bg-zinc-900">
                <img src={proj.heroImage} alt={proj.title} className="w-full h-full object-cover" />
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-mono bg-black/75 text-white border border-white/15">
                  {proj.gallery?.length || 1} asset(s)
                </span>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{proj.title}</div>
                  <div className="text-[10px] font-mono text-gray-400">
                    {proj.archived ? 'Archived' : proj.published ? 'Published' : 'Draft'}
                  </div>
                </div>
                <a
                  href={proj.heroImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300"
                  title="Open asset"
                >
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

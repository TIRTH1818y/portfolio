import React, { useState } from 'react';
import type { PortfolioData, Project } from '../../types';
import { dataService } from '../../services/dataService';
import { isFirebaseConfigured } from '../../services/firebase';
import { FolderKanban, Cpu, MessageSquare, Briefcase, Plus, Sparkles, FileText, Palette, CloudUpload } from 'lucide-react';

interface AdminDashboardViewProps {
  data: PortfolioData;
  onNavigateTab: (tabId: string) => void;
  onNewProject: () => void;
  onNewSkill: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  data,
  onNavigateTab,
  onNewProject,
  onNewSkill,
}) => {
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState('');
  const projects = data.projects || [];
  const publishedCount = projects.filter((p) => p.published).length;
  const skillsCount = data.skills?.length || 0;
  const messages = data.contactMessages || [];
  const unreadMessagesCount = messages.filter((m) => m.status === 'new').length;
  const expCount = data.experiences?.length || 0;

  const toggleProjectPublished = (project: Project) => {
    dataService.saveProject({ ...project, published: !project.published });
  };

  const handleSyncToFirebase = async () => {
    setSyncing(true);
    setSyncMsg('');
    const res = await dataService.syncAllToFirebase();
    setSyncing(false);
    setSyncMsg(res.ok ? 'All portfolio data synced to Firestore!' : res.error || 'Sync failed');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner / Welcome */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-900/40">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {isFirebaseConfigured ? 'FIREBASE FIRESTORE CONNECTED' : 'LOCAL CMS STORAGE MODE'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            WELCOME BACK, {data.profile.name.toUpperCase()}
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Every edit made here instantly reflects on your live public portfolio without source code changes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isFirebaseConfigured && (
            <button
              type="button"
              onClick={handleSyncToFirebase}
              disabled={syncing}
              className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs border border-emerald-500/40 transition-all flex items-center gap-1.5"
            >
              <CloudUpload size={16} /> {syncing ? 'Syncing...' : 'Sync All to Firebase'}
            </button>
          )}
          <button
            onClick={onNewProject}
            className="px-4 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-1.5 shadow-lg hover:scale-105 transition-all"
          >
            <Plus size={16} /> Add Project
          </button>
          <button
            onClick={onNewSkill}
            className="px-4 py-2.5 rounded-xl glass-card text-white font-semibold text-xs border border-white/15 hover:bg-white/10 transition-all flex items-center gap-1.5"
          >
            <Plus size={16} /> Add Skill
          </button>
        </div>
      </div>

      {syncMsg && (
        <div className="p-3.5 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-xs font-mono text-indigo-200">
          {syncMsg}
        </div>
      )}

      {/* Overview Stat Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigateTab('projects')}
          className="glass-card p-5 rounded-2xl border border-white/10 hover:border-indigo-500/50 cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between text-indigo-400 mb-3">
            <FolderKanban size={22} />
            <span className="text-[11px] font-mono text-gray-400">{publishedCount}/{projects.length} LIVE</span>
          </div>
          <div className="text-3xl font-black text-white">{projects.length}</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Total Projects</div>
        </div>

        <div
          onClick={() => onNavigateTab('skills')}
          className="glass-card p-5 rounded-2xl border border-white/10 hover:border-cyan-500/50 cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between text-cyan-400 mb-3">
            <Cpu size={22} />
            <span className="text-[11px] font-mono text-gray-400">ACTIVE</span>
          </div>
          <div className="text-3xl font-black text-white">{skillsCount}</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Skills & Tech</div>
        </div>

        <div
          onClick={() => onNavigateTab('messages')}
          className="glass-card p-5 rounded-2xl border border-white/10 hover:border-amber-500/50 cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between text-amber-400 mb-3">
            <MessageSquare size={22} />
            {unreadMessagesCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500 text-black font-bold">
                {unreadMessagesCount} NEW
              </span>
            )}
          </div>
          <div className="text-3xl font-black text-white">{messages.length}</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Contact Messages</div>
        </div>

        <div
          onClick={() => onNavigateTab('experience')}
          className="glass-card p-5 rounded-2xl border border-white/10 hover:border-emerald-500/50 cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between text-emerald-400 mb-3">
            <Briefcase size={22} />
            <span className="text-[11px] font-mono text-gray-400">TIMELINE</span>
          </div>
          <div className="text-3xl font-black text-white">{expCount}</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Experience Entries</div>
        </div>
      </div>

      {/* Quick Actions Panel */}
      <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
        <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono flex items-center gap-2">
          <Sparkles size={16} className="text-indigo-400" /> CMS QUICK MANAGEMENT SHORTCUTS
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <button
            onClick={() => onNavigateTab('profile')}
            className="p-3.5 rounded-2xl glass-card text-xs font-semibold text-gray-300 hover:text-white hover:border-indigo-500/40 text-left transition-all space-y-1"
          >
            <div className="text-indigo-400 font-bold">Edit Profile</div>
            <div className="text-[10px] text-gray-500">Bio, Name, Status</div>
          </button>

          <button
            onClick={() => onNavigateTab('resume')}
            className="p-3.5 rounded-2xl glass-card text-xs font-semibold text-gray-300 hover:text-white hover:border-cyan-500/40 text-left transition-all space-y-1"
          >
            <div className="text-cyan-400 font-bold flex items-center gap-1"><FileText size={14} /> Resume</div>
            <div className="text-[10px] text-gray-500">Upload PDF link</div>
          </button>

          <button
            onClick={() => onNavigateTab('theme')}
            className="p-3.5 rounded-2xl glass-card text-xs font-semibold text-gray-300 hover:text-white hover:border-purple-500/40 text-left transition-all space-y-1"
          >
            <div className="text-purple-400 font-bold flex items-center gap-1"><Palette size={14} /> Theme</div>
            <div className="text-[10px] text-gray-500">Colors, Radius</div>
          </button>

          <button
            onClick={() => onNavigateTab('social-links')}
            className="p-3.5 rounded-2xl glass-card text-xs font-semibold text-gray-300 hover:text-white hover:border-emerald-500/40 text-left transition-all space-y-1"
          >
            <div className="text-emerald-400 font-bold">Social Links</div>
            <div className="text-[10px] text-gray-500">GitHub, LinkedIn</div>
          </button>

          <button
            onClick={() => onNavigateTab('services')}
            className="p-3.5 rounded-2xl glass-card text-xs font-semibold text-gray-300 hover:text-white hover:border-amber-500/40 text-left transition-all space-y-1"
          >
            <div className="text-amber-400 font-bold">Services</div>
            <div className="text-[10px] text-gray-500">Manage Offerings</div>
          </button>

          <button
            onClick={() => onNavigateTab('blog')}
            className="p-3.5 rounded-2xl glass-card text-xs font-semibold text-gray-300 hover:text-white hover:border-rose-500/40 text-left transition-all space-y-1"
          >
            <div className="text-rose-400 font-bold">Blog / Articles</div>
            <div className="text-[10px] text-gray-500">Publish posts</div>
          </button>
        </div>
      </div>

      {/* Grid: Recent Projects & Messages Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects Box */}
        <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <FolderKanban size={18} className="text-indigo-400" /> Recent Portfolio Projects
            </h3>
            <button
              onClick={() => onNavigateTab('projects')}
              className="text-xs font-mono text-indigo-400 hover:underline"
            >
              View All ({projects.length}) →
            </button>
          </div>

          <div className="space-y-3">
            {projects.slice(0, 5).map((project) => (
              <div
                key={project.id}
                className="p-3.5 rounded-2xl glass-card border border-white/5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10"
                  />
                  <div className="truncate">
                    <div className="text-sm font-bold text-white truncate">{project.title}</div>
                    <div className="text-[11px] text-gray-400 font-mono truncate">{project.category} • {project.projectType}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleProjectPublished(project)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold transition-all ${
                      project.published
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                    }`}
                  >
                    {project.published ? 'Published' : 'Draft'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Messages Inbox */}
        <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <MessageSquare size={18} className="text-amber-400" /> Contact Submissions Inbox
            </h3>
            <button
              onClick={() => onNavigateTab('messages')}
              className="text-xs font-mono text-amber-400 hover:underline"
            >
              Manage Inbox ({messages.length}) →
            </button>
          </div>

          {messages.length === 0 ? (
            <div className="text-center py-8 text-xs text-gray-400 font-mono">
              No contact messages received yet.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 4).map((msg) => (
                <div key={msg.id} className="p-3.5 rounded-2xl glass-card border border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{msg.name}</span>
                    <span className="text-[11px] font-mono text-gray-400">{msg.date}</span>
                  </div>
                  <div className="text-xs text-indigo-400 font-semibold">{msg.email}</div>
                  <p className="text-xs text-gray-300 line-clamp-1">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

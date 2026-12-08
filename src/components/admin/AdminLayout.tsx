import React, { useState } from 'react';
import type { PortfolioData } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { AdminDashboardView } from './AdminDashboardView';
import { ProfileEditor } from './editors/ProfileEditor';
import { ProjectsEditor } from './editors/ProjectsEditor';
import { SkillsEditor } from './editors/SkillsEditor';
import { ExperienceEditor } from './editors/ExperienceEditor';
import { ServicesSocialEditor } from './editors/ServicesSocialEditor';
import { ResumeEditor } from './editors/ResumeEditor';
import { BlogEditor } from './editors/BlogEditor';
import { MessagesInbox } from './editors/MessagesInbox';
import { ThemeEditor } from './editors/ThemeEditor';
import { SeoSettingsEditor } from './editors/SeoSettingsEditor';
import { ThreeSettingsEditor } from './editors/ThreeSettingsEditor';
import { MediaManager } from './editors/MediaManager';

import {
  LayoutDashboard,
  User,
  FolderKanban,
  Cpu,
  Briefcase,
  Layers,
  FileText,
  BookOpen,
  MessageSquare,
  Palette,
  Globe,
  Box,
  Image as ImageIcon,
  LogOut,
  ArrowLeft,
  X,
} from 'lucide-react';

interface AdminLayoutProps {
  data: PortfolioData;
  onCloseAdmin: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ data, onCloseAdmin }) => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile & Hero', icon: User },
    { id: 'projects', label: 'Projects CMS', icon: FolderKanban, count: data.projects?.length },
    { id: 'skills', label: 'Skills & Tech', icon: Cpu, count: data.skills?.length },
    { id: 'experience', label: 'Experience & Edu', icon: Briefcase },
    { id: 'services', label: 'Services & Socials', icon: Layers },
    { id: 'three-settings', label: '3D & WebGL', icon: Box },
    { id: 'media', label: 'Media Library', icon: ImageIcon },
    { id: 'resume', label: 'Resume PDF', icon: FileText },
    { id: 'blog', label: 'Blog Articles', icon: BookOpen, count: data.blogPosts?.length },
    { id: 'messages', label: 'Messages Inbox', icon: MessageSquare, count: data.contactMessages?.filter((m) => m.status === 'new').length },
    { id: 'theme', label: 'Theme Customizer', icon: Palette },
    { id: 'seo', label: 'SEO & Settings', icon: Globe },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-zinc-950 text-white flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 glass-panel border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between shrink-0 max-h-[38vh] md:max-h-none">
        <div className="p-3 sm:p-5 space-y-3 sm:space-y-6 overflow-y-auto">
          {/* Admin Header Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-accent flex items-center justify-center font-extrabold text-white text-sm shadow-md">
                CMS
              </div>
              <div>
                <span className="text-sm font-extrabold tracking-tight block text-white uppercase">
                  ADMIN PORTAL
                </span>
                <span className="text-[10px] text-emerald-400 font-mono block">
                  LIVE PORTFOLIO SYNC
                </span>
              </div>
            </div>

            <button
              onClick={onCloseAdmin}
              className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex md:flex-col gap-1.5 md:gap-1 overflow-x-auto md:overflow-x-visible pb-1 md:pb-0">
            {tabs.map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 md:w-full px-3.5 py-2 md:py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-accent text-white shadow-lg shadow-indigo-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp size={16} />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && tab.count > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        isActive ? 'bg-white text-indigo-600' : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-3 sm:p-4 border-t border-white/10 flex md:flex-col gap-2">
          <button
            onClick={onCloseAdmin}
            className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center justify-center gap-2 border border-white/15 transition-all"
          >
            <ArrowLeft size={14} /> Back to Portfolio
          </button>

          <button
            onClick={() => {
              logout();
              onCloseAdmin();
            }}
            className="w-full py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-semibold text-xs flex items-center justify-center gap-2 border border-rose-500/30 transition-all"
          >
            <LogOut size={14} /> Sign Out Admin
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-zinc-950/80">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'dashboard' && (
            <AdminDashboardView
              data={data}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onNewProject={() => setActiveTab('projects')}
              onNewSkill={() => setActiveTab('skills')}
            />
          )}
          {activeTab === 'profile' && <ProfileEditor profile={data.profile} />}
          {activeTab === 'projects' && <ProjectsEditor projects={data.projects} />}
          {activeTab === 'skills' && <SkillsEditor skills={data.skills} />}
          {activeTab === 'experience' && <ExperienceEditor data={data} />}
          {activeTab === 'services' && <ServicesSocialEditor data={data} />}
          {activeTab === 'three-settings' && <ThreeSettingsEditor settings={data.threeSettings} />}
          {activeTab === 'media' && <MediaManager data={data} />}
          {activeTab === 'resume' && <ResumeEditor resume={data.resume} />}
          {activeTab === 'blog' && <BlogEditor posts={data.blogPosts} />}
          {activeTab === 'messages' && <MessagesInbox messages={data.contactMessages} />}
          {activeTab === 'theme' && <ThemeEditor theme={data.themeSettings} />}
          {activeTab === 'seo' && <SeoSettingsEditor seo={data.seoSettings} site={data.siteSettings} />}
        </div>
      </main>
    </div>
  );
};

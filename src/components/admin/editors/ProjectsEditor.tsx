import React, { useState } from 'react';
import type { Project } from '../../../types';
import { dataService } from '../../../services/dataService';
import { uploadPortfolioMedia } from '../../../services/storageService';
import { Plus, Trash2, Edit2, ArrowUp, ArrowDown, X, FolderKanban, GitBranch, Archive, Film, Upload } from 'lucide-react';
import { GitHubImportModal } from './GitHubImportModal';

interface ProjectsEditorProps {
  projects: Project[];
}

export const ProjectsEditor: React.FC<ProjectsEditorProps> = ({ projects }) => {
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [githubModalOpen, setGithubModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'active' | 'draft' | 'archived' | 'all'>('active');
  const [uploadError, setUploadError] = useState('');

  const handleCreateNew = () => {
    setEditingProject({
      id: 'proj-' + Date.now(),
      title: 'New Portfolio Project',
      slug: 'new-project-' + Date.now(),
      shortDesc: 'Short project overview description.',
      fullDesc: 'Detailed explanation of the project features and design.',
      category: 'Flutter',
      technologies: ['Flutter', 'Dart', 'Firebase'],
      heroImage: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80',
      gallery: [],
      featured: false,
      published: true,
      projectDate: '2024',
      projectType: 'Mobile App',
      displayOrder: projects.length + 1,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title) return;
    dataService.saveProject(editingProject as Project);
    setEditingProject(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      dataService.deleteProject(id);
    }
  };

  const handleArchiveToggle = (proj: Project) => {
    const nextArchived = !proj.archived;
    dataService.saveProject({
      ...proj,
      archived: nextArchived,
      published: nextArchived ? false : proj.published,
      featured: nextArchived ? false : proj.featured,
    });
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    if (!['video/mp4', 'video/webm'].includes(file.type)) {
      setUploadError('Only MP4 or WebM video files are supported.');
      return;
    }
    try {
      const { url } = await uploadPortfolioMedia(file, 'videos', 12);
      setEditingProject((prev) => ({
        ...prev,
        demoVideoUrl: url,
        demoEnabled: true,
      }));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Video upload failed.');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file.');
      return;
    }
    try {
      const { url } = await uploadPortfolioMedia(file, 'projects', 4);
      setEditingProject((prev) => ({
        ...prev,
        heroImage: url,
      }));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Image upload failed.');
    }
  };

  const visibleProjects = projects.filter((p) => {
    if (statusFilter === 'archived') return Boolean(p.archived);
    if (statusFilter === 'draft') return !p.archived && !p.published;
    if (statusFilter === 'active') return !p.archived;
    return true;
  });

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newProjects = [...projects];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newProjects.length) return;

    const temp = newProjects[index];
    newProjects[index] = newProjects[targetIdx];
    newProjects[targetIdx] = temp;

    dataService.reorderProjects(newProjects);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <FolderKanban className="text-indigo-400" size={22} /> Projects CMS Management
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Create, edit, reorder, publish/draft projects on your portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setGithubModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 border border-white/15 transition-all"
          >
            <GitBranch size={16} /> Import from GitHub
          </button>

          <button
            onClick={handleCreateNew}
            className="px-5 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
          >
            <Plus size={16} /> Add New Project
          </button>
        </div>
      </div>

      {/* Edit Form Drawer Modal */}
      {editingProject && (
        <form onSubmit={handleSave} className="glass-panel p-6 sm:p-8 rounded-3xl border border-indigo-500/40 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <h3 className="text-base font-extrabold text-white uppercase">
              {editingProject.id && projects.some((p) => p.id === editingProject.id) ? 'Edit Project Details' : 'Create New Project'}
            </h3>
            <button
              type="button"
              onClick={() => setEditingProject(null)}
              className="p-2 rounded-full glass-card text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">PROJECT TITLE *</label>
              <input
                type="text"
                required
                value={editingProject.title || ''}
                onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">CATEGORY *</label>
              <input
                type="text"
                required
                placeholder="Flutter, AI, Python, Mobile, Automation, Web"
                value={editingProject.category || ''}
                onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">HERO IMAGE URL *</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={editingProject.heroImage || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, heroImage: e.target.value })}
                  className="flex-1 px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
                />
                <label className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1 shrink-0">
                  <Upload size={13} /> Upload
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">3D VISUAL WORLD TYPE</label>
              <select
                value={editingProject.visualType || 'web'}
                onChange={(e) => setEditingProject({ ...editingProject, visualType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl glass-card bg-zinc-900 text-xs text-white border border-white/10"
              >
                <option value="expense">ExpenseCalculator (Financial Ledger)</option>
                <option value="openvideoai">OpenVideoAI (NLE Timeline)</option>
                <option value="apexdrive">ApexDrive (Racing Cockpit)</option>
                <option value="telegram">Telegram Automation (Node Flow)</option>
                <option value="marketplace">Vehicle Parts Marketplace (Roles)</option>
                <option value="kuber">KUBER (Business Analytics)</option>
                <option value="analytics">Analytics Dashboard</option>
                <option value="web">Web / Software Interface</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">PROJECT TYPE / ROLE</label>
              <input
                type="text"
                placeholder="Mobile App, AI Companion, Desktop Tool"
                value={editingProject.projectType || ''}
                onChange={(e) => setEditingProject({ ...editingProject, projectType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">GITHUB URL</label>
              <input
                type="url"
                value={editingProject.githubUrl || ''}
                onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">LIVE DEMO / APP STORE URL</label>
              <input
                type="url"
                value={editingProject.liveUrl || ''}
                onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">SHORT SUMMARY *</label>
            <textarea
              rows={2}
              required
              value={editingProject.shortDesc || ''}
              onChange={(e) => setEditingProject({ ...editingProject, shortDesc: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">FULL DESCRIPTION</label>
            <textarea
              rows={4}
              value={editingProject.fullDesc || ''}
              onChange={(e) => setEditingProject({ ...editingProject, fullDesc: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">TECHNOLOGIES (Comma separated)</label>
            <input
              type="text"
              value={editingProject.technologies?.join(', ') || ''}
              onChange={(e) =>
                setEditingProject({
                  ...editingProject,
                  technologies: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
                })
              }
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">PROBLEM STATEMENT</label>
              <textarea
                rows={2}
                value={editingProject.problem || ''}
                onChange={(e) => setEditingProject({ ...editingProject, problem: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">SOLUTION DESCRIPTION</label>
              <textarea
                rows={2}
                value={editingProject.solution || ''}
                onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
          </div>

          {/* Demo Video CMS Management */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase flex items-center gap-1.5">
                <Film size={14} /> Project Demo Video (MP4 / WebM)
              </span>
              <label className="px-3 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-xs font-bold text-indigo-300 cursor-pointer flex items-center gap-1.5">
                <Upload size={13} /> Upload MP4/WebM
                <input type="file" accept="video/mp4,video/webm" onChange={handleVideoUpload} className="hidden" />
              </label>
            </div>

            {uploadError && <div className="text-xs text-rose-400 font-mono">{uploadError}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-mono text-gray-400 block mb-1">DEMO VIDEO URL</label>
                <input
                  type="text"
                  placeholder="https://... or uploaded video"
                  value={editingProject.demoVideoUrl || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, demoVideoUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-gray-400 block mb-1">VIDEO THUMBNAIL URL</label>
                <input
                  type="text"
                  placeholder="Optional custom thumbnail URL"
                  value={editingProject.videoThumbnail || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, videoThumbnail: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-gray-400 block mb-1">VIDEO TITLE</label>
                <input
                  type="text"
                  value={editingProject.videoTitle || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, videoTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-gray-400 block mb-1">DURATION (e.g. 0:24)</label>
                <input
                  type="text"
                  value={editingProject.videoDuration || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, videoDuration: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProject.demoEnabled ?? true}
                  onChange={(e) => setEditingProject({ ...editingProject, demoEnabled: e.target.checked })}
                  className="w-4 h-4 accent-cyan-400"
                />
                Enable Demo Video
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProject.showComingSoon ?? false}
                  onChange={(e) => setEditingProject({ ...editingProject, showComingSoon: e.target.checked })}
                  className="w-4 h-4 accent-indigo-400"
                />
                Show "Preview Coming Soon" when no video
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-white">
              <input
                type="checkbox"
                checked={editingProject.published ?? true}
                onChange={(e) => setEditingProject({ ...editingProject, published: e.target.checked })}
                className="w-4 h-4 rounded text-indigo-500"
              />
              Published Publicly
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-emerald-400">
              <input
                type="checkbox"
                checked={editingProject.featured ?? false}
                onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                className="w-4 h-4 rounded text-emerald-500"
              />
              Featured Project Badge
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setEditingProject(null)}
              className="px-5 py-2.5 rounded-xl glass-card text-gray-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-accent text-white text-xs font-bold shadow-lg"
            >
              Save Project
            </button>
          </div>
        </form>
      )}

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['active', 'draft', 'archived', 'all'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase border transition-all ${
              statusFilter === tab
                ? 'bg-indigo-600 text-white border-indigo-400'
                : 'glass-card text-gray-400 border-white/10 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Projects Reorderable Table / List */}
      <div className="space-y-3">
        {visibleProjects.map((proj, idx) => (
          <div
            key={proj.id}
            className="glass-card p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => handleMove(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 text-gray-300"
                >
                  <ArrowUp size={12} />
                </button>
                <button
                  onClick={() => handleMove(idx, 'down')}
                  disabled={idx === projects.length - 1}
                  className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 text-gray-300"
                >
                  <ArrowDown size={12} />
                </button>
              </div>

              <img
                src={proj.heroImage}
                alt={proj.title}
                className="w-14 h-14 rounded-xl object-cover border border-white/10"
              />

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">{proj.title}</h3>
                  {proj.featured && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/20 text-emerald-400">
                      FEATURED
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-400 font-mono">{proj.category} • {proj.projectType}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-center">
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-mono ${proj.published ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-500/20 text-gray-400'}`}>
                {proj.published ? 'Published' : 'Draft'}
              </span>

              <button
                onClick={() => setEditingProject(proj)}
                className="p-2 rounded-xl glass-card text-indigo-400 hover:text-white hover:bg-indigo-500/20"
                title="Edit Project"
              >
                <Edit2 size={16} />
              </button>

              <button
                onClick={() => handleArchiveToggle(proj)}
                className={`p-2 rounded-xl glass-card ${
                  proj.archived
                    ? 'text-emerald-400 hover:bg-emerald-500/20'
                    : 'text-amber-400 hover:bg-amber-500/20'
                }`}
                title={proj.archived ? 'Restore from Archive' : 'Archive Project'}
              >
                <Archive size={16} />
              </button>

              <button
                onClick={() => handleDelete(proj.id)}
                className="p-2 rounded-xl glass-card text-rose-400 hover:text-white hover:bg-rose-500/20"
                title="Delete Project"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <GitHubImportModal
        isOpen={githubModalOpen}
        onClose={() => setGithubModalOpen(false)}
        existingProjects={projects}
      />
    </div>
  );
};

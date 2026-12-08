import React, { useEffect, useMemo, useState } from 'react';
import type { Project } from '../../../types';
import {
  DEFAULT_GITHUB_USERNAME,
  buildDraftProjectFromRepo,
  fetchGitHubProfileAndRepos,
  fetchRepoReadme,
  isRepoAlreadyImported,
} from '../../../services/githubService';
import type { GitHubRepo } from '../../../services/githubService';
import { dataService } from '../../../services/dataService';
import {
  X,
  RefreshCw,
  Search,
  GitBranch,
  Star,
  GitFork,
  CheckCircle2,
  AlertCircle,
  Eye,
  Save,
  Sparkles,
  Check,
  ArrowLeft,
} from 'lucide-react';

interface GitHubImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingProjects: Project[];
}

export const GitHubImportModal: React.FC<GitHubImportModalProps> = ({
  isOpen,
  onClose,
  existingProjects,
}) => {
  const [username, setUsername] = useState(DEFAULT_GITHUB_USERNAME);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fromCache, setFromCache] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [originFilter, setOriginFilter] = useState<'all' | 'original' | 'fork'>('all');
  const [sortBy, setSortBy] = useState<'updated' | 'stars'>('updated');

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [previewDrafts, setPreviewDrafts] = useState<Project[]>([]);
  const [activeDraftIdx, setActiveDraftIdx] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState<'select' | 'preview'>('select');
  const [importNotice, setImportNotice] = useState('');

  const loadRepos = async (forceRefresh = false) => {
    setLoading(true);
    setErrorMsg('');
    const res = await fetchGitHubProfileAndRepos(username.trim() || DEFAULT_GITHUB_USERNAME, forceRefresh);
    setRepos(res.repos);
    setFromCache(res.fromCache);
    if (res.error) setErrorMsg(res.error);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen && repos.length === 0) {
      loadRepos(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const languages = useMemo(() => {
    const langs = new Set<string>();
    repos.forEach((r) => {
      if (r.language) langs.add(r.language);
    });
    return ['All', ...Array.from(langs).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    return repos
      .filter((r) => {
        if (r.private) return false;
        if (originFilter === 'original' && r.fork) return false;
        if (originFilter === 'fork' && !r.fork) return false;
        if (languageFilter !== 'All' && r.language !== languageFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = r.name.toLowerCase().includes(q);
          const matchDesc = (r.description || '').toLowerCase().includes(q);
          if (!matchName && !matchDesc) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      });
  }, [repos, originFilter, languageFilter, searchQuery, sortBy]);

  if (!isOpen) return null;

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAnalyzeSelected = async () => {
    if (selectedIds.length === 0) return;
    setAnalyzing(true);
    const chosen = repos.filter((r) => selectedIds.includes(r.id));
    const drafts: Project[] = [];

    for (let i = 0; i < chosen.length; i++) {
      const repo = chosen[i];
      const readme = await fetchRepoReadme(repo.full_name);
      drafts.push(buildDraftProjectFromRepo(repo, readme, existingProjects.length + i + 1));
    }

    setPreviewDrafts(drafts);
    setActiveDraftIdx(0);
    setAnalyzing(false);
    setStep('preview');
  };

  const activeDraft = previewDrafts[activeDraftIdx];

  const updateActiveDraft = (patch: Partial<Project>) => {
    setPreviewDrafts((prev) =>
      prev.map((d, idx) => (idx === activeDraftIdx ? { ...d, ...patch } : d))
    );
  };

  const handleSaveDraft = (publishImmediately: boolean) => {
    if (!activeDraft) return;
    const toSave: Project = {
      ...activeDraft,
      published: publishImmediately,
    };
    dataService.saveProject(toSave);

    const remaining = previewDrafts.filter((_, idx) => idx !== activeDraftIdx);
    if (remaining.length === 0) {
      setImportNotice(
        `Saved "${toSave.title}" as ${publishImmediately ? 'Published' : 'Draft'}!`
      );
      setSelectedIds([]);
      setPreviewDrafts([]);
      setStep('select');
    } else {
      setPreviewDrafts(remaining);
      setActiveDraftIdx(0);
    }
  };

  const handleSaveAllDrafts = () => {
    previewDrafts.forEach((draft) => {
      dataService.saveProject({ ...draft, published: false });
    });
    setImportNotice(`Saved ${previewDrafts.length} repositories as Drafts in Projects CMS.`);
    setSelectedIds([]);
    setPreviewDrafts([]);
    setStep('select');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl glass-panel border border-white/15 rounded-3xl overflow-hidden shadow-2xl my-4 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <GitBranch size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-white uppercase tracking-tight">
                Import From GitHub
              </h2>
              <p className="text-[11px] font-mono text-gray-400">
                Fetch → Analyze → Preview → Edit → Save Draft → Publish
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full glass-card text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {importNotice && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span>{importNotice}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-2">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {step === 'select' ? (
            <>
              {/* Fetch Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="GitHub Username"
                  className="px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 font-mono w-48"
                />
                <button
                  type="button"
                  onClick={() => loadRepos(true)}
                  disabled={loading}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-2 border border-white/10"
                >
                  <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                  {loading ? 'Fetching...' : 'Refresh Repositories'}
                </button>
                {fromCache && (
                  <span className="text-[10px] font-mono text-gray-400 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                    Cached snapshot
                  </span>
                )}
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search repositories..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                  />
                </div>

                <select
                  value={languageFilter}
                  onChange={(e) => setLanguageFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl glass-card bg-zinc-900 text-xs text-white border border-white/10"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      Language: {lang}
                    </option>
                  ))}
                </select>

                <select
                  value={originFilter}
                  onChange={(e) => setOriginFilter(e.target.value as 'all' | 'original' | 'fork')}
                  className="px-3 py-2 rounded-xl glass-card bg-zinc-900 text-xs text-white border border-white/10"
                >
                  <option value="all">Origin: All Public</option>
                  <option value="original">Original Only</option>
                  <option value="fork">Forked Only</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'updated' | 'stars')}
                  className="px-3 py-2 rounded-xl glass-card bg-zinc-900 text-xs text-white border border-white/10"
                >
                  <option value="updated">Sort: Recently Updated</option>
                  <option value="stars">Sort: Most Stars</option>
                </select>
              </div>

              {/* Repo List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[44vh] overflow-y-auto pr-1">
                {filteredRepos.map((repo) => {
                  const imported = isRepoAlreadyImported(repo, existingProjects);
                  const selected = selectedIds.includes(repo.id);
                  return (
                    <div
                      key={repo.id}
                      onClick={() => !imported && toggleSelect(repo.id)}
                      className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-2 ${
                        imported
                          ? 'glass-card border-emerald-500/30 opacity-65 cursor-not-allowed'
                          : selected
                            ? 'bg-indigo-500/15 border-indigo-400 cursor-pointer'
                            : 'glass-card border-white/10 hover:border-white/25 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-white flex items-center gap-2">
                            {repo.name}
                            {repo.fork && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-gray-400">
                                Fork
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-gray-400 line-clamp-2 mt-1">
                            {repo.description || 'No description provided on GitHub.'}
                          </p>
                        </div>

                        {imported ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                            Imported
                          </span>
                        ) : (
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                              selected
                                ? 'bg-indigo-500 border-indigo-400 text-white'
                                : 'border-white/20'
                            }`}
                          >
                            {selected && <Check size={12} />}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 pt-2 border-t border-white/5">
                        <div className="flex items-center gap-3">
                          <span>{repo.language || 'Multi-lang'}</span>
                          <span className="flex items-center gap-1">
                            <Star size={11} className="text-amber-400" /> {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork size={11} /> {repo.forks_count}
                          </span>
                        </div>
                        <span>Updated {repo.updated_at.slice(0, 10)}</span>
                      </div>
                    </div>
                  );
                })}

                {!loading && filteredRepos.length === 0 && (
                  <div className="col-span-full text-center py-10 text-xs font-mono text-gray-500">
                    No matching repositories found.
                  </div>
                )}
              </div>
            </>
          ) : (
            activeDraft && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setStep('select')}
                    className="px-3 py-1.5 rounded-xl glass-card text-xs font-semibold text-gray-300 hover:text-white flex items-center gap-1.5"
                  >
                    <ArrowLeft size={14} /> Back to Repository List
                  </button>

                  <div className="text-xs font-mono text-indigo-400">
                    Previewing {activeDraftIdx + 1} of {previewDrafts.length} ({activeDraft.githubFullName})
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1">TITLE</label>
                    <input
                      type="text"
                      value={activeDraft.title}
                      onChange={(e) => updateActiveDraft({ title: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1">CATEGORY</label>
                    <input
                      type="text"
                      value={activeDraft.category}
                      onChange={(e) => updateActiveDraft({ category: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1">HERO IMAGE URL</label>
                    <input
                      type="url"
                      value={activeDraft.heroImage}
                      onChange={(e) => updateActiveDraft({ heroImage: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1">
                      TECHNOLOGIES (COMMA SEPARATED)
                    </label>
                    <input
                      type="text"
                      value={activeDraft.technologies.join(', ')}
                      onChange={(e) =>
                        updateActiveDraft({
                          technologies: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-mono text-gray-400 block mb-1">SHORT DESCRIPTION</label>
                  <input
                    type="text"
                    value={activeDraft.shortDesc}
                    onChange={(e) => updateActiveDraft({ shortDesc: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono text-gray-400 block mb-1">FULL DESCRIPTION</label>
                  <textarea
                    rows={3}
                    value={activeDraft.fullDesc}
                    onChange={(e) => updateActiveDraft({ fullDesc: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activeDraft.featured}
                      onChange={(e) => updateActiveDraft({ featured: e.target.checked })}
                      className="w-4 h-4 accent-indigo-500"
                    />
                    Featured Project
                  </label>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <span>Display Order:</span>
                    <input
                      type="number"
                      value={activeDraft.displayOrder}
                      onChange={(e) =>
                        updateActiveDraft({ displayOrder: parseInt(e.target.value, 10) || 1 })
                      }
                      className="w-20 px-2.5 py-1 rounded-lg glass-card border border-white/10 text-xs text-white"
                    />
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 bg-zinc-950/80">
          {step === 'select' ? (
            <>
              <span className="text-xs font-mono text-gray-400">
                {selectedIds.length} repository(ies) selected
              </span>
              <button
                type="button"
                disabled={selectedIds.length === 0 || analyzing}
                onClick={handleAnalyzeSelected}
                className="px-5 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 disabled:opacity-40"
              >
                <Eye size={15} />
                {analyzing ? 'Analyzing READMEs...' : 'Analyze & Preview Selected'}
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                {previewDrafts.length > 1 && (
                  <button
                    type="button"
                    onClick={handleSaveAllDrafts}
                    className="px-4 py-2.5 rounded-xl glass-card border border-white/15 text-xs font-bold text-gray-200 hover:text-white"
                  >
                    Save All ({previewDrafts.length}) as Drafts
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSaveDraft(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 border border-white/15"
                >
                  <Save size={14} /> Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveDraft(true)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-1.5 shadow-lg"
                >
                  <Sparkles size={14} /> Save & Publish
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

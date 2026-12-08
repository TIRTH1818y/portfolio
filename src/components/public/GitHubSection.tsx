import React, { useEffect, useState } from 'react';
import {
  DEFAULT_GITHUB_USERNAME,
  FALLBACK_GITHUB_PROFILE,
  fetchGitHubProfileAndRepos,
} from '../../services/githubService';
import type { GitHubRepo, GitHubUserProfile } from '../../services/githubService';
import { GitBranch, Star, GitFork, Users, BookMarked, ArrowUpRight, RefreshCw } from 'lucide-react';

export const GitHubSection: React.FC = () => {
  const [profile, setProfile] = useState<GitHubUserProfile>(FALLBACK_GITHUB_PROFILE);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [fromCache, setFromCache] = useState(false);

  const loadData = async (force = false) => {
    setLoading(true);
    const res = await fetchGitHubProfileAndRepos(DEFAULT_GITHUB_USERNAME, force);
    setProfile(res.profile);
    const topRepos = res.repos
      .filter((r) => !r.fork && !r.private)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 6);
    setRepos(topRepos);
    setFromCache(res.fromCache);
    setLoading(false);
  };

  useEffect(() => {
    loadData(false);
  }, []);

  return (
    <section id="github" className="py-20 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
              // OPEN SOURCE & REPOSITORIES
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
              GITHUB PROFILE
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => loadData(true)}
              aria-label="Refresh GitHub data"
              className="px-3.5 py-2 rounded-full glass-card border border-white/10 text-xs font-mono text-gray-300 hover:text-white flex items-center gap-2"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
              {fromCache ? 'CACHED' : 'LIVE API'}
            </button>
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-indigo-400 hover:text-white transition-all flex items-center gap-1.5"
            >
              <GitBranch size={14} /> @{profile.login} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Profile Summary Card */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={profile.avatar_url}
              alt={`${profile.login} GitHub avatar`}
              loading="lazy"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-white/20 object-cover bg-zinc-900"
            />
            <div className="space-y-1">
              <div className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                {profile.name || profile.login}
              </div>
              <div className="text-xs font-mono text-indigo-400">@{profile.login}</div>
              {profile.bio && (
                <p className="text-xs sm:text-sm text-gray-300 max-w-xl">{profile.bio}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full md:w-auto">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-xl font-black text-white flex items-center justify-center gap-1.5">
                <BookMarked size={15} className="text-indigo-400" />
                {profile.public_repos}
              </div>
              <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Repos</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-xl font-black text-white flex items-center justify-center gap-1.5">
                <Users size={15} className="text-cyan-400" />
                {profile.followers}
              </div>
              <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Followers</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
              <div className="text-xl font-black text-white">{profile.following}</div>
              <div className="text-[10px] font-mono text-gray-400 uppercase mt-0.5">Following</div>
            </div>
          </div>
        </div>

        {/* Selected Repositories Grid */}
        {repos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-3xl glass-card border border-white/10 hover:border-indigo-500/50 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold text-white group-hover:text-indigo-400 transition-colors truncate">
                      {repo.name}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-gray-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    />
                  </div>
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                    {repo.description || 'Open source repository on GitHub.'}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-3 border-t border-white/10">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                    {repo.language || 'Multi-stack'}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star size={12} className="text-amber-400" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

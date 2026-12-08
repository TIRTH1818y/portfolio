import type { Project } from '../types';

export const DEFAULT_GITHUB_USERNAME = 'TIRTH1818y';
const CACHE_KEY = 'portfoliyo_github_cache_v1';

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  private: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  topics: string[];
  license: { spdx_id: string; name: string } | null;
  default_branch: string;
}

interface GitHubCachePayload {
  username: string;
  fetchedAt: string;
  profile: GitHubUserProfile;
  repos: GitHubRepo[];
}

export const FALLBACK_GITHUB_PROFILE: GitHubUserProfile = {
  login: 'TIRTH1818y',
  name: 'SONIGARA TIRTH',
  avatar_url: 'https://avatars.githubusercontent.com/u/153047795?v=4',
  html_url: 'https://github.com/TIRTH1818y',
  bio: 'Software Developer building cross-platform Flutter apps, AI systems, and automation workflows.',
  location: 'Rajkot, Gujarat, India',
  public_repos: 15,
  followers: 5,
  following: 4,
  created_at: '2023-12-06T02:41:42Z',
  updated_at: '2026-12-04T07:59:43Z',
};

function readCache(username: string): GitHubCachePayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubCachePayload;
    if (parsed.username.toLowerCase() !== username.toLowerCase()) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload: GitHubCachePayload) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export async function fetchGitHubProfileAndRepos(
  username: string = DEFAULT_GITHUB_USERNAME,
  forceRefresh = false
): Promise<{
  profile: GitHubUserProfile;
  repos: GitHubRepo[];
  fromCache: boolean;
  fetchedAt: string;
  error?: string;
}> {
  const cached = readCache(username);
  if (!forceRefresh && cached) {
    const ageMs = Date.now() - new Date(cached.fetchedAt).getTime();
    if (ageMs < 10 * 60 * 1000) {
      return {
        profile: cached.profile,
        repos: cached.repos,
        fromCache: true,
        fetchedAt: cached.fetchedAt,
      };
    }
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        { headers: { Accept: 'application/vnd.github+json' } }
      ),
    ]);

    if (userRes.status === 403 || reposRes.status === 403 || userRes.status === 429 || reposRes.status === 429) {
      throw new Error('GitHub API rate limit reached. Showing cached data.');
    }
    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API error (${userRes.status}/${reposRes.status}).`);
    }

    const profile = (await userRes.json()) as GitHubUserProfile;
    const repos = (await reposRes.json()) as GitHubRepo[];
    const fetchedAt = new Date().toISOString();

    writeCache({ username, fetchedAt, profile, repos });
    return { profile, repos, fromCache: false, fetchedAt };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to reach GitHub API.';
    if (cached) {
      return {
        profile: cached.profile,
        repos: cached.repos,
        fromCache: true,
        fetchedAt: cached.fetchedAt,
        error: message,
      };
    }
    return {
      profile: FALLBACK_GITHUB_PROFILE,
      repos: [],
      fromCache: true,
      fetchedAt: new Date().toISOString(),
      error: message,
    };
  }
}

export async function fetchRepoReadme(fullName: string): Promise<string> {
  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}/readme`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return '';
    const data = await res.json();
    if (!data.content) return '';
    const decoded = atob(data.content.replace(/\n/g, ''));
    return decoded;
  } catch {
    return '';
  }
}

export function inferCategoryFromRepo(repo: GitHubRepo, readmeText = ''): string {
  const haystack = `${repo.name} ${repo.description || ''} ${repo.language || ''} ${(repo.topics || []).join(' ')} ${readmeText.slice(0, 600)}`.toLowerCase();
  if (haystack.includes('ai') || haystack.includes('gemini') || haystack.includes('openai') || haystack.includes('llm')) {
    return 'AI';
  }
  if (repo.language === 'Dart' || haystack.includes('flutter')) {
    return 'Flutter';
  }
  if (repo.language === 'Kotlin' || haystack.includes('android')) {
    return 'Mobile';
  }
  if (repo.language === 'Python') {
    return 'Python';
  }
  if (haystack.includes('automation') || haystack.includes('n8n') || haystack.includes('bot')) {
    return 'Automation';
  }
  if (haystack.includes('dashboard') || repo.language === 'Svelte' || repo.language === 'JavaScript' || repo.language === 'TypeScript') {
    return 'Web';
  }
  return repo.language || 'Software';
}

export function isRepoAlreadyImported(repo: GitHubRepo, existingProjects: Project[]): boolean {
  const normalizedUrl = repo.html_url.toLowerCase();
  return existingProjects.some(
    (p) =>
      p.repoId === repo.id ||
      (p.githubFullName && p.githubFullName.toLowerCase() === repo.full_name.toLowerCase()) ||
      (p.githubUrl && p.githubUrl.toLowerCase() === normalizedUrl)
  );
}

const CATEGORY_DEFAULT_IMAGES: Record<string, string> = {
  AI: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
  Flutter: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80',
  Mobile: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
  Python: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
  Automation: 'https://images.unsplash.com/photo-1618401471353-b98aedd04e11?auto=format&fit=crop&w=1200&q=80',
  Web: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
};

export function buildDraftProjectFromRepo(
  repo: GitHubRepo,
  readmeText: string,
  displayOrder: number
): Project {
  const category = inferCategoryFromRepo(repo, readmeText);
  const techSet = new Set<string>();
  if (repo.language) techSet.add(repo.language);
  (repo.topics || []).forEach((t) => techSet.add(t));

  const cleanReadmeExcerpt = readmeText
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 420);

  return {
    id: `gh-${repo.id}`,
    repoId: repo.id,
    githubFullName: repo.full_name,
    title: repo.name,
    slug: repo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    shortDesc: repo.description || (cleanReadmeExcerpt ? cleanReadmeExcerpt.slice(0, 140) : ''),
    fullDesc: repo.description || cleanReadmeExcerpt || '',
    category,
    technologies: Array.from(techSet),
    heroImage: CATEGORY_DEFAULT_IMAGES[category] || CATEGORY_DEFAULT_IMAGES.Web,
    gallery: [],
    githubUrl: repo.html_url,
    liveUrl: repo.homepage || '',
    featured: false,
    published: false, // Always import as Draft first!
    projectDate: repo.created_at ? repo.created_at.slice(0, 4) : '',
    projectType: repo.fork ? 'Forked Repository' : 'Open Source',
    language: repo.language || undefined,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    license: repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION' ? repo.license.spdx_id : undefined,
    status: repo.archived ? 'Archived' : 'Active',
    displayOrder,
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
  };
}

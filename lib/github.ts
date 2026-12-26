import {
  profile,
  publicRepositories,
  type PrimaryLanguage,
  type RepoVisibility,
} from '../content/profile';

const RAW_GITHUB_USERNAME =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME?.trim() || 'mueezahmed455';

export const GITHUB_USERNAME = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,38})$/.test(
  RAW_GITHUB_USERNAME
)
  ? RAW_GITHUB_USERNAME
  : 'mueezahmed455';

export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

function safeGitHubHref(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  return /^https:\/\/github\.com\/[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+(?:\/.*)?$/.test(
    url
  )
    ? url
    : undefined;
}

function safeRepoFullName(name: string | null | undefined): string | undefined {
  if (!name) return undefined;
  return /^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(name) ? name : undefined;
}

export const LANGUAGE_COLOR: Record<string, string> = {
  Rust: '#dea584',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  'C++': '#f34b7d',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Other: '#a1a1aa',
};

export type GitHubSyncState =
  | 'synced-public'
  | 'verified-private'
  | 'catalog-public'
  | 'catalog-private';

export interface GitHubRepoItem {
  slug: string; // e.g. 'mueezahmed455/prism-gateway'
  name: string; // e.g. 'prism-gateway'
  title: string;
  description: string;
  visibility: RepoVisibility;
  syncState: GitHubSyncState;
  href?: string; // only present when visibility === 'public'
  liveUrl?: string;
  caseStudySlug?: string;
  primaryLanguage: string;
  note: string;
  stars: number | null;
  forks: number | null;
  pushedAt: string | null;
  featured: boolean;
  kind: 'system' | 'experiment' | 'discovered';
}

export interface GitHubLanguageShare {
  language: string;
  count: number;
  percentage: number;
  color: string;
}

export interface GitHubActivityItem {
  id: string;
  repo: string;
  type: 'push' | 'create' | 'pr';
  summary: string;
  createdAt: string;
  href: string;
}

export interface GitHubSnapshot {
  username: string;
  profileUrl: string;
  mode: 'live' | 'fallback';
  authenticated: boolean;
  checkedAt: string;
  note: string | null;
  profile: {
    name: string;
    avatarUrl: string | null;
    publicRepos: number | null;
    followers: number | null;
    following: number | null;
  };
  repos: GitHubRepoItem[];
  languages: GitHubLanguageShare[];
  recentActivity: GitHubActivityItem[];
  summary: {
    total: number;
    publicCount: number;
    privateCount: number;
    liveDeployments: number;
    promotedCount: number;
  };
}

export interface UpstreamGitHubUser {
  login: string;
  name?: string | null;
  avatar_url?: string | null;
  public_repos?: number;
  followers?: number;
  following?: number;
}

export interface UpstreamGitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  private: boolean;
  pushed_at: string | null;
  homepage?: string | null;
}

export interface UpstreamGitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    commits?: Array<{ message?: string }>;
    ref_type?: string;
    action?: string;
    pull_request?: { title?: string };
  };
}

function repoShortName(slug: string): string {
  const parts = slug.split('/');
  return parts[parts.length - 1] ?? slug;
}

function parseLanguageFromStack(stack: string): PrimaryLanguage | string {
  const first = stack.split('·')[0]?.trim();
  if (first && first in LANGUAGE_COLOR) return first;
  return 'Other';
}

function slugFromHref(href: string): string {
  const match = href.match(/github\.com\/([^/]+\/[^/?#]+)/i);
  return match ? match[1].replace(/\.git$/i, '') : href;
}

/**
 * Deterministic unified repository ledger derived directly from content/profile.ts.
 * Includes every public and private-staged system plus early experiments, deduplicated.
 */
export function buildCatalogRepositories(): GitHubRepoItem[] {
  const items: GitHubRepoItem[] = [];
  const seen = new Set<string>();

  for (const project of profile.projects) {
    const key = project.repo.slug.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const liveUrl = project.live
      ? project.links.find((link) => !link.href.includes('github.com/'))?.href
      : undefined;

    items.push({
      slug: project.repo.slug,
      name: repoShortName(project.repo.slug),
      title: project.name,
      description: project.tagline,
      visibility: project.repo.visibility,
      syncState:
        project.repo.visibility === 'public'
          ? 'catalog-public'
          : 'catalog-private',
      href: project.repo.visibility === 'public' ? project.repo.href : undefined,
      liveUrl,
      caseStudySlug: project.slug,
      primaryLanguage: project.repo.primaryLanguage,
      note: project.repo.note,
      stars: null,
      forks: null,
      pushedAt: null,
      featured: Boolean(project.featured),
      kind: 'system',
    });
  }

  for (const entry of publicRepositories) {
    const slug = slugFromHref(entry.href);
    const key = slug.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    items.push({
      slug,
      name: repoShortName(slug),
      title: entry.name,
      description: entry.summary,
      visibility: 'public',
      syncState: 'catalog-public',
      href: entry.href,
      liveUrl: entry.live,
      caseStudySlug: entry.caseStudy,
      primaryLanguage: parseLanguageFromStack(entry.stack),
      note: `${entry.kind} (${entry.year})`,
      stars: null,
      forks: null,
      pushedAt: null,
      featured: false,
      kind: entry.kind === 'Early experiment' ? 'experiment' : 'system',
    });
  }

  return items;
}

function computeLanguageShares(repos: GitHubRepoItem[]): GitHubLanguageShare[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    const lang = repo.primaryLanguage || 'Other';
    counts.set(lang, (counts.get(lang) ?? 0) + 1);
  }
  const total = repos.length || 1;
  return Array.from(counts.entries())
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 1000) / 10,
      color: LANGUAGE_COLOR[language] ?? LANGUAGE_COLOR.Other,
    }))
    .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language));
}

function summarizeRepos(repos: GitHubRepoItem[], promotedCount: number) {
  return {
    total: repos.length,
    publicCount: repos.filter((repo) => repo.visibility === 'public').length,
    privateCount: repos.filter((repo) => repo.visibility === 'private').length,
    liveDeployments: repos.filter((repo) => Boolean(repo.liveUrl)).length,
    promotedCount,
  };
}

function parseRecentActivity(
  events: UpstreamGitHubEvent[]
): GitHubActivityItem[] {
  const out: GitHubActivityItem[] = [];
  for (const event of events) {
    if (out.length >= 5) break;
    const repoName = safeRepoFullName(event.repo?.name);
    if (!repoName) continue;

    if (event.type === 'PushEvent') {
      const msg =
        event.payload?.commits?.[0]?.message?.split('\n')[0]?.trim() ||
        'Pushed commits';
      out.push({
        id: event.id,
        repo: repoName,
        type: 'push',
        summary: msg,
        createdAt: event.created_at,
        href: `https://github.com/${repoName}`,
      });
    } else if (event.type === 'CreateEvent') {
      const refType = event.payload?.ref_type ?? 'repository';
      out.push({
        id: event.id,
        repo: repoName,
        type: 'create',
        summary: `Created ${refType}`,
        createdAt: event.created_at,
        href: `https://github.com/${repoName}`,
      });
    } else if (event.type === 'PullRequestEvent' && event.payload?.action) {
      const title = event.payload.pull_request?.title;
      out.push({
        id: event.id,
        repo: repoName,
        type: 'pr',
        summary: title
          ? `PR ${event.payload.action}: ${title}`
          : `Pull request ${event.payload.action}`,
        createdAt: event.created_at,
        href: `https://github.com/${repoName}`,
      });
    }
  }
  return out;
}

/**
 * Pure reconciler connecting the local portfolio catalog with live GitHub REST payloads.
 * - Promotes staged private catalog repos to `synced-public` automatically if uploaded publicly.
 * - Marks matching authenticated private repos as `verified-private` without leaking hrefs.
 * - Appends newly discovered non-fork public repositories.
 */
export function reconcileGitHubSnapshot(
  catalog: GitHubRepoItem[],
  liveUser: UpstreamGitHubUser | null,
  liveRepos: UpstreamGitHubRepo[],
  liveEvents: UpstreamGitHubEvent[],
  options: {
    mode: 'live' | 'fallback';
    authenticated: boolean;
    note?: string | null;
    checkedAt?: string;
    username?: string;
  }
): GitHubSnapshot {
  const username = options.username ?? GITHUB_USERNAME;
  const byName = new Map<string, UpstreamGitHubRepo>();

  for (const repo of liveRepos) {
    byName.set(repo.name.toLowerCase(), repo);
  }

  const matchedNames = new Set<string>();
  let promotedCount = 0;

  const merged: GitHubRepoItem[] = catalog.map((item) => {
    const key = repoShortName(item.slug).toLowerCase();
    const upstream = byName.get(key);
    if (!upstream) return item;

    matchedNames.add(key);

    if (!upstream.private) {
      const safeUrl = safeGitHubHref(upstream.html_url);
      if (!safeUrl) return item;
      const wasPrivate = item.visibility === 'private';
      if (wasPrivate) promotedCount += 1;
      return {
        ...item,
        visibility: 'public',
        syncState: 'synced-public',
        href: safeUrl,
        primaryLanguage: upstream.language || item.primaryLanguage,
        stars: upstream.stargazers_count,
        forks: upstream.forks_count,
        pushedAt: upstream.pushed_at,
        note: wasPrivate
          ? 'Promoted from private staging — now public on GitHub'
          : 'Synced live from GitHub',
      };
    }

    // Upstream returned private === true (authenticated token)
    return {
      ...item,
      visibility: 'private',
      syncState: 'verified-private',
      href: undefined,
      primaryLanguage: upstream.language || item.primaryLanguage,
      stars: null,
      forks: null,
      pushedAt: upstream.pushed_at,
      note: item.note || 'Verified private repository on GitHub',
    };
  });

  // Append newly discovered non-fork public repositories
  for (const upstream of liveRepos) {
    const key = upstream.name.toLowerCase();
    if (matchedNames.has(key)) continue;
    if (upstream.fork || upstream.private) continue;
    // Skip profile README repo if it carries no description
    if (key === username.toLowerCase() && !upstream.description) continue;

    const safeUrl = safeGitHubHref(upstream.html_url);
    if (!safeUrl) continue;

    merged.push({
      slug: upstream.full_name,
      name: upstream.name,
      title: upstream.name,
      description:
        upstream.description ||
        'Public repository discovered live from GitHub.',
      visibility: 'public',
      syncState: 'synced-public',
      href: safeUrl,
      liveUrl:
        upstream.homepage && upstream.homepage.startsWith('https://')
          ? upstream.homepage
          : undefined,
      primaryLanguage: upstream.language || 'Other',
      note: 'Discovered live via GitHub API',
      stars: upstream.stargazers_count,
      forks: upstream.forks_count,
      pushedAt: upstream.pushed_at,
      featured: false,
      kind: 'discovered',
    });
  }

  return {
    username,
    profileUrl: `https://github.com/${username}`,
    mode: options.mode,
    authenticated: options.authenticated,
    checkedAt: options.checkedAt ?? new Date().toISOString(),
    note: options.note ?? null,
    profile: {
      name: liveUser?.name || profile.name,
      avatarUrl: liveUser?.avatar_url ?? null,
      publicRepos: liveUser?.public_repos ?? null,
      followers: liveUser?.followers ?? null,
      following: liveUser?.following ?? null,
    },
    repos: merged,
    languages: computeLanguageShares(merged),
    recentActivity: parseRecentActivity(liveEvents),
    summary: summarizeRepos(merged, promotedCount),
  };
}

export async function fetchGitHubSnapshot(): Promise<GitHubSnapshot> {
  const catalog = buildCatalogRepositories();
  const token = process.env.GITHUB_TOKEN?.trim();
  const authenticated = Boolean(token);

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'mueez-ahmed-portfolio/2.0',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const reposEndpoint = authenticated
    ? `https://api.github.com/user/repos?per_page=100&sort=pushed&affiliation=owner`
    : `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`;

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        signal: AbortSignal.timeout(5500),
        next: { revalidate: 300 },
      }),
      fetch(reposEndpoint, {
        headers,
        signal: AbortSignal.timeout(5500),
        next: { revalidate: 300 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=20`,
        {
          headers,
          signal: AbortSignal.timeout(5500),
          next: { revalidate: 300 },
        }
      ),
    ]);

    if (!reposRes.ok) {
      return reconcileGitHubSnapshot(catalog, null, [], [], {
        mode: 'fallback',
        authenticated,
        note: `GitHub API returned HTTP ${reposRes.status} — showing curated catalog snapshot.`,
      });
    }

    const liveUser = userRes.ok
      ? ((await userRes.json()) as UpstreamGitHubUser)
      : null;
    const liveRepos = (await reposRes.json()) as UpstreamGitHubRepo[];
    const liveEvents = eventsRes.ok
      ? ((await eventsRes.json()) as UpstreamGitHubEvent[])
      : [];

    return reconcileGitHubSnapshot(catalog, liveUser, liveRepos, liveEvents, {
      mode: 'live',
      authenticated,
      note: authenticated
        ? 'Connected with authenticated GitHub token — public and private repo timestamps synced.'
        : 'Connected to public GitHub API — private staged repos will auto-promote once uploaded publicly.',
    });
  } catch {
    return reconcileGitHubSnapshot(catalog, null, [], [], {
      mode: 'fallback',
      authenticated,
      note: 'GitHub API unavailable — showing curated catalog snapshot.',
    });
  }
}

'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  GitBranch,
  Globe,
  Lock,
  RefreshCw,
  Star,
} from 'lucide-react';
import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  LANGUAGE_COLOR,
  buildCatalogRepositories,
  reconcileGitHubSnapshot,
  type GitHubSnapshot,
} from '@/lib/github';

type RepoFilter = 'all' | 'public' | 'private';

function formatRelative(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const diffSec = Math.round((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return 'just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `${days}d ago`;
  return date.toISOString().slice(0, 10);
}

export function GitHubLedger({
  id = 'github',
  compact = false,
}: {
  id?: string;
  compact?: boolean;
}) {
  const initialSnapshot = useMemo<GitHubSnapshot>(() => {
    const catalog = buildCatalogRepositories();
    return reconcileGitHubSnapshot(catalog, null, [], [], {
      mode: 'fallback',
      authenticated: false,
      note: 'Syncing with GitHub API…',
      checkedAt: '',
    });
  }, []);

  const [snapshot, setSnapshot] = useState<GitHubSnapshot>(initialSnapshot);
  const [filter, setFilter] = useState<RepoFilter>('public');
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const sync = useCallback(async (signal?: AbortSignal) => {
    setSyncing(true);
    setSyncError(null);
    try {
      const response = await fetch('/api/github', {
        cache: 'no-store',
        signal,
      });
      if (!response.ok) {
        setSyncError(`Sync failed (HTTP ${response.status}) — showing last snapshot.`);
        return;
      }
      const data = (await response.json()) as GitHubSnapshot;
      setSnapshot(data);
    } catch {
      if (!signal?.aborted) {
        setSyncError('Unable to reach /api/github — showing last snapshot.');
      }
    } finally {
      if (!signal?.aborted) setSyncing(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github', { cache: 'no-store', signal: controller.signal })
      .then((response) =>
        response.ok ? (response.json() as Promise<GitHubSnapshot>) : null
      )
      .then((data) => {
        if (data && !controller.signal.aborted) {
          setSnapshot(data);
        }
      })
      .catch(() => {
        // Keep the deterministic catalog snapshot silently on offline/abort
      });
    return () => controller.abort();
  }, []);

  const visibleRepos = useMemo(() => {
    if (filter === 'all') return snapshot.repos;
    return snapshot.repos.filter((repo) => repo.visibility === filter);
  }, [snapshot.repos, filter]);

  const isLive = snapshot.mode === 'live';

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={
        compact
          ? 'mt-16 border-t border-white/[0.08] pt-12'
          : 'scroll-mt-20 border-t border-white/[0.08] py-20 md:py-24'
      }
    >
      <div className={compact ? '' : 'shell'}>
        <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-label flex flex-wrap items-center gap-2.5">
              <GitBranch className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              <span>GitHub connection / repository ledger</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[9px] tracking-[0.08em] ${
                  isLive
                    ? 'border-emerald-400/30 bg-emerald-400/[0.07] text-emerald-300'
                    : 'border-white/[0.1] bg-white/[0.03] text-zinc-400'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isLive ? 'bg-emerald-400' : 'bg-zinc-500'
                  }`}
                />
                {isLive ? 'Connected live' : 'Catalog snapshot'}
              </span>
            </p>
            <h2
              id={`${id}-title`}
              className="mt-3 font-display text-3xl font-medium tracking-[-0.045em] text-zinc-50 md:text-4xl"
            >
              Source code &amp; staged repositories.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              Connected directly to{' '}
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[13px] text-zinc-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-signal"
              >
                github.com/{GITHUB_USERNAME}
              </a>
              . Public builds link straight to source; upcoming systems are
              tracked as private repositories and promote automatically to
              public links once pushed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void sync()}
              disabled={syncing}
              className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#0c0e12] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-signal/40 hover:text-signal disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3 w-3 ${syncing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              {syncing ? 'Syncing…' : 'Sync GitHub'}
            </button>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-zinc-100 px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#07080a] transition-colors hover:bg-white"
            >
              Open profile
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Summary metrics + language bar */}
        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <dl className="grid grid-cols-3 divide-x divide-white/[0.08] overflow-hidden rounded-lg border border-white/[0.08] bg-[#0c0e12]">
            <div className="p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                Public source
              </dt>
              <dd className="mt-1.5 font-display text-2xl font-medium tabular-nums tracking-[-0.03em] text-zinc-50">
                {snapshot.summary.publicCount}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-amber-300/90">
                Private · staged
              </dt>
              <dd className="mt-1.5 font-display text-2xl font-medium tabular-nums tracking-[-0.03em] text-amber-200">
                {snapshot.summary.privateCount}
              </dd>
            </div>
            <div className="p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                Live deploys
              </dt>
              <dd className="mt-1.5 font-display text-2xl font-medium tabular-nums tracking-[-0.03em] text-emerald-300">
                {snapshot.summary.liveDeployments}
              </dd>
            </div>
          </dl>

          <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0c0e12] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
              <span>Language distribution ({snapshot.summary.total} repos)</span>
              {snapshot.profile.publicRepos !== null ? (
                <span className="text-zinc-400">
                  GitHub reports {snapshot.profile.publicRepos} public
                </span>
              ) : (
                <span>Portfolio + staged index</span>
              )}
            </div>

            <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
              {snapshot.languages.map((lang) => (
                <div
                  key={lang.language}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                  title={`${lang.language}: ${lang.percentage}% (${lang.count})`}
                />
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] text-zinc-400">
              {snapshot.languages.map((lang) => (
                <span
                  key={lang.language}
                  className="inline-flex items-center gap-1.5 tabular-nums"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        LANGUAGE_COLOR[lang.language] ?? LANGUAGE_COLOR.Other,
                    }}
                  />
                  <span className="text-zinc-200">{lang.language}</span>
                  <span className="text-zinc-500">{lang.count}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Live recent activity feed */}
        {snapshot.recentActivity.length > 0 && (
          <div className="mt-4 rounded-lg border border-white/[0.08] bg-[#0c0e12] px-4 py-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
              Recent public GitHub activity
            </p>
            <div className="mt-2 divide-y divide-white/[0.05]">
              {snapshot.recentActivity.map((event) => (
                <a
                  key={event.id}
                  href={event.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-wrap items-center justify-between gap-2 py-2 font-mono text-[11px] transition-colors hover:text-signal"
                >
                  <span className="min-w-0 truncate">
                    <span className="text-zinc-200">{event.repo}</span>
                    <span className="mx-2 text-zinc-600">—</span>
                    <span className="font-sans text-xs text-zinc-400">
                      {event.summary}
                    </span>
                  </span>
                  <span className="shrink-0 text-[10px] tabular-nums text-zinc-500">
                    {formatRelative(event.createdAt)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Filter bar */}
        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-3"
          role="group"
          aria-label="Filter repositories by visibility"
        >
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `All repositories (${snapshot.summary.total})`],
                ['public', `Public source (${snapshot.summary.publicCount})`],
                [
                  'private',
                  `Private · uploading soon (${snapshot.summary.privateCount})`,
                ],
              ] as const
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className={`rounded-md border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.07em] transition-colors ${
                    active
                      ? 'border-signal bg-signal font-medium text-[#07080a]'
                      : 'border-white/[0.1] bg-[#0c0e12] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {syncError ? (
            <span className="font-mono text-[9.5px] text-rose-300" role="alert">
              {syncError}
            </span>
          ) : snapshot.note ? (
            <span className="font-mono text-[9.5px] text-zinc-500">
              {snapshot.note}
            </span>
          ) : null}
        </div>

        {/* Repository table */}
        <div className="mt-4 overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0d12]">
          <div className="hidden grid-cols-[2.5rem_minmax(0,1.25fr)_7.5rem_6.5rem_minmax(0,1.6fr)_auto] gap-4 border-b border-white/[0.08] bg-[#0f1218] px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 lg:grid">
            <span>#</span>
            <span>Repository</span>
            <span>Visibility</span>
            <span>Language</span>
            <span>Summary / stage</span>
            <span className="text-right">Links</span>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {visibleRepos.map((repo, index) => {
              const langColor =
                LANGUAGE_COLOR[repo.primaryLanguage] ?? LANGUAGE_COLOR.Other;
              const pushedLabel = formatRelative(repo.pushedAt);

              return (
                <article
                  key={repo.slug}
                  className="grid gap-3 px-4 py-4 transition-colors hover:bg-white/[0.02] lg:grid-cols-[2.5rem_minmax(0,1.25fr)_7.5rem_6.5rem_minmax(0,1.6fr)_auto] lg:items-center lg:gap-4"
                >
                  <span className="hidden font-mono text-[10px] tabular-nums text-zinc-600 lg:block">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-[15px] font-medium tracking-[-0.02em] text-zinc-100">
                        {repo.title}
                      </span>
                      {repo.stars !== null && repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] tabular-nums text-zinc-400">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-500">
                      {repo.slug}
                    </p>
                  </div>

                  <div>
                    {repo.visibility === 'public' ? (
                      <span className="inline-flex items-center gap-1.5 rounded border border-emerald-400/25 bg-emerald-400/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-emerald-300">
                        <Globe className="h-2.5 w-2.5" aria-hidden="true" />
                        Public
                      </span>
                    ) : (
                      <span
                        title="Code staged locally — uploading to GitHub"
                        className="inline-flex items-center gap-1.5 rounded border border-amber-300/25 bg-amber-300/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-amber-200"
                      >
                        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                        Private
                      </span>
                    )}
                  </div>

                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-300">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: langColor }}
                    />
                    {repo.primaryLanguage}
                  </div>

                  <div className="min-w-0">
                    <p className="line-clamp-2 text-[12.5px] leading-relaxed text-zinc-400">
                      {repo.description}
                    </p>
                    <p className="mt-1 font-mono text-[9.5px] text-zinc-500">
                      {repo.note}
                      {pushedLabel ? ` · pushed ${pushedLabel}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.07em] lg:justify-end">
                    {repo.caseStudySlug && (
                      <Link
                        href={`/projects/${repo.caseStudySlug}`}
                        className="text-zinc-300 transition-colors hover:text-signal"
                      >
                        Dossier
                      </Link>
                    )}
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-300 transition-colors hover:text-emerald-200"
                      >
                        Live
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {repo.visibility === 'public' && repo.href ? (
                      <a
                        href={repo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-200 transition-colors hover:text-signal"
                      >
                        Code
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-zinc-600">
                        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                        Staged
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

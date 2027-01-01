import { describe, expect, it } from 'vitest';
import {
  buildCatalogRepositories,
  reconcileGitHubSnapshot,
  type UpstreamGitHubEvent,
  type UpstreamGitHubRepo,
} from '../../lib/github';

describe('GitHub repository catalog & reconciler', () => {
  it('builds a deduplicated catalog including public and private staged repos', () => {
    const catalog = buildCatalogRepositories();
    const slugs = catalog.map((repo) => repo.slug.toLowerCase());

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(catalog.some((repo) => repo.visibility === 'public')).toBe(true);
    expect(catalog.some((repo) => repo.visibility === 'private')).toBe(true);
    expect(catalog.some((repo) => repo.slug === 'mueezahmed455/prism-gateway')).toBe(
      true
    );
  });

  it('promotes a staged private repo automatically when it becomes public on GitHub', () => {
    const catalog = buildCatalogRepositories();
    const upstream: UpstreamGitHubRepo[] = [
      {
        name: 'io-uring-replicator',
        full_name: 'mueezahmed455/io-uring-replicator',
        html_url: 'https://github.com/mueezahmed455/io-uring-replicator',
        description: 'Portable chunked file replicator',
        language: 'Rust',
        stargazers_count: 18,
        forks_count: 2,
        fork: false,
        private: false,
        pushed_at: '2026-12-20T12:00:00Z',
      },
    ];

    const snapshot = reconcileGitHubSnapshot(catalog, null, upstream, [], {
      mode: 'live',
      authenticated: false,
    });

    const replicator = snapshot.repos.find((repo) => repo.name === 'io-uring-replicator');
    expect(replicator).toBeDefined();
    expect(replicator?.visibility).toBe('public');
    expect(replicator?.syncState).toBe('synced-public');
    expect(replicator?.href).toBe('https://github.com/mueezahmed455/io-uring-replicator');
    expect(replicator?.stars).toBe(18);
    expect(snapshot.summary.promotedCount).toBe(1);
  });

  it('marks matching private upstream repos as verified-private without leaking href', () => {
    const catalog = buildCatalogRepositories();
    const upstream: UpstreamGitHubRepo[] = [
      {
        name: 'encrypted-kv-store',
        full_name: 'mueezahmed455/encrypted-kv-store',
        html_url: 'https://github.com/mueezahmed455/encrypted-kv-store',
        description: null,
        language: 'Rust',
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        private: true,
        pushed_at: '2026-12-21T08:00:00Z',
      },
    ];

    const snapshot = reconcileGitHubSnapshot(catalog, null, upstream, [], {
      mode: 'live',
      authenticated: true,
    });

    const kv = snapshot.repos.find((repo) => repo.name === 'encrypted-kv-store');
    expect(kv?.visibility).toBe('private');
    expect(kv?.syncState).toBe('verified-private');
    expect(kv?.href).toBeUndefined();
    expect(kv?.pushedAt).toBe('2026-12-21T08:00:00Z');
  });

  it('appends newly discovered non-fork public repos and ignores forks', () => {
    const catalog = buildCatalogRepositories();
    const upstream: UpstreamGitHubRepo[] = [
      {
        name: 'new-rust-tool',
        full_name: 'mueezahmed455/new-rust-tool',
        html_url: 'https://github.com/mueezahmed455/new-rust-tool',
        description: 'CLI inspection utility',
        language: 'Rust',
        stargazers_count: 4,
        forks_count: 0,
        fork: false,
        private: false,
        pushed_at: '2026-12-22T10:00:00Z',
      },
      {
        name: 'some-fork',
        full_name: 'mueezahmed455/some-fork',
        html_url: 'https://github.com/mueezahmed455/some-fork',
        description: 'Forked repo',
        language: 'TypeScript',
        stargazers_count: 0,
        forks_count: 0,
        fork: true,
        private: false,
        pushed_at: '2026-12-22T10:00:00Z',
      },
    ];
    const events: UpstreamGitHubEvent[] = [
      {
        id: 'evt-1',
        type: 'PushEvent',
        repo: { name: 'mueezahmed455/new-rust-tool' },
        created_at: '2026-12-22T10:05:00Z',
        payload: { commits: [{ message: 'feat: initial commit' }] },
      },
    ];

    const snapshot = reconcileGitHubSnapshot(catalog, null, upstream, events, {
      mode: 'live',
      authenticated: false,
    });

    expect(snapshot.repos.some((repo) => repo.name === 'new-rust-tool')).toBe(
      true
    );
    expect(snapshot.repos.some((repo) => repo.name === 'some-fork')).toBe(false);
    expect(snapshot.recentActivity).toHaveLength(1);
    expect(snapshot.recentActivity[0].summary).toBe('feat: initial commit');
  });
});

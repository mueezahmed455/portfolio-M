'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ProjectCard } from '@/components/site/ProjectCard';
import { SystemMotif } from '@/components/site/SystemMotif';
import {
  DISCIPLINES,
  profile,
  type ProjectDiscipline,
} from '@/content/profile';
import { DISCIPLINE_TONE } from '@/lib/discipline-tone';

type Filter = 'All' | ProjectDiscipline;

const FILTERS: Filter[] = ['All', ...DISCIPLINES];

export function SystemsIndex() {
  const [filter, setFilter] = useState<Filter>('All');

  const visible =
    filter === 'All'
      ? profile.projects
      : profile.projects.filter((project) => project.discipline === filter);
  const liveCount = profile.projects.filter((project) => project.live).length;
  const [featured, ...rest] = visible;

  function countFor(item: Filter) {
    return item === 'All'
      ? profile.projects.length
      : profile.projects.filter((project) => project.discipline === item).length;
  }

  return (
    <section
      id="systems"
      aria-labelledby="systems-title"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.08] py-20 md:py-28"
    >
      <div aria-hidden="true" className="work-aurora" />

      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-end">
          <div>
            <p className="mono-label flex flex-wrap items-center gap-3">
              <span className="h-px w-8 bg-signal" />
              Selected work / index
              <span className="inline-flex items-center gap-1.5 text-signal">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                </span>
                {liveCount} live now
              </span>
            </p>

            <h2
              id="systems-title"
              className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,6.6vw,5rem)] font-medium leading-[0.93] tracking-[-0.065em] text-zinc-50"
            >
              Proof,
              <br />
              not promises<span className="text-signal">.</span>
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-zinc-400">
              Flagships first — Cognify OS, X.Group and Vantry POS — then the
              production backends, commerce engines and research that prove
              range. Every card opens a full case study: problem, architecture,
              trade-off and evidence boundary.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="btn-founder group inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-obsidian shadow-[0_16px_44px_-16px_rgba(216,239,121,0.6)] transition-transform hover:-translate-y-0.5 hover:bg-[#e5f79b]"
              >
                Open the archive
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.02] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-300 transition-colors hover:border-signal/40 hover:text-white"
              >
                Request a walkthrough
              </a>
            </div>
          </div>

          <div className="glass relative overflow-hidden rounded-2xl p-5">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/70 to-transparent"
            />
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
              <span>Systems index</span>
              <span className="text-signal">{liveCount} live</span>
            </div>

            <SystemMotif
              slug="founder-os-index"
              accent="#d8ef79"
              variant="hero"
              className="my-3 h-auto w-full"
            />

            <dl className="grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] pt-4 text-center">
              {[
                { value: profile.projects.length, label: 'systems' },
                { value: liveCount, label: 'live' },
                { value: DISCIPLINES.length, label: 'tracks' },
              ].map((stat) => (
                <div key={stat.label} className="px-2">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="tick font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                    {stat.value}
                  </dd>
                  <dd className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-zinc-500">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/[0.07] py-3 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
          <span className="text-zinc-400">Disciplines</span>
          {DISCIPLINES.map((discipline) => (
            <span key={discipline} className="inline-flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: DISCIPLINE_TONE[discipline].hex }}
              />
              {discipline}
            </span>
          ))}
        </div>

        <div
          className="-mx-1 mt-5 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] md:flex-wrap md:overflow-visible [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filter case studies by discipline"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={`group inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.07em] transition-all ${
                  active
                    ? 'border-signal bg-signal font-bold text-obsidian shadow-[0_10px_36px_-10px_rgba(216,239,121,0.65)]'
                    : 'border-white/[0.09] text-zinc-400 hover:border-zinc-500 hover:text-zinc-100'
                }`}
              >
                {item}
                <span
                  className={`rounded-full px-1.5 py-px text-[9px] tabular-nums ${
                    active ? 'bg-obsidian/15 text-obsidian' : 'bg-white/[0.06] text-zinc-500'
                  }`}
                >
                  {countFor(item)}
                </span>
              </button>
            );
          })}
        </div>

        {featured && (
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">
              <span>
                {filter === 'All' ? 'Featured dossier' : `${filter} / lead dossier`}
              </span>
              <span>
                {String(visible.length).padStart(2, '0')} in view
              </span>
            </div>
            <ProjectCard project={featured} featured index={0} />
          </div>
        )}

        {rest.length > 0 && (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {rest.slice(0, 6).map((project, index) => (
              <div key={project.slug} className="reveal h-full">
                <ProjectCard project={project} index={index + 1} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.015] p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-6">
          <p className="max-w-2xl text-[12px] leading-relaxed text-zinc-500">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-signal">
              Founder note —{' '}
            </span>
            I only list work I can demo, walk through or hand you repo access
            for. Live badges mean deployed and clickable right now. Deployment
            status, source availability and research maturity are stated
            separately.
          </p>
          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.12] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-200 transition-colors hover:border-signal/50 hover:text-signal"
          >
            All {profile.projects.length} systems
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { TopologyWrapper } from '@/components/three/TopologyWrapper';
import { ResearchWorkbench } from '@/components/interactive/ResearchWorkbench';
import {
  DISCIPLINES,
  profile,
  type WorkbenchDomain,
} from '@/content/profile';

export function LabExperience() {
  const [activeDomain, setActiveDomain] =
    useState<WorkbenchDomain>('governance');
  const liveCount = profile.projects.filter((project) => project.live).length;

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative overflow-hidden border-b border-white/[0.08]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full border border-signal/[0.06]"
        />

        <div className="shell flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] py-3 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-600">
          <span>Portfolio / AI · backend · automation</span>
          <span className="flex items-center gap-2 text-zinc-500">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            Open to engineering roles &amp; technical collaboration
          </span>
        </div>

        <div className="shell grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="hero-rise mono-label flex items-center gap-3">
              <span className="h-px w-7 bg-signal" aria-hidden="true" />
              {profile.headline}
            </p>

            <h1
              id="hero-title"
              className="hero-rise-delay mt-6 max-w-[700px] text-balance font-display text-[clamp(2.65rem,6vw,4.9rem)] font-medium leading-[0.97] tracking-[-0.065em] text-zinc-50"
            >
              {profile.heroLineOne}
              <br />
              <span className="text-signal">{profile.heroLineTwo}</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#systems"
                className="inline-flex items-center gap-3 rounded-md bg-signal px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-obsidian transition-colors hover:bg-[#e5f79b]"
              >
                Explore selected work
                <span aria-hidden="true">↗</span>
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-3 rounded-md border border-white/[0.13] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
              >
                Read the CV
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500 transition-colors hover:text-signal"
              >
                Email <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-9 flex items-center gap-2.5 font-mono text-[10px] text-zinc-500">
              <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_0_4px_rgba(216,239,121,0.08)]" />
              <span>{profile.currentFocus}</span>
            </div>

            <div className="mt-8 grid max-w-md grid-cols-3 divide-x divide-white/[0.08] border-y border-white/[0.08] py-4">
              {[
                { value: profile.projects.length, label: 'systems' },
                { value: liveCount, label: 'live builds' },
                { value: DISCIPLINES.length, label: 'tracks' },
              ].map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                  <div className="font-display text-2xl font-medium tracking-[-0.04em] text-zinc-100">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
              {profile.recognition.map((item) => (
                <div key={item.title}>
                  <div className="font-display text-sm font-medium tracking-[-0.02em] text-zinc-100">
                    {item.title}
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500">
                    {item.context}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.06em] text-zinc-600">
              Award project titles, categories and years are being verified.
            </p>
          </div>

          <div className="lg:col-span-6">
            <TopologyWrapper activeDomain={activeDomain} />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600">
              <span>System study / containment → policy → evidence</span>
              <span>Drag pointer to inspect</span>
            </div>
          </div>
        </div>
      </section>

      <div className="shell py-16 md:py-20">
        <ResearchWorkbench
          activeDomain={activeDomain}
          onDomainChange={setActiveDomain}
        />
      </div>
    </>
  );
}

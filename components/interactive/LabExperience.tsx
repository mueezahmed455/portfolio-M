'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, Sparkles, MapPin } from 'lucide-react';
import { TopologyWrapper } from '@/components/three/TopologyWrapper';
import { MacTrafficLights } from '@/components/site/MacWindow';
import { ResearchWorkbench } from '@/components/interactive/ResearchWorkbench';
import {
  DISCIPLINES,
  profile,
  type WorkbenchDomain,
} from '@/content/profile';

const LOGOS = [
  'Next.js 15',
  'TypeScript',
  'PostgreSQL + RLS',
  'MCP + Agents',
  'Stripe Connect',
  'Redis / BullMQ',
  'OpenTelemetry',
  'Rust + Tauri',
  'pgvector + RAG',
  'Docker + Terraform',
];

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
        {/* top status bar */}
        <div className="shell flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="h-2 w-2 rounded-full bg-signal" />
            </span>
            Founder OS — v2027 · Manchester / Remote
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <MapPin className="h-3 w-3" /> Booking Q1–Q2 2027 pilots & roles
          </span>
        </div>

        <div className="shell grid gap-10 py-12 lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-16">
          <div className="mac-window p-6 sm:p-8 lg:col-span-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <MacTrafficLights />
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                mueez — zsh
              </span>
            </div>
            <p className="hero-rise mono-label flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/30 bg-signal/[0.07] px-2.5 py-1 text-[9px] tracking-[0.14em] text-signal">
                <Sparkles className="h-3 w-3" /> YC W27 applicant · 2x founder
              </span>
              <span className="hidden text-zinc-500 sm:inline">{profile.headline}</span>
            </p>

            <h1
              id="hero-title"
              className="hero-rise-delay mt-6 max-w-[700px] text-balance font-display text-[clamp(2.9rem,6.4vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.07em] text-zinc-50"
            >
              I build the systems
              <br />
              <span className="founder-gradient-text">between intent and action.</span>
            </h1>

            <p className="hero-rise-delay mt-6 max-w-xl text-[15px] leading-relaxed text-zinc-300">
              I&apos;m <span className="font-semibold text-white">Mueez Ahmed</span> — founder of{' '}
              <span className="text-signal">Cognify OS</span> (AI governance) and{' '}
              <span className="text-white">X.Group</span> (automation OS). 26 shipped systems,
              6 live products, 2,400+ real orders through client builds. Recent work spans MCP policy
              gateways, Postgres-backed backends, and Rust POS terminals.
            </p>

            <div className="hero-rise-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#systems"
                className="btn-founder inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-obsidian shadow-[0_16px_50px_-12px_rgba(216,239,121,0.55)] transition-transform hover:-translate-y-0.5 hover:bg-[#e5f79b]"
              >
                Explore selected work
                <span aria-hidden="true">↗</span>
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-100 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-signal/40 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" /> Get the CV
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-400 transition-colors hover:text-signal"
              >
                Book intro <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 flex items-center gap-2.5 rounded-lg border border-signal/[0.14] bg-signal/[0.04] px-3 py-2.5 font-mono text-[10px] leading-relaxed text-zinc-300">
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-signal" />
              <span>{profile.currentFocus}</span>
            </div>

            <div className="mt-6 grid max-w-lg grid-cols-4 divide-x divide-white/[0.08] border-y border-white/[0.08] py-4">
              {[
                { value: `${profile.projects.length}`, label: 'systems shipped' },
                { value: `${liveCount}`, label: 'live products' },
                { value: '2,400+', label: 'client orders' },
                { value: `${DISCIPLINES.length}`, label: 'tracks' },
              ].map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                  <div className="tick font-display text-[22px] font-semibold tracking-[-0.04em] text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {profile.recognition.map((item) => (
                <div key={item.title} className="glass rounded-xl p-3">
                  <div className="font-display text-[13px] font-semibold tracking-[-0.02em] text-zinc-100">
                    {item.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.06em] text-signal/90">
                    {item.context}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="hero-rise-delay-2">
              <TopologyWrapper activeDomain={activeDomain} />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500">
              <span>Identity → tool call → policy decision</span>
              <span className="text-signal/80">● deterministic engine · pointer-reactive</span>
            </div>
          </div>
        </div>

        {/* logo marquee */}
        <div className="border-t border-white/[0.06] bg-black/30 py-4">
          <div className="shell overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee-track">
              {[...LOGOS, ...LOGOS].map((logo, i) => (
                <span
                  key={`${logo}-${i}`}
                  className="mx-6 flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500"
                >
                  <span className="h-1 w-1 rounded-full bg-signal/60" />
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="shell py-14 md:py-18">
        <ResearchWorkbench
          activeDomain={activeDomain}
          onDomainChange={setActiveDomain}
        />
      </div>
    </>
  );
}

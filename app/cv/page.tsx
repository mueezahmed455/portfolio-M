import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  profile,
} from '@/content/profile';

export const metadata: Metadata = {
  title: 'CV',
  description:
    'Curriculum Vitae for Mueez Ahmed — AI Systems Engineer, Full-Stack Developer, and Automation Architect.',
  alternates: {
    canonical: '/cv',
  },
};

const CV_EXPERIENCE = [
  {
    role: 'Founder and Lead Engineer',
    organization: 'X.Group International',
    period: '2024–2027',
    location: 'Manchester (Remote)',
    bullets: [
      'Founder and lead engineer of a multi-tenant automation platform for growing firms, processing 2,400+ automated touchpoints for UK service firms; live product booking Q1-Q2 2027 pilots.',
      'Built the Next.js and TypeScript web application with Tailwind CSS, Three.js and GSAP, backed by PostgreSQL.',
      'Designed automated prospecting and follow-up workflows using n8n and the OpenAI API.',
    ],
  },
  {
    role: 'Independent Software Engineer',
    organization: 'Independent Practice / B2B Clients',
    period: '2022–2027',
    location: 'Remote',
    bullets: [
      'Built WeBuyAnyVehicle, a serverless Flask and PostgreSQL platform with JWT admin sessions, asynchronous email through QStash, Redis rate limiting and production security headers.',
      'Built The Kebab Lab, a Next.js and Supabase commerce system with server-side price validation, signed Stripe webhooks and an order status history. Delivered as a commercial full-stack package.',
      'Built Dragon-Tech, a technology storefront with Firebase Authentication, Firestore, synced carts, admin operations and a Stripe test-mode integration, using vanilla JavaScript.',
      'Engineered and verified modular systems including multi-tenant SaaS with row-level security, idempotent Stripe Connect payouts, and distributed observability stacks.',
    ],
  },
];

const CV_PROJECTS = [
  {
    name: 'Cognify OS',
    status: 'in development',
    stack: 'TypeScript, Next.js, MCP, PostgreSQL, Drizzle',
    description:
      'A control point between AI agents and the tools they call. Policy evaluation, scoped agent identity, human approval routing and an append-only evidence log sit on the tool-call path. Founder applying to Y Combinator W27 application.',
  },
  {
    name: 'Multi-Tenant SaaS Starter with RLS',
    stack: 'Next.js App Router, PostgreSQL, Drizzle, Auth.js, Stripe, k6',
    description:
      'Built a multi-tenant SaaS foundation with row-level security isolation, role-based access and an audit trail, verified by automated cross-tenant tests and k6 load tests.',
  },
  {
    name: 'Policy Gateway for AI Tool Calls (SDK)',
    stack: 'TypeScript, Model Context Protocol (MCP), Zod, Node.js',
    description:
      'Created an open-source policy gateway for AI agent tool calls, with scoped identity, approval routing and an append-only decision log.',
  },
  {
    name: 'RAG Evaluation Harness',
    stack: 'Python, pgvector, PostgreSQL, Embedding models, NumPy',
    description:
      'Built a retrieval evaluation harness comparing chunking and embedding strategies on recall@k, MRR and faithfulness.',
  },
  {
    name: 'Real-Time Operations Dashboard',
    stack: 'Next.js, React, TypeScript, Redis Pub/Sub, SSE / WebSockets',
    description:
      'Built a real-time operations dashboard with Redis pub/sub fan-out and resilient reconnection handling.',
  },
  {
    name: 'Stripe Connect Marketplace',
    stack: 'Node.js, TypeScript, Stripe Connect API, PostgreSQL',
    description:
      'Implemented idempotent Stripe webhook processing and marketplace payouts, verified by replay tests.',
  },
  {
    name: 'Observability Stack for Node Services',
    stack: 'OpenTelemetry, Next.js, Fastify, Grafana / Jaeger, Pino',
    description:
      'Instrumented a Next.js, Fastify and worker system with OpenTelemetry distributed tracing and alerting.',
  },
  {
    name: 'Infrastructure as Code & Preview Envs',
    stack: 'Terraform, Docker, GitHub Actions, AWS / Fly.io',
    description:
      'Provisioned infrastructure with Terraform and built CI/CD with per-pull-request preview environments.',
  },
  {
    name: 'High-Throughput Concurrent Queue',
    stack: 'Rust, C++, Atomics, Cache-line padding, Criterion',
    description:
      'Built a high-throughput bounded concurrent queue in Rust/C++ with reproducible benchmark reporting against standard library mutex baselines.',
  },
  {
    name: 'Offline-First Sync Engine',
    stack: 'TypeScript, IndexedDB, Web Workers, Version Vectors',
    description:
      'Built an offline-first sync engine with queued writes and deterministic conflict resolution, verified by convergence tests.',
  },
  {
    name: 'Background Job System with Retries & DLQ',
    stack: 'Node.js, TypeScript, BullMQ / Redis, PostgreSQL',
    description:
      'Built a background job system with retries, idempotency keys and a dead-letter queue, verified by fault-injection tests.',
  },
  {
    name: 'Secure File Upload Service',
    stack: 'Node.js, TypeScript, S3 / R2, Presigned URLs, OWASP ASVS',
    description:
      'Built a file upload service with presigned URLs, server-side validation and expiring download links, with a documented threat model.',
  },
  {
    name: 'Zero-Trust API Gateway',
    stack: 'TypeScript, Fastify, mTLS, Redis, PostgreSQL, OpenTelemetry',
    description:
      'Built a zero-trust edge gateway with mTLS service identity, scoped short-lived JWTs, per-tenant rate limits, replay protection and a signed audit trail — verified by adversarial replay suites.',
  },
  {
    name: 'Supply-Chain Attestor (SLSA)',
    stack: 'GitHub Actions, Sigstore/Cosign, SBOM (SPDX), OPA/Rego',
    description:
      'Built a supply-chain pipeline generating SBOMs, Sigstore-signing images and gating deployments on signature + policy checks that refuse tampered or unsigned artifacts.',
  },
  {
    name: 'Encrypted KV Store',
    stack: 'Rust, AES-256-GCM, WAL + SSTables, mTLS replication',
    description:
      'Built an encrypted key-value store with WAL crash recovery, per-record authenticated encryption and mTLS WAL shipping — chaos-tested for zero lost acknowledged writes.',
  },
  {
    name: 'io_uring File Replicator',
    stack: 'Rust, io_uring, Tokio, BLAKE3, Criterion',
    description:
      'Built a zero-copy async file replicator over io_uring with checksummed chunking and crash-safe resume, benchmarked against blocking I/O on fixed hardware.',
  },
  {
    name: 'Vector Search with Hybrid Ranking',
    stack: 'PostgreSQL, pgvector, tsvector, Reciprocal Rank Fusion (RRF)',
    description:
      'Implemented hybrid search combining full-text and vector retrieval with reciprocal rank fusion, outperforming either method alone on a fixed benchmark.',
  },
  {
    name: 'Developer CLI Tool',
    stack: 'TypeScript, Node.js, Commander.js, Chalk, npm',
    description:
      'Built and published a TypeScript CLI tool to npm with automated release pipelines and shell completions.',
  },
  {
    name: 'Accessible UI Design System',
    stack: 'React, TypeScript, Radix UI, Tailwind CSS, Storybook, axe-core',
    description:
      'Built an accessible component library with design tokens, Storybook documentation and automated axe accessibility testing.',
  },
  {
    name: 'Real-Time Collaborative Editor',
    stack: 'TypeScript, React, Yjs (CRDT), WebSockets, Node.js',
    description:
      'Built a real-time collaborative editor using CRDTs over WebSockets, verified by concurrent-edit convergence tests.',
  },
  {
    name: 'Embedded Telemetry Pipeline (ESP32 to Cloud)',
    stack: 'ESP32, C++ (Arduino), MQTT, TimescaleDB, Chart.js',
    description:
      'Built an ESP32-to-cloud telemetry pipeline with MQTT ingestion, time-series storage and watchdog-based recovery.',
  },
  {
    name: 'Control Plane Lab',
    stack: 'TypeScript, Vitest, Next.js',
    description:
      'Deterministic reference implementation of the policy, retrieval, security and ledger core behind the Cognify workbench, with unit tests.',
  },
  {
    name: 'Vantry POS',
    status: 'in development',
    stack: 'Rust, Tauri 2',
    description: 'Point-of-sale system for UK off-licence retail.',
  },
  {
    name: 'AUZBIZ',
    stack: 'Next.js 16, React 19, TypeScript, Tailwind CSS 4, NextAuth',
    description:
      'Travel-services web application covering enquiries, fare analysis, tours, visa information and an administrative content interface.',
  },
  {
    name: 'PhishSwipe',
    stack: 'HTML, CSS, vanilla JavaScript',
    description:
      'Swipe-based phishing-awareness game with 12 fictional scenarios, keyboard and touch controls, and browser-local profiles.',
  },
  {
    name: 'Geo-Sense Africa',
    status: 'Hack Keele 2026, team prototype',
    stack: 'C++, Arduino, ESP32',
    description:
      'Dual-board multi-hazard sensing prototype with telemetry over serial, EMA-smoothed risk logic, a local WiFi dashboard and watchdog recovery.',
  },
  {
    name: 'Autonomous Quadcopter',
    status: 'in development',
    stack: 'Raspberry Pi 5, Pixhawk, Hailo-8L NPU, Python',
    description:
      'Autonomous flight and edge-perception platform integrating Pixhawk attitude stabilization with Hailo-8L NPU neural vision on Raspberry Pi 5.',
  },
  {
    name: 'WeBuyAnyVehicle',
    stack: 'Python, Flask, PostgreSQL, JWT, QStash, Redis',
    description:
      'Serverless vehicle-buying platform with JWT admin sessions, asynchronous email through QStash, Redis rate limiting and production security headers.',
  },
  {
    name: 'The Kebab Lab',
    stack: 'Next.js 16, React 19, TypeScript, Supabase, PostgreSQL, Stripe',
    description:
      'Restaurant commerce system with server-side price validation, signed Stripe webhooks and an order status history.',
  },
  {
    name: 'Dragon-Tech',
    stack: 'HTML, CSS, vanilla JavaScript, Firebase Auth, Firestore, Stripe.js',
    description:
      'Technology storefront with Firebase Authentication, Firestore, synced carts, admin operations and a Stripe test-mode integration, using vanilla JavaScript.',
  },
];

const CV_RESEARCH = {
  title: 'SPECTRA-GNN',
  summary:
    'Independent research paper on fairness in temporal graph neural networks, using Lyapunov stability theory and spectral graph methods. Targeting IEEE TNNLS or FAccT. In revision following detailed lecturer feedback.',
};

export default function CvPage() {
  return (
    <main
      id="main-content"
      className="shell cv-page max-w-[880px] py-12 md:py-16 text-zinc-200"
    >
      <div className="print-hide mb-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.08em]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to the lab
        </Link>
        <span className="text-zinc-600">
          ATS-optimized · Press ⌘P to export PDF · Updated Jan 2027
        </span>
      </div>

      {/* HEADER */}
      <header className="border-b border-white/[0.12] pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="font-display text-3xl font-medium tracking-[-0.04em] text-zinc-50 sm:text-4xl">
              {profile.name.toUpperCase()}
            </h1>
            <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.04em] text-signal">
              {profile.headline}
            </p>
          </div>
          <p className="font-mono text-[11px] text-zinc-400">
            {profile.location} · {profile.phone}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-400">
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-signal"
          >
            {profile.email}
          </a>
          <span className="text-zinc-700">·</span>
          <span>
            Portfolio:{' '}
            <a
              href={profile.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 transition-colors hover:text-signal"
            >
              portfolio-m-black.vercel.app
            </a>
          </span>
          <span className="text-zinc-700">·</span>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            github.com/mueezahmed455
          </a>
          <span className="text-zinc-700">·</span>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            linkedin.com/in/mueezahmed
          </a>
        </div>
      </header>

      {/* SUMMARY */}
      <section className="mt-6">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Summary
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
          {profile.summary}
        </p>
      </section>

      {/* EDUCATION */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Education
        </h2>
        <div className="mt-2 text-xs leading-relaxed sm:text-[13px]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span className="font-medium text-zinc-100">
              {profile.education.institution},{' '}
              <span className="text-zinc-300">
                {profile.education.degree}
              </span>
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              {profile.education.period}
            </span>
          </div>
          <p className="mt-1 text-zinc-400">
            <span className="text-zinc-300 font-medium">Relevant coursework:</span>{' '}
            {profile.education.coursework.replace(/^Relevant coursework:\s*/i, '')}
          </p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Experience
        </h2>
        <div className="mt-3 space-y-4">
          {CV_EXPERIENCE.map((entry) => (
            <article key={entry.organization} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="text-xs font-semibold text-zinc-100 sm:text-[13px]">
                  {entry.role},{' '}
                  <span className="font-normal text-zinc-300">
                    {entry.organization}
                  </span>
                </h3>
                <span className="font-mono text-[10px] text-zinc-400">
                  {entry.period} · {entry.location}
                </span>
              </div>
              <ul className="mt-1.5 space-y-1 pl-4 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                {entry.bullets.map((bullet, idx) => (
                  <li key={idx} className="list-disc text-zinc-300">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Projects
        </h2>
        <div className="mt-3 space-y-3">
          {CV_PROJECTS.map((project) => (
            <article key={project.name} className="break-inside-avoid">
              <div className="text-xs leading-snug sm:text-[13px]">
                <span className="font-semibold text-zinc-100">
                  {project.name}
                </span>
                {project.status && (
                  <span className="text-zinc-400"> ({project.status})</span>
                )}{' '}
                <span className="text-zinc-500">·</span>{' '}
                <span className="font-mono text-[11px] text-zinc-400">
                  {project.stack}
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-300 sm:text-[12.5px]">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* RESEARCH */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Research
        </h2>
        <div className="mt-2 text-xs leading-relaxed sm:text-[13px]">
          <span className="font-semibold text-zinc-100">
            {CV_RESEARCH.title}:
          </span>{' '}
          <span className="text-zinc-300">{CV_RESEARCH.summary}</span>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Technical Skills
        </h2>
        <div className="mt-2.5 space-y-1 text-xs leading-relaxed sm:text-[12.5px]">
          {profile.frameworks.map((group) => (
            <p key={group.group}>
              <span className="font-medium text-zinc-200">
                {group.group}:
              </span>{' '}
              <span className="text-zinc-400">{group.items.join(', ')}</span>
            </p>
          ))}
        </div>
      </section>

      {/* RECOGNITION */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Recognition
        </h2>
        <ul className="mt-2 space-y-1 text-xs sm:text-[13px]">
          {profile.recognition.map((item) => (
            <li key={item.title} className="flex flex-wrap gap-x-2">
              <span className="font-medium text-zinc-100">{item.title},</span>
              <span className="text-zinc-400">{item.context}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-8 border-t border-white/[0.08] pt-4 font-mono text-[9px] leading-relaxed text-zinc-600">
        Project stage, deployment status, source availability and research
        maturity are described separately. References, live demos and repo access available on request. Updated January 2027.
      </footer>
    </main>
  );
}

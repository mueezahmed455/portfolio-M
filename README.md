# Mueez Ahmed — Systems & AI Infrastructure Portfolio

An engineering monograph portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. It documents 57 curated systems (50 public, 7 private) across AI infrastructure, Rust backend engineering, security sandboxing, product platforms, embedded hardware, and applied research — paired with typed architecture topologies, `/notes` engineering essays, and a live GitHub API ledger.

Live: [portfolio-m-black.vercel.app](https://portfolio-m-black.vercel.app)

## Highlights

- **57 curated systems (50 public, 7 private)** (13 featured public flagships on the homepage, full filterable archive on `/projects`) with problem statements, typed `ArchitectureDiagram` schematics, trade-offs, ADRs, and scope boundaries.
- **Engineering notes (`/notes`)** — deep-dive technical dispatches backed by ARM64 `otool -tV` disassembly, Deterministic Simulation VFS crash bugs, and measured Apple Silicon LLM serving benchmarks.
- **Explicit repository provenance** — public repositories link straight to GitHub; upcoming code uploads are marked transparently as **private staged repositories** (`mueezahmed455/<repo>`) and auto-promote to public links once pushed.
- **Live GitHub connection** (`/api/github` + `GitHubLedger`) pulling public profile data, repository metadata, language distribution, and recent push activity from `github.com/mueezahmed455` with 5-minute caching and offline fallback.
- **Interactive verification workbench** (`lib/lab-engines.ts`) covering deterministic MCP policy evaluation, cosine retrieval thresholding, OWASP-style payload checks, and double-entry order-book settlement invariants.
- **Browser CLI** (`/shell`) over the same typed catalog with `github`, `repos`, `projects`, `project <slug>`, `experience`, `stack`, and live `/api/status` reachability checks.
- **Single-source CV** (`/cv`), `/experience` dossier, `/llms.txt`, `sitemap.xml`, `robots.txt`, Open Graph imagery, and Person JSON-LD.

## Environment variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Canonical deployment URL.
- `NEXT_PUBLIC_GITHUB_USERNAME` — Defaults to `mueezahmed455`.
- `GITHUB_TOKEN` *(optional)* — Read-only PAT for higher GitHub API rate limits (5,000 req/hr) and private-repo push timestamp verification without exposing private source links.

## Local development & checks

```bash
npm install
npm run dev
```

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

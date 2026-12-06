# Mueez Ahmed — Engineering portfolio

A dark research-lab portfolio built with Next.js 16, React 19, TypeScript and
Tailwind CSS 4. It presents a working archive of AI systems, backend platforms,
commerce, automation and product engineering with explicit scope, architecture,
trade-offs and evidence links.

Live: [portfolio-m-black.vercel.app](https://portfolio-m-black.vercel.app)

## What is here

- Ten case studies across seven tracks: AI infrastructure, backend
  engineering, automation & commerce, product engineering, security education,
  applied research and embedded systems.
- A dedicated `/experience` dossier with four evidence-backed roles, an
  education and recognition panel, and a contextual skills matrix.
- A complete public-repository index covering every original GitHub project,
  including two explicitly labeled 2022 experiments.
- A practice-area matrix that maps AI control planes, backend/data platforms,
  workflow automation, product surfaces and research/embedded work to specific
  systems.
- A homepage thesis, recognition strip and a live Three.js containment topology.
- A four-domain interactive workbench backed by pure, unit-tested TypeScript
  engines: MCP policy evaluation, cosine retrieval with an evaluation gate,
  OWASP-style payload analysis, and a limit-order/double-entry ledger sandbox.
- A command palette (`⌘K` / `Ctrl+K`) for navigation, project jumps and copying
  the email address.
- A `/shell` route: a browser terminal over the same typed content, with
  `neofetch`, project case studies, the repository index, a live `status`
  panel (real HTTP reachability checks from `/api/status`), a `games` arcade
  (Vice Bay, Snake and an original Doom-style raycaster), tab completion, a
  session history and a light/dark palette of its own.
- A Three.js policy gate in the hero: agent tool-call packets are evaluated by
  the same deterministic policy engine the workbench uses, then coloured
  allow / approval / deny, with a live session tally.
- A single-source, print-optimised `/cv` route with the same experience and
  technical-range data.
- `/llms.txt`, `sitemap.xml`, `robots.txt`, generated Open Graph imagery and
  Person JSON-LD.

## The archive

- **Cognify OS** — policy, scoped identity, approvals and evidence at the MCP
  tool-call boundary.
- **WeBuyAnyVehicle** — Flask/PostgreSQL serverless platform with JWT admin
  sessions, QStash email, Redis rate limits and production security controls.
- **The Kebab Lab** — Next.js/Supabase commerce system with server-side
  re-pricing, signed Stripe webhooks, kitchen workflow and admin analytics.
- **Dragon-Tech** — live 17-entry Firebase storefront with synced carts,
  admin tooling, a test-mode Stripe surface and a static-hosting boundary.
- **X.Group** — multi-tenant automation infrastructure and product surface.
- **AUZBIZ** — live travel-services application with customer and admin flows.
- **PhishSwipe** — live, dependency-free security education prototype.
- **Geo-Sense Africa** — ESP32 + Arduino multi-hazard early-warning prototype.
- **SPECTRA-GNN** — graph-neural-network research in progress.
- **Control Plane Lab** — the tested policy, retrieval, security and ledger core
  behind the interactive workbench.

## Experience and skills

`/experience` documents four real entries: independent software practice since
2022, Cognify OS, SPECTRA-GNN research and the Geo-Sense hackathon prototype.
Each entry links to a case study. The skills matrix groups tools by where they
are used instead of assigning invented proficiency percentages. There are no
fabricated employers, internships, awards or usage metrics.

## Public repository index

The bottom of `/projects` indexes all nine original public repositories: seven
featured systems and two early 2022 experiments (a Pygame shooter and an ASCII
donut renderer). Forked tooling and this portfolio's own source are excluded.

## Local development

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Unit tests cover the policy, security, retrieval and ledger engines in
`lib/lab-engines.ts`, plus content-integrity checks for the project archive,
practice-area links and public-repository references.

## Deployment

The project is deployed on Vercel at
`https://portfolio-m-black.vercel.app`. The production environment variable is:

```bash
NEXT_PUBLIC_SITE_URL=https://portfolio-m-black.vercel.app
```

Set it in Vercel Project Settings → Environment Variables so canonical URLs,
`sitemap.xml`, `robots.txt` and `llms.txt` point at the live domain. For local
builds, the fallback is `https://portfolio-m.vercel.app`.

Because this repository was previously published with GitHub Pages, set
**Settings → Pages → Source** to **None** so GitHub stops attempting a Jekyll
build on `main`.

## Structure

- `content/profile.ts` — the single typed source of truth for profile, links,
  recognition, experience, skills, stack, case studies and practice areas.
- `lib/lab-engines.ts` — the deterministic workbench engines.
- `lib/service-status.ts` — the real endpoints the `status` panel checks.
- `app/api/status/route.ts` — live reachability checks with a 6s timeout.
- `components/three/` — client-only Three.js topology.
- `components/interactive/` — workbench, command palette, contact channel,
  filterable index, the `/shell` terminal and its arcade overlay.
- `components/interactive/games/` — Snake and the original canvas raycaster.
- `components/site/PracticeAreas.tsx` — the cross-stack practice matrix.
- `components/site/RepositoryArchive.tsx` — the complete public GitHub index.
- `app/experience/page.tsx` — the evidence-backed experience and skills dossier.
- `app/` — homepage, case studies, CV, generated metadata and machine-readable
  routes.
- `tests/unit/` — Vitest coverage for the engines and content integrity.

## Content policy

Project stage, deployment status, source availability and research maturity are
described separately. Performance figures are not published without a
reproducible source, and the recognition strip flags award details that are
still being verified. Experience entries are derived from shipped work and
team/research participation, not invented titles or employers. The contact
channel is a direct email link — there is no form that simulates delivery.

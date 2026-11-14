# Mueez Ahmed — Engineering portfolio

A dark research-lab portfolio built with Next.js 16, React 19, TypeScript and
Tailwind CSS 4. It presents a small set of systems with explicit scope,
architecture, trade-offs and evidence links.

## What is here

- A homepage thesis, recognition strip and a live Three.js containment topology.
- A four-domain interactive workbench backed by pure, unit-tested TypeScript
  engines: MCP policy evaluation, cosine retrieval with an evaluation gate,
  OWASP-style payload analysis, and a limit-order/double-entry ledger sandbox.
- Five case studies written as engineering memos: problem, architecture,
  hardest trade-off, ADR, scope and links.
- A command palette (`⌘K` / `Ctrl+K`) for navigation, project jumps and copying
  the email address.
- A single-source, print-optimised `/cv` route.
- `/llms.txt`, `sitemap.xml`, `robots.txt`, generated Open Graph imagery and
  Person JSON-LD.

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
`lib/lab-engines.ts`.

## Deployment

The project is configured for Vercel. Import the repository, let Vercel detect
Next.js, and deploy. After the first deployment, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

in Vercel Project Settings → Environment Variables so canonical URLs,
`sitemap.xml`, `robots.txt` and `llms.txt` point at the live domain. The
fallback is `https://portfolio-m.vercel.app`.

Because this repository was previously published with GitHub Pages, set
**Settings → Pages → Source** to **None** (or replace it with an explicit
GitHub Actions workflow) so GitHub stops attempting a Jekyll build on `main`.

## Structure

- `content/profile.ts` — the single typed source of truth for profile, links,
  recognition, stack and case studies.
- `lib/lab-engines.ts` — the deterministic workbench engines.
- `components/three/` — client-only Three.js topology.
- `components/interactive/` — workbench, command palette, contact channel and
  filterable index.
- `app/` — homepage, case studies, CV, generated metadata and machine-readable
  routes.
- `tests/unit/` — Vitest coverage for the engines.

## Content policy

Project stage, deployment status, source availability and research maturity are
described separately. Performance figures are not published without a
reproducible source, and the recognition strip flags award details that are
still being verified. The contact channel is a direct email link — there is no
form that simulates delivery.

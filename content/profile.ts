export type WorkbenchDomain = 'governance' | 'aiml' | 'security' | 'quant';

export type ProjectDiscipline =
  | 'AI infrastructure'
  | 'Product engineering'
  | 'Security education'
  | 'Applied research';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectFactGroup {
  label: string;
  items?: string[];
  text?: string;
}

export interface Project {
  slug: string;
  code: string;
  name: string;
  discipline: ProjectDiscipline;
  status: string;
  role: string;
  tagline: string;
  stack: string[];
  links: ProjectLink[];
  problem: string;
  architecture: string;
  tradeoff: string;
  adr: {
    code: string;
    title: string;
    decision: string;
    consequence: string;
  };
  facts: ProjectFactGroup[];
  scopeNote: string;
}

export const DOMAIN_META: Record<
  WorkbenchDomain,
  { label: string; short: string; accentHex: string; description: string }
> = {
  governance: {
    label: '01 // AI Systems & Governance',
    short: 'AI Systems',
    accentHex: '#d8ef79',
    description:
      'Policy engines, scoped identity and deterministic enforcement at the tool-call boundary.',
  },
  aiml: {
    label: '02 // Applied ML & Retrieval',
    short: 'Applied ML',
    accentHex: '#a1a1aa',
    description:
      'Vector retrieval, similarity thresholds and evaluation gates for model-backed systems.',
  },
  security: {
    label: '03 // Security & Human Factors',
    short: 'Security',
    accentHex: '#fb7185',
    description:
      'Injection analysis, output-handling checks and security training that makes judgement active.',
  },
  quant: {
    label: '04 // Deterministic Finance',
    short: 'Ledger',
    accentHex: '#fbbf24',
    description:
      'A reference order-book and double-entry sandbox for exact-integer settlement reasoning.',
  },
};

export const profile = {
  name: 'Mueez Ahmed',
  alias: 'Mo',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-m.vercel.app',
  headline: 'AI systems · control surfaces · product engineering',
  thesis:
    'Computer science student at Keele. Independent builder of AI governance runtimes and automation platforms.',
  heroLineOne: 'I build the control layer',
  heroLineTwo: 'between agents and action.',
  intro:
    'Current focus: policy evaluation at the tool-call boundary, scoped identity, and systems that leave an audit trail. In parallel, product engineering for platforms that have to stay understandable as they grow.',
  currentFocus:
    'Currently building Cognify OS and the next layer of X.Group.',
  location: 'United Kingdom',
  email: 'mueezahmad69@gmail.com',
  links: {
    github: 'https://github.com/mueezahmed455',
    linkedin: 'https://www.linkedin.com/in/mueezahmed/',
  },
  education: {
    degree: 'BSc (Hons) Computer Science',
    institution: 'Keele University',
    period: '2025–2029',
  },
  recognition: [
    {
      title: 'Intel ISEF',
      context: 'National Champion',
    },
    {
      title: 'TEKNOFEST',
      context: 'Global Top-3',
    },
    {
      title: 'Hack Keele',
      context: 'Winning team',
    },
  ],
  recognitionNote:
    'Award project titles, categories and years are being verified against the original records and will be linked once confirmed.',
  frameworks: [
    {
      group: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    },
    {
      group: 'Product engineering',
      items: ['Next.js', 'React', 'Node.js', 'Tailwind CSS', 'REST APIs'],
    },
    {
      group: 'Data & systems',
      items: ['PostgreSQL', 'Drizzle ORM', 'Supabase', 'Redis', 'pgvector', 'Docker'],
    },
    {
      group: 'AI & interaction',
      items: [
        'Model Context Protocol',
        'Agent governance',
        'Graph neural networks',
        'Three.js',
        'GSAP',
      ],
    },
  ],
  projects: [
    {
      slug: 'cognify-os',
      code: 'SYS-01',
      name: 'Cognify OS',
      discipline: 'AI infrastructure',
      status: 'Active development',
      role: 'Founder & systems architect',
      tagline:
        'A control point between AI agents and the tools they call. Policy decisions, scoped identity, human approval and an auditable record sit on the execution path.',
      stack: ['TypeScript', 'Next.js', 'MCP', 'PostgreSQL', 'Drizzle', 'pgvector', 'Redis', 'Docker'],
      links: [
        { label: 'Open live web app', href: 'https://cognify-os-seven.vercel.app' },
      ],
      problem:
        'Giving an agent a tool is also giving it a capability. Prompt instructions alone are not an adequate control boundary for actions that can read data, modify records or trigger external systems. Cognify makes identity, policy and human approval part of the execution path.',
      architecture:
        'The web control plane sits alongside an MCP server that exposes governed tools. A TypeScript policy engine evaluates scoped identities, resource rules and approval requirements at the tool-call boundary. Decisions are recorded in an append-only audit log, giving operators a trace of what was requested and what the runtime decided.',
      tradeoff:
        'Cognify governs calls routed through its MCP server; it does not transparently intercept arbitrary MCP traffic. That narrower boundary is deliberate: it makes enforcement verifiable, and it avoids claiming a universal proxy that the current architecture does not provide.',
      adr: {
        code: 'ADR-001',
        title: 'Policy enforcement at the tool-call boundary',
        decision:
          'Evaluate policy in a pure TypeScript package at the MCP gateway rather than inside prompt wrappers.',
        consequence:
          'Rules stay unit-testable and provider-independent; the cost is an explicit runtime hop on every governed call.',
      },
      facts: [
        {
          label: 'Architecture',
          items: [
            'Next.js control plane',
            'Express + MCP server',
            'TypeScript governance engine',
            'Drizzle ORM, PostgreSQL and pgvector',
            'Redis / BullMQ worker services',
            'Docker Compose local environment',
          ],
        },
        {
          label: 'Core primitives',
          text: 'Agent identity · policy evaluation · approval routing · evidence log · tool registry and pinning',
        },
      ],
      scopeNote:
        'Cognify governs calls routed through its MCP server; it does not transparently intercept arbitrary MCP traffic. Core governance, approvals and evidence are under active development. The web application is deployed; the private source repository is not linked publicly.',
    },
    {
      slug: 'x-group',
      code: 'SYS-02',
      name: 'X.Group',
      discipline: 'Product engineering',
      status: 'Live web presence',
      role: 'Founder-led product',
      tagline:
        'An operating layer for growing firms: workflow automation, multi-tenant isolation and a real-time control plane.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'React Three Fiber', 'GSAP'],
      links: [
        { label: 'Visit the product site', href: 'https://xgroup-web.vercel.app' },
        { label: 'View source', href: 'https://github.com/mueezahmed455/xgroup' },
      ],
      problem:
        'Automation products tend to accumulate disconnected shortcuts. X.Group approaches automation as infrastructure: a coherent operating layer where workflow boundaries and customer isolation are explicit.',
      architecture:
        'The current web application is built with the Next.js App Router and TypeScript. The interface uses Tailwind CSS, with Three.js / React Three Fiber and motion tooling shaping the product’s visual experience.',
      tradeoff:
        'The product direction is broader than the current build. This case study judges the shipped web presence, not the roadmap, and individual capabilities should be read from what is exposed in the product today.',
      adr: {
        code: 'ADR-002',
        title: 'Tenant boundaries before workflow breadth',
        decision:
          'Establish workspace isolation and a control-plane model before expanding the automation catalogue.',
        consequence:
          'The current build demonstrates the product’s direction and interaction quality; integration depth should not be inferred from the broader vision.',
      },
      facts: [
        {
          label: 'Stack',
          items: [
            'Next.js App Router',
            'TypeScript',
            'Tailwind CSS',
            'Three.js + React Three Fiber',
            'GSAP + Framer Motion',
            'Lenis scroll interaction',
          ],
        },
        {
          label: 'Product themes',
          text: 'Workflow orchestration · tenant isolation · operational visibility · automation infrastructure',
        },
      ],
      scopeNote:
        'The site is live and the repository is public. Individual product capabilities should be judged by what is exposed in the current build, not inferred from the broader roadmap.',
    },
    {
      slug: 'phishswipe',
      code: 'SEC-01',
      name: 'PhishSwipe',
      discipline: 'Security education',
      status: 'Browser prototype',
      role: 'Creator',
      tagline:
        'A swipe-based phishing-awareness game that turns fictional email and SMS scenarios into short, explainable learning rounds.',
      stack: ['HTML', 'CSS', 'Vanilla JavaScript', 'Local storage', 'GitHub Pages workflow'],
      links: [
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/phishswipe.github.io',
        },
      ],
      problem:
        'Security training is often passive. PhishSwipe makes the judgement active: inspect a message, decide whether it is safe, then learn which signals support the answer.',
      architecture:
        'A dependency-free static application built with HTML, CSS and vanilla JavaScript. Scenario metadata lives in the repository; profile details and the local leaderboard stay in the current browser. There is no account, database or server-side score service in this version.',
      tradeoff:
        'Zero external dependencies guarantee portability and offline resilience, at the cost of centralised enterprise telemetry. That trade is explicit rather than accidental.',
      adr: {
        code: 'ADR-003',
        title: 'Zero-dependency client runtime',
        decision:
          'Ship a static bundle with local scoring instead of adding a database or third-party auth layer.',
        consequence:
          'Instant cold start and no server-side attack surface, but no cross-device history or organisational reporting.',
      },
      facts: [
        {
          label: 'Documented features',
          items: [
            '12 fictional email and SMS scenarios',
            'Pointer and touch drag gestures',
            'Keyboard and button controls',
            'Evidence-led feedback',
            '10-question rounds and score breakdown',
            'Browser-local profile and history',
          ],
        },
        {
          label: 'Safety boundary',
          text: 'Scenario domains are reserved examples, displayed as inert text. The app is an educational prototype, not a phishing detection service or a substitute for organisational controls.',
        },
      ],
      scopeNote:
        'Source and product documentation are public. A production deployment is not claimed here. The application is an educational prototype with fictional scenarios.',
    },
    {
      slug: 'auzbiz',
      code: 'SYS-03',
      name: 'AUZBIZ',
      discipline: 'Product engineering',
      status: 'Application codebase',
      role: 'Full-stack engineer',
      tagline:
        'A travel-services application spanning enquiries, sample fare analysis, tours, visa information and content managed through an administrative interface.',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'NextAuth'],
      links: [
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/AuzBiz-website',
        },
      ],
      problem:
        'Travel operators need one customer-facing experience for discovery, structured enquiries and operational content. Disconnected pages make both the customer journey and the admin workflow harder to reason about.',
      architecture:
        'A Next.js App Router application with React and TypeScript. Its routes include flight and enquiry APIs, content and upload endpoints, authentication and administrative screens for managing tours and posts. This is a broader application codebase rather than a static landing page.',
      tradeoff:
        'The application covers a wide surface — customer journeys, quote requests, content and admin tooling. The codebase is available for inspection; a live deployment and production usage are not asserted.',
      adr: {
        code: 'ADR-004',
        title: 'Route handlers as the trust boundary',
        decision:
          'Validate enquiry, upload and content mutations on the server rather than relying on client-side checks.',
        consequence:
          'The admin and customer surfaces share one validation model, and the client is never treated as a source of truth.',
      },
      facts: [
        {
          label: 'Stack',
          items: [
            'Next.js 16 App Router',
            'React 19 + TypeScript',
            'Tailwind CSS 4',
            'NextAuth',
            'API route handlers',
            'Administrative content workflows',
          ],
        },
        {
          label: 'Engineering focus',
          text: 'Customer journeys · enquiry capture · structured content · sample fare information · operational admin tools',
        },
      ],
      scopeNote:
        'The codebase is available for inspection; a live deployment and production usage are not asserted by this portfolio.',
    },
    {
      slug: 'spectra-gnn',
      code: 'RES-01',
      name: 'SPECTRA-GNN',
      discipline: 'Applied research',
      status: 'Manuscript in progress',
      role: 'Research collaborator',
      tagline:
        'An academic research project exploring graph neural network methods, with a manuscript being developed through academic collaboration.',
      stack: [
        'Graph neural networks',
        'Relational learning',
        'Model evaluation',
        'Academic collaboration',
      ],
      links: [],
      problem:
        'The project reflects an interest in learning from relational structure: how entities, links and neighbourhood context can be represented for machine-learning tasks.',
      architecture:
        'The current work is a draft. As it matures, the research record can document the precise question, dataset and benchmark design, model formulation, ablation strategy and reproducible results — taken from the manuscript and experiments rather than assumed.',
      tradeoff:
        'No results, benchmarks or publication claims appear here. The research is documented at the level of direction until the manuscript and experiments are ready to share.',
      adr: {
        code: 'NOTE-001',
        title: 'Publish after validation',
        decision:
          'Keep this entry at research-note scope until the manuscript and experimental results are complete.',
        consequence:
          'The page documents direction and intent without presenting an unpublished draft as a peer-reviewed contribution.',
      },
      facts: [
        {
          label: 'Status',
          items: [
            'Manuscript in development',
            'Academic collaboration',
            'Not yet a peer-reviewed publication',
            'Results and citations to be added after validation',
          ],
        },
        {
          label: 'Research interest',
          text: 'Graph neural networks · relational learning · model evaluation · reproducible experimentation',
        },
      ],
      scopeNote:
        'This is research in progress, not a published paper or a peer-reviewed result. The entry will be expanded when the technical paper and validated experimental results are ready to share.',
    },
  ] satisfies Project[],
};

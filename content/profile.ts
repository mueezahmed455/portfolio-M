export type WorkbenchDomain = 'governance' | 'aiml' | 'security' | 'quant';

export const DISCIPLINES = [
  'AI infrastructure',
  'Backend engineering',
  'Automation & commerce',
  'Product engineering',
  'Security education',
  'Applied research',
  'Embedded systems',
] as const;

export type ProjectDiscipline = (typeof DISCIPLINES)[number];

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
  live?: boolean;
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

export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  proof: string;
  slugs: string[];
}

export interface RepositoryEntry {
  name: string;
  year: string;
  kind: 'Featured system' | 'Early experiment';
  summary: string;
  stack: string;
  href: string;
  live?: string;
  caseStudy?: string;
}

export type ExperienceKind =
  | 'Independent practice'
  | 'Product'
  | 'Research'
  | 'Team project';

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  kind: ExperienceKind;
  summary: string;
  highlights: string[];
  slugs: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
  slugs: string[];
}

export interface ProfileEducation {
  degree: string;
  institution: string;
  period: string;
  coursework: string;
}

export interface ProfileRecognitionItem {
  title: string;
  context: string;
}

export interface ProfileFrameworkGroup {
  group: string;
  items: string[];
}

export interface Profile {
  name: string;
  alias: string;
  siteUrl: string;
  headline: string;
  thesis: string;
  heroLineOne: string;
  heroLineTwo: string;
  intro: string;
  summary: string;
  currentFocus: string;
  location: string;
  phone: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
  };
  education: ProfileEducation;
  recognition: ProfileRecognitionItem[];
  recognitionNote: string;
  frameworks: ProfileFrameworkGroup[];
  projects: Project[];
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

export const profile: Profile = {
  name: 'Mueez Ahmed',
  alias: 'Mo',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-m-black.vercel.app',
  headline: 'AI Systems Engineer · Full-Stack Developer · Automation Architect',
  thesis:
    'Computer science student and full-stack engineer building AI-governed systems, backend platforms and automation. Founder of X.Group International and independent engineer for B2B clients.',
  heroLineOne: 'I build the systems',
  heroLineTwo: 'between intent and action.',
  intro:
    'Focus areas: policy and control at the boundary between AI agents and the tools they call, PostgreSQL-backed APIs, payment and order workflows, and interfaces that make system state visible. Available for contract, freelance and junior engineering roles in Manchester and remote.',
  summary:
    'Computer science student and full-stack engineer building AI-governed systems, backend platforms and automation. Founder of X.Group International and independent engineer for B2B clients. Focus areas: policy and control at the boundary between AI agents and the tools they call, PostgreSQL-backed APIs, payment and order workflows, and interfaces that make system state visible. Available for contract, freelance and junior engineering roles in Manchester and remote.',
  currentFocus:
    'Current focus: Cognify OS, backend platforms and the automation layer around them.',
  location: 'Manchester, UK',
  phone: '+44 7438 753540',
  email: 'mueezahmad69@gmail.com',
  links: {
    github: 'https://github.com/mueezahmed455',
    linkedin: 'https://www.linkedin.com/in/mueezahmed',
  },
  education: {
    degree: 'BSc (Hons) Computer Science',
    institution: 'Keele University',
    period: '2025–2028',
    coursework:
      'Databases (Oracle SQL, PHP); Agentic AI in Cybersecurity (CSC-20047), delivered as a poster and live demo',
  },
  recognition: [
    {
      title: 'Intel ISEF',
      context: 'National Champion (Pakistan)',
    },
    {
      title: 'TEKNOFEST',
      context: 'Global Top-3',
    },
    {
      title: 'Hack Keele 2026',
      context: 'Winning team',
    },
  ],
  recognitionNote:
    'Award project titles, categories and years are being verified against the original records and will be linked once confirmed.',
  frameworks: [
    {
      group: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Rust', 'C++', 'PHP'],
    },
    {
      group: 'Frontend',
      items: [
        'React',
        'Next.js (App Router)',
        'Tailwind CSS',
        'Three.js / React Three Fiber',
        'GSAP',
        'Framer Motion',
      ],
    },
    {
      group: 'Backend',
      items: [
        'Node.js',
        'Fastify',
        'Express',
        'Flask',
        'REST APIs',
        'Server-side route handlers',
      ],
    },
    {
      group: 'Data',
      items: [
        'PostgreSQL',
        'Drizzle ORM',
        'Prisma',
        'Supabase',
        'Redis',
        'pgvector',
        'Firebase / Firestore',
        'Oracle SQL',
      ],
    },
    {
      group: 'Payments & automation',
      items: [
        'Stripe (webhooks, signature verification, idempotent processing)',
        'QStash',
        'BullMQ',
        'n8n',
        'Order state machines',
      ],
    },
    {
      group: 'AI & governance',
      items: [
        'Model Context Protocol (MCP)',
        'Anthropic API',
        'OpenAI API',
        'LangChain',
        'Policy evaluation',
        'Scoped agent identity',
        'Approval routing',
      ],
    },
    {
      group: 'Security',
      items: [
        'JWT authentication',
        'CSP and HSTS headers',
        'CSRF protection',
        'Rate limiting',
        'Firestore security rules',
      ],
    },
    {
      group: 'Testing & delivery',
      items: ['Vitest', 'Jest', 'Docker', 'Vercel', 'GitHub Pages'],
    },
    {
      group: 'Embedded & hardware',
      items: [
        'ESP32',
        'Arduino',
        'Raspberry Pi 5',
        'Pixhawk',
        'Hailo-8L NPU',
        'Sensor fusion',
        'Serial telemetry',
        'Watchdog timers',
      ],
    },
    {
      group: 'Research',
      items: [
        'Graph neural networks',
        'Temporal graph learning',
        'Fairness metrics',
        'Lyapunov stability',
        'Spectral graph methods',
      ],
    },
  ],
  projects: [
    {
      slug: 'cognify-os',
      code: 'SYS-01',
      name: 'Cognify OS',
      discipline: 'AI infrastructure',
      status: 'In development',
      live: true,
      role: 'Founder & systems architect',
      tagline:
        'A control point between AI agents and the tools they call. Policy evaluation, scoped agent identity, human approval routing and an append-only evidence log sit on the tool-call path. Founder preparing a Y Combinator S2026 application.',
      stack: [
        'TypeScript',
        'Next.js',
        'MCP',
        'PostgreSQL',
        'Drizzle',
        'pgvector',
        'Redis',
        'Docker',
      ],
      links: [
        {
          label: 'Open live web app',
          href: 'https://cognify-os-seven.vercel.app',
        },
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
      name: 'X.Group International',
      discipline: 'Product engineering',
      status: 'Live web presence',
      live: true,
      role: 'Founder and Lead Engineer',
      tagline:
        'A multi-tenant automation platform for growing firms: workflow automation, workspace isolation and a real-time control plane.',
      stack: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Three.js',
        'GSAP',
        'PostgreSQL',
        'n8n',
        'OpenAI API',
      ],
      links: [
        {
          label: 'Visit the product site',
          href: 'https://xgroup-web.vercel.app',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/xgroup',
        },
      ],
      problem:
        'Growing firms struggle with fragmented automation, leaky tenant boundaries and opaque execution. X.Group approaches automation as infrastructure: a multi-tenant platform where workspace isolation, automated prospecting and follow-ups are governed from a real-time control plane.',
      architecture:
        'The Next.js and TypeScript application uses Tailwind CSS, Three.js and GSAP for an interactive control plane backed by PostgreSQL. Workflows for automated prospecting and follow-ups are orchestrated via n8n and the OpenAI API, isolating customer state across tenant workspaces.',
      tradeoff:
        'Focusing on multi-tenant isolation and interactive control-plane visibility required formalizing schema boundaries before expanding the automation connector catalog.',
      adr: {
        code: 'ADR-002',
        title: 'Tenant isolation and control plane before connector breadth',
        decision:
          'Establish strict workspace isolation and real-time operational visibility before scaling out third-party automation connectors.',
        consequence:
          'Ensures customer data remains isolated across automated workflows, at the cost of requiring explicit configuration for new integration paths.',
      },
      facts: [
        {
          label: 'Platform capabilities',
          items: [
            'Next.js App Router and TypeScript frontend',
            'Three.js and GSAP interactive visualization',
            'PostgreSQL database and workspace isolation',
            'n8n and OpenAI API automated prospecting pipelines',
          ],
        },
        {
          label: 'Product themes',
          text: 'Multi-tenant isolation · workflow automation · real-time control plane · automated prospecting and follow-ups',
        },
      ],
      scopeNote:
        'The web presence is live at xgroup-web.vercel.app and source is available on GitHub. Platform features reflect deployed capabilities and client automation architectures.',
    },
    {
      slug: 'control-plane-lab',
      code: 'LAB-01',
      name: 'Control Plane Lab',
      discipline: 'AI infrastructure',
      status: 'Live reference implementation',
      live: true,
      role: 'Designer & engineer',
      tagline:
        'Deterministic reference implementation of the policy, retrieval, security and ledger core behind the Cognify workbench, with unit tests.',
      stack: [
        'TypeScript',
        'Vitest',
        'Cosine similarity',
        'Policy evaluation',
        'Next.js',
      ],
      links: [
        {
          label: 'Open the live workbench',
          href: 'https://portfolio-m-black.vercel.app/#lab',
        },
      ],
      problem:
        'Agent and retrieval demos often hide the decision boundary inside prompts or framework code. This lab isolates the semantics: who is acting, which tool is called, whether policy allows it, which documents clear a similarity gate, and how a ledger remains balanced after a fill.',
      architecture:
        'Pure TypeScript functions evaluate scoped agent policy, compute cosine similarity over illustrative vectors, apply an explicit threshold, scan payloads for OWASP-style injection and exfiltration signatures, and match limit orders against a resting book with double-entry journal entries. The React workbench is a thin client; Vitest covers allow, deny and approval decisions, threshold pruning, blocked payloads and the zero-sum invariant.',
      tradeoff:
        'The core is deliberately pure: no persistence, identity provider, model inference or network calls. It demonstrates decision semantics and testability, not throughput or production governance. A production deployment would need auth, policy storage, immutable audit persistence and provider adapters.',
      adr: {
        code: 'ADR-008',
        title: 'Pure functions before platform adapters',
        decision:
          'Keep policy, retrieval and ledger semantics in dependency-free TypeScript, with the interface as a consumer rather than the source of truth.',
        consequence:
          'The behaviour is deterministic and easy to test, but every production integration has to be added as an explicit adapter instead of arriving through a framework.',
      },
      facts: [
        {
          label: 'Engines',
          items: [
            'Scoped agent policy decisions',
            'Cosine retrieval with an explicit threshold',
            'OWASP-style payload analysis',
            'Price-time order matching and double-entry journal',
          ],
        },
        {
          label: 'Verification & boundary',
          items: [
            '10 Vitest cases over the engine',
            'Deterministic illustrative inputs',
            'No model calls or persistence',
            'No production identity or audit store',
          ],
        },
      ],
      scopeNote:
        'A reference implementation embedded in this portfolio, not a production governance product. Vectors and payloads are illustrative; no accuracy, latency or benchmark claim is made.',
    },
    {
      slug: 'vantry-pos',
      code: 'POS-01',
      name: 'Vantry POS',
      discipline: 'Product engineering',
      status: 'In development',
      live: false,
      role: 'Systems & desktop engineer',
      tagline:
        'Point-of-sale system for UK off-licence retail, built with Rust and Tauri 2 for reliable offline-first execution and local hardware interfacing.',
      stack: [
        'Rust',
        'Tauri 2',
        'TypeScript',
        'SQLite',
        'Local-first architecture',
      ],
      links: [],
      problem:
        'UK off-licence retail environments require ultra-low latency transaction processing, offline fault tolerance, age-verification compliance prompts, and tight integration with ESC/POS receipt printers and barcode scanners without depending on continuous cloud availability.',
      architecture:
        'Built with Tauri 2 and Rust, combining a lightweight web frontend with a memory-safe native backend. SQLite provides transactional local persistence with write-ahead logging, while native Rust threads manage serial hardware peripherals and cashier drawer kickouts.',
      tradeoff:
        'A native desktop application via Tauri 2 eliminates cloud round trips for transactions, but requires managing client-side binary distributions and localized database schema migrations.',
      adr: {
        code: 'ADR-010',
        title: 'Native Rust desktop core with Tauri 2',
        decision:
          'Implement transaction validation, peripheral communications and offline storage directly in Rust rather than an Electron wrapper or browser-only runtime.',
        consequence:
          'Achieves minimal memory footprint, instant startup, and direct serial I/O access, with the requirement of platform-specific cross-compilation.',
      },
      facts: [
        {
          label: 'Retail operational capabilities',
          items: [
            'Rapid barcode scanning and item lookup',
            'Automated Challenge 25 age-verification alerts',
            'Split-tender and cash handling workflows',
            'ESC/POS receipt printer serial/USB driver',
          ],
        },
        {
          label: 'Architecture & storage',
          text: 'Tauri 2 · Rust native core · SQLite write-ahead logging · IPC command routing · zero-cloud checkout path',
        },
      ],
      scopeNote:
        'In active development for UK off-licence retail workflows. Hardware peripheral integrations and local SQLite storage are built for offline reliability; production multi-terminal syncing is planned for future iterations.',
    },
    {
      slug: 'auzbiz',
      code: 'SYS-03',
      name: 'AUZBIZ',
      discipline: 'Product engineering',
      status: 'Live platform',
      live: true,
      role: 'Full-stack engineer',
      tagline:
        'Travel-services web application covering enquiries, fare analysis, tours, visa information and an administrative content interface.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'NextAuth',
      ],
      links: [
        {
          label: 'Visit the live platform',
          href: 'https://www.auzbizgroup.com',
        },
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
        'The application is live at auzbizgroup.com and the source is public. Production traffic, conversion and operational scale are not asserted by this portfolio.',
    },
    {
      slug: 'phishswipe',
      code: 'SEC-01',
      name: 'PhishSwipe',
      discipline: 'Security education',
      status: 'Live browser prototype',
      live: true,
      role: 'Creator',
      tagline:
        'Swipe-based phishing-awareness game with 12 fictional scenarios, keyboard and touch controls, and browser-local profiles.',
      stack: [
        'HTML',
        'CSS',
        'Vanilla JavaScript',
        'Local storage',
        'GitHub Pages workflow',
      ],
      links: [
        {
          label: 'Play the live prototype',
          href: 'https://mueezahmed455.github.io/phishswipe.github.io/',
        },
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
        'Live on GitHub Pages and public on GitHub. The application is an educational prototype with fictional scenarios; no organisational reporting, analytics or production security claim is made.',
    },
    {
      slug: 'geo-sense',
      code: 'EDGE-01',
      name: 'Geo-Sense Africa',
      discipline: 'Embedded systems',
      status: 'Hackathon prototype',
      role: 'Hardware & firmware engineer (team)',
      tagline:
        'Dual-board multi-hazard sensing prototype with telemetry over serial, EMA-smoothed risk logic, a local WiFi dashboard and watchdog recovery.',
      stack: [
        'C++',
        'Arduino',
        'ESP32',
        'Sensor fusion',
        'WiFi',
        'WebServer',
        'Chart.js',
      ],
      links: [
        {
          label: 'View source & build notes',
          href: 'https://github.com/mueezahmed455/hack-keele-hackathon',
        },
      ],
      problem:
        'Early warning in low-connectivity settings cannot depend on a cloud round trip. The prototype asks whether two inexpensive boards can sense flood, drought, landslide and motion precursors, present them locally and raise an alarm without a network.',
      architecture:
        'An Arduino Uno slave samples water level, thermistor temperature, tilt interrupts and a calibration potentiometer, then streams a compact serial packet to an ESP32 master. The ESP32 fuses those readings with DHT11, ultrasonic, soil and PIR inputs, applies EMA smoothing and risk thresholds, hosts a local WiFi access point and dashboard, and drives OLED/LCD displays plus servo, relay and buzzer alerts. Watchdog timers and fail-safe states keep both boards recoverable.',
      tradeoff:
        'Local-first design works without cloud connectivity but has no fleet management, remote history or certified calibration. The sensing is prototype-grade, and the alert logic is not a substitute for civil-protection infrastructure.',
      adr: {
        code: 'ADR-007',
        title: 'Keep detection and alerting on-device',
        decision:
          'Run sensor fusion, risk thresholds and the alarm path locally instead of making the cloud a dependency for warning people.',
        consequence:
          'The system remains useful when connectivity fails, but updates, monitoring and multi-site coordination require another layer that the prototype does not include.',
      },
      facts: [
        {
          label: 'Hazard inputs',
          items: [
            'Flood: water level and ultrasonic distance',
            'Drought: soil moisture, air temperature and thermistor',
            'Landslide: hardware tilt interrupt',
            'Motion: PIR intrusion signal',
          ],
        },
        {
          label: 'Firmware & interface',
          items: [
            'ESP32 master + Arduino Uno slave',
            'Serial telemetry protocol',
            'EMA filtering and watchdog recovery',
            'Local WiFi dashboard with Chart.js',
          ],
        },
      ],
      scopeNote:
        'Hack Keele 2026 winning team prototype. The repository includes firmware, a wiring guide and build photographs. This is an educational hardware prototype, not a certified, field-deployed safety system.',
    },
    {
      slug: 'autonomous-quadcopter',
      code: 'EDGE-02',
      name: 'Autonomous Quadcopter',
      discipline: 'Embedded systems',
      status: 'In development',
      live: false,
      role: 'Hardware & autonomy engineer',
      tagline:
        'Autonomous aerial platform integrating Raspberry Pi 5, Pixhawk flight controller, Hailo-8L NPU and Python for edge perception and flight control.',
      stack: [
        'Raspberry Pi 5',
        'Pixhawk',
        'Hailo-8L NPU',
        'Python',
        'MAVLink',
        'OpenCV',
      ],
      links: [],
      problem:
        'Autonomous aerial navigation in GPS-denied or low-bandwidth environments requires high-throughput neural inference for visual odometry and obstacle avoidance without the latency or unreliability of cloud offloading.',
      architecture:
        'A Pixhawk flight controller handles low-level sensor fusion, PID attitude control and motor actuation, interfacing over high-speed MAVLink telemetry with a Raspberry Pi 5 companion computer. A Hailo-8L M.2 NPU accelerates real-time object detection and spatial reasoning in Python.',
      tradeoff:
        'Onboard NPU acceleration enables low-latency perception at 26 TOPS, but requires careful thermal management, power distribution budgeting and rigorous payload balancing.',
      adr: {
        code: 'ADR-011',
        title: 'Companion computer with dedicated edge NPU',
        decision:
          'Offload visual perception and autonomy algorithms from the flight controller to a Raspberry Pi 5 coupled with a Hailo-8L NPU.',
        consequence:
          'Protects critical flight stabilization loops on the Pixhawk from computational overload while enabling high-framerate neural inference at the edge.',
      },
      facts: [
        {
          label: 'Hardware stack',
          items: [
            'Pixhawk flight controller with ArduPilot/PX4',
            'Raspberry Pi 5 companion SBC',
            'Hailo-8L NPU (up to 26 TOPS)',
            'High-speed UART/MAVLink telemetry interface',
          ],
        },
        {
          label: 'Autonomy & perception',
          text: 'Real-time obstacle detection · visual depth estimation · companion telemetry loop · failsafe return-to-launch logic',
        },
      ],
      scopeNote:
        'In development as an autonomous aerial systems platform. Sensor integration, NPU pipelines and MAVLink telemetry loops are tested on ground testbenches before flight trials; no public flight logs are claimed.',
    },
    {
      slug: 'spectra-gnn',
      code: 'RES-01',
      name: 'SPECTRA-GNN',
      discipline: 'Applied research',
      status: 'In revision',
      role: 'Independent researcher',
      tagline:
        'Independent research paper on fairness in temporal graph neural networks, using Lyapunov stability theory and spectral graph methods. Targeting IEEE TNNLS or FAccT. In revision following detailed lecturer feedback.',
      stack: [
        'Graph neural networks',
        'Temporal graph learning',
        'Fairness metrics',
        'Lyapunov stability',
        'Spectral graph methods',
      ],
      links: [],
      problem:
        'The paper investigates algorithmic fairness in dynamic and temporal graph neural networks, where topology and node attributes evolve over time. Traditional static fairness constraints fail under continuous distribution shifts and evolving graph neighborhoods.',
      architecture:
        'Formulates temporal graph representations using spectral graph theory combined with Lyapunov stability criteria to establish verifiable bounds on disparate impact across continuous time steps without degrading link-prediction utility.',
      tradeoff:
        'Lyapunov fairness bounds constrain representation drift at the cost of requiring temporal graph snapshots and continuous spectral matrix updates.',
      adr: {
        code: 'NOTE-001',
        title: 'Theoretical formulation and lecturer feedback revision',
        decision:
          'Target IEEE TNNLS / FAccT and incorporate lecturer feedback on Lyapunov stability proofs before public dissemination.',
        consequence:
          'The work is maintained as an active research manuscript under revision, avoiding premature publication claims before formal review.',
      },
      facts: [
        {
          label: 'Status & targeting',
          items: [
            'Independent research paper',
            'In revision following detailed lecturer feedback',
            'Targeting IEEE TNNLS or FAccT',
            'Fairness in temporal graph learning',
          ],
        },
        {
          label: 'Theoretical tools',
          text: 'Lyapunov stability theory · spectral graph methods · temporal graph neural networks · disparate impact metrics',
        },
      ],
      scopeNote:
        'Independent research paper currently in revision following lecturer feedback. It is targeting IEEE TNNLS or FAccT; no claim of accepted or peer-reviewed publication is made prior to formal review.',
    },
    {
      slug: 'webuyanyvehicle',
      code: 'BCK-01',
      name: 'WeBuyAnyVehicle',
      discipline: 'Backend engineering',
      status: 'Live platform',
      live: true,
      role: 'Backend & full-stack engineer',
      tagline:
        'A serverless vehicle-buying platform: PostgreSQL-backed valuations, JWT admin sessions, asynchronous email through QStash, Redis rate limiting and production security headers.',
      stack: [
        'Python',
        'Flask',
        'PostgreSQL',
        'JWT',
        'Vercel',
        'QStash',
        'Redis',
        'Sentry',
      ],
      links: [
        {
          label: 'Visit the live platform',
          href: 'https://webuyanyvehicle.vercel.app',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/webuyanycar',
        },
      ],
      problem:
        'A vehicle-buying flow needs more than a landing page. Quotes and contact enquiries have to be stored, reviewed by an operator, attached to uploaded images and acknowledged by email. On a serverless host, that means designing around stateless functions, pooled database connections, cold starts and a 30-second execution ceiling.',
      architecture:
        'A Flask application runs as a single Vercel Python function behind explicit rewrites. PostgreSQL stores quotes, contacts and admin records through pooled psycopg2 connections. Admin sessions use JWT in httpOnly cookies; uploads are validated with Pillow and stored in Vercel Blob. QStash handles asynchronous email with an SMTP fallback, Flask-Limiter applies Redis-backed limits, and structured JSON logs plus optional Sentry cover operations. Security headers, CSP, HSTS, CSRF tokens and input sanitisation sit around the request path.',
      tradeoff:
        'One function keeps routing and deployment simple, but concentrates cold-start cost, memory and timeout risk in one place. The admin model is intentionally single-role rather than multi-tenant. QStash adds reliable delivery without a separate worker fleet, at the cost of another managed dependency.',
      adr: {
        code: 'ADR-005',
        title: 'Use managed primitives at the serverless edge',
        decision:
          'Keep the runtime stateless and lean on PostgreSQL, Blob, QStash and Redis rather than operating a separate application server and queue.',
        consequence:
          'The deployment stays small and reproducible, but the system inherits the limits and failure modes of its managed providers. Connection pooling and idempotent callbacks become part of the design, not an afterthought.',
      },
      facts: [
        {
          label: 'Runtime & data',
          items: [
            'Flask 3 on Vercel Python functions',
            'PostgreSQL / Neon with pooled psycopg2 connections',
            'JWT sessions in httpOnly cookies',
            'Vercel Blob image storage',
          ],
        },
        {
          label: 'Operational controls',
          items: [
            'QStash async email with SMTP fallback',
            'Redis-backed rate limiting through Flask-Limiter',
            'CSP, HSTS, CSRF and input sanitisation',
            'Structured JSON logs with optional Sentry',
          ],
        },
      ],
      scopeNote:
        'Live at webuyanyvehicle.vercel.app; the repository is public under a proprietary licence. Production secrets are not included. No transaction volume, conversion rate or uptime figure is claimed.',
    },
    {
      slug: 'kebab-lab',
      code: 'AUT-01',
      name: 'The Kebab Lab',
      discipline: 'Automation & commerce',
      status: 'Live product',
      live: true,
      role: 'Full-stack engineer',
      tagline:
        'A restaurant commerce system with server-side price validation, signed Stripe webhooks and an order status history. Delivered as a commercial full-stack package.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Stripe',
        'Resend',
        'Zod',
      ],
      links: [
        {
          label: 'Visit the live product',
          href: 'https://kebab-lab.vercel.app',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/kebab-labs-main',
        },
      ],
      problem:
        'Direct ordering breaks when the website, payment provider and kitchen disagree about an order. The system needs one source of truth from menu selection through payment to fulfilment, including delivery rules, promo limits and a queue the kitchen can work from.',
      architecture:
        'Next.js App Router with Supabase Auth, Postgres and Storage. Route handlers create orders, validate delivery postcodes through a database function, re-price every line against menu tables and recompute promo discounts server-side. Stripe PaymentIntents collect payment; a signature-verified webhook checks the amount, marks the order paid only once, writes order_status_history and triggers customer email through Resend. Kitchen and admin surfaces read the same order state, with a rate limiter and Zod schemas protecting the write path.',
      tradeoff:
        'Supabase and Stripe remove a large amount of undifferentiated infrastructure, but they make the app depend on their auth, database and payment semantics. Webhook idempotency, local secret management and replay testing are mandatory. The build is a single-restaurant product, not a multi-tenant SaaS.',
      adr: {
        code: 'ADR-006',
        title: 'Payment state is webhook-derived',
        decision:
          'Treat the signed Stripe webhook as the authority for paid state, never the client redirect.',
        consequence:
          'The client cannot mark an order paid by navigating back. The cost is a harder local development loop and the need to reconcile missed or duplicated events.',
      },
      facts: [
        {
          label: 'Customer & ops surfaces',
          items: [
            'Menu, cart and checkout',
            'Account orders and tracking',
            'Kitchen display',
            'Admin menu, orders and analytics',
          ],
        },
        {
          label: 'Integrity controls',
          items: [
            'Server-side menu re-pricing',
            'Delivery postcode RPC',
            'Promo validity and usage limits',
            'Signed Stripe webhook with idempotency',
            'order_status_history audit trail',
          ],
        },
      ],
      scopeNote:
        'Live at kebab-lab.vercel.app; source is public. Transaction flows require Supabase, Stripe and Resend environment keys. The menu and restaurant content are demo data; no revenue or order-volume claim is made.',
    },
    {
      slug: 'dragon-tech',
      code: 'COM-01',
      name: 'Dragon-Tech',
      discipline: 'Automation & commerce',
      status: 'Live storefront prototype',
      live: true,
      role: 'Storefront & frontend engineer',
      tagline:
        'A technology storefront with Firebase Authentication, Firestore, synced carts, admin operations and a Stripe test-mode integration, using vanilla JavaScript.',
      stack: [
        'HTML',
        'CSS',
        'Vanilla JavaScript',
        'Firebase Auth',
        'Firestore',
        'Stripe.js',
        'Service Worker',
        'GitHub Pages',
      ],
      links: [
        {
          label: 'Visit the live storefront',
          href: 'https://mueezahmed455.github.io/ecommercestore.github.io/',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/ecommercestore.github.io',
        },
      ],
      problem:
        'A storefront has to keep catalogue, cart, account and order state coherent across reloads and devices. With static hosting and no framework, the browser is not just a view: it owns interaction state, synchronises with Firestore and has to fail safely when auth, network or payment steps do not complete.',
      architecture:
        'A multi-page static application with a 17-entry catalogue, a local cart and a Firestore-backed cart for signed-in users. Firebase Auth handles email/password sessions; Firestore rules scope users, carts, orders, reviews and coupons, with admin access gated by a custom claim. The interface includes product search and category filters, wishlist, product modal, reviews, referrals, notifications, i18n, an admin dashboard over users, orders and coupons, and a service worker with cache strategies. Checkout uses Stripe Elements in test mode to create a payment method and writes an order record; it does not capture a charge.',
      tradeoff:
        'Static hosting and vanilla JavaScript keep the deployment portable, but the result is a large DOM-coupled surface: 21 JavaScript modules and roughly 6,000 lines, with cart state duplicated between local storage and Firestore. Firestore rules can protect documents; they cannot make a client-side payment authoritative. A production checkout needs a server-created PaymentIntent and a verified webhook, neither of which is part of this build.',
      adr: {
        code: 'ADR-009',
        title: 'Static storefront, Firebase-owned mutable state',
        decision:
          'Serve the catalogue and interface from static hosting, and use Firebase Auth and Firestore for accounts, carts, orders and admin data instead of operating a custom application server.',
        consequence:
          'Deployment stays simple and cheap, but trust depends on client code plus security rules. Payment settlement and other privileged operations remain outside the current architecture.',
      },
      facts: [
        {
          label: 'Commerce surfaces',
          items: [
            '17-entry product catalogue with search and category filters',
            'Local cart plus Firestore cart sync for signed-in users',
            'Wishlist, product detail modal and reviews',
            'Referrals, notifications and i18n',
            'Admin views over users, orders and coupons',
          ],
        },
        {
          label: 'Runtime & boundary',
          items: [
            'Firebase Auth email/password sessions',
            'Firestore security rules and admin custom claim',
            'Stripe Elements test-mode payment method',
            'Service-worker cache strategies',
            'No charge capture, PaymentIntent or webhook settlement',
          ],
        },
      ],
      scopeNote:
        'Live at mueezahmed455.github.io/ecommercestore.github.io and public on GitHub. The payment flow stops at test-mode payment-method creation; no charge, server-side settlement or production payment claim is made. The Dragon-AI assistant is deterministic keyword matching over the local catalogue, not a model-backed agent.',
    },
  ] satisfies Project[],
};

export const practiceAreas: PracticeArea[] = [
  {
    id: 'ai-systems',
    index: '01',
    title: 'AI systems & control planes',
    summary:
      'Policy at the tool-call boundary, scoped identity, approval routing and retrieval evaluation. Deterministic cores first; model calls behind explicit interfaces.',
    proof: 'Policy · retrieval · evidence',
    slugs: ['cognify-os', 'control-plane-lab'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & data platforms',
    summary:
      'Serverless Python and Next.js route handlers, PostgreSQL and Supabase, JWT and role-gated admin, payment webhooks, queues and object storage.',
    proof: 'Postgres · queues · webhooks',
    slugs: ['webuyanyvehicle', 'kebab-lab', 'auzbiz'],
  },
  {
    id: 'automation',
    index: '03',
    title: 'Automation & workflow',
    summary:
      'Order state machines, kitchen queues, asynchronous email, payment events, delivery rules and operational dashboards. Automation treated as state, not a chain of cron jobs.',
    proof: 'State machines · events · ops',
    slugs: [
      'kebab-lab',
      'dragon-tech',
      'webuyanyvehicle',
      'x-group',
      'vantry-pos',
    ],
  },
  {
    id: 'product',
    index: '04',
    title: 'Product & interface engineering',
    summary:
      'Next.js and React surfaces with a real design system, accessible interactions, Three.js scenes and print-ready output. Interfaces built around the system’s actual states.',
    proof: 'Next.js · design systems · interaction',
    slugs: ['x-group', 'auzbiz', 'phishswipe', 'dragon-tech', 'vantry-pos'],
  },
  {
    id: 'research-edge',
    index: '05',
    title: 'Research & embedded systems',
    summary:
      'Graph learning, sensor fusion, edge NPU acceleration and local-first alerting. Experiments and hardware documented at their actual maturity, with the caveats attached.',
    proof: 'GNN · ESP32 · Pixhawk · NPU',
    slugs: ['spectra-gnn', 'geo-sense', 'autonomous-quadcopter'],
  },
];

export const publicRepositories: RepositoryEntry[] = [
  {
    name: 'Dragon-Tech',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A live 17-entry technology storefront with Firebase auth, local and cloud cart sync, reviews, referrals and an admin dashboard. Checkout is a test-mode Stripe Elements flow; the build does not include charge capture or server-side settlement.',
    stack: 'HTML · CSS · Vanilla JavaScript · Firebase · Stripe.js',
    href: 'https://github.com/mueezahmed455/ecommercestore.github.io',
    live: 'https://mueezahmed455.github.io/ecommercestore.github.io/',
    caseStudy: 'dragon-tech',
  },
  {
    name: 'WeBuyAnyVehicle',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Flask/PostgreSQL platform for vehicle quotes, admin review, image uploads, QStash email and Redis-backed rate limits, deployed as a single Vercel Python function. The live build and public source are available under a proprietary licence.',
    stack: 'Python · Flask · PostgreSQL · Vercel · QStash',
    href: 'https://github.com/mueezahmed455/webuyanycar',
    live: 'https://webuyanyvehicle.vercel.app',
    caseStudy: 'webuyanyvehicle',
  },
  {
    name: 'The Kebab Lab',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Next.js/Supabase restaurant commerce system with server-side menu re-pricing, delivery and promo validation, signed Stripe webhooks, order status history, kitchen display and admin analytics. Live at kebab-lab.vercel.app.',
    stack: 'Next.js · Supabase · PostgreSQL · Stripe · Resend',
    href: 'https://github.com/mueezahmed455/kebab-labs-main',
    live: 'https://kebab-lab.vercel.app',
    caseStudy: 'kebab-lab',
  },
  {
    name: 'AUZBIZ',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Next.js travel-services application covering enquiries, sample fares, tours, visa content and administrative workflows, with route handlers and NextAuth. Live at auzbizgroup.com.',
    stack: 'Next.js · React · TypeScript · NextAuth',
    href: 'https://github.com/mueezahmed455/AuzBiz-website',
    live: 'https://www.auzbizgroup.com',
    caseStudy: 'auzbiz',
  },
  {
    name: 'X.Group',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Next.js product site for a multi-tenant automation operating layer, using React Three Fiber, GSAP and Lenis for the interactive surface. Live at xgroup-web.vercel.app.',
    stack: 'Next.js · TypeScript · Three.js · GSAP',
    href: 'https://github.com/mueezahmed455/xgroup',
    live: 'https://xgroup-web.vercel.app',
    caseStudy: 'x-group',
  },
  {
    name: 'PhishSwipe',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A static phishing-awareness game with 12 fictional email and SMS scenarios, swipe and keyboard controls, scoring, evidence-led feedback and browser-local history. Live on GitHub Pages with no server, account or analytics.',
    stack: 'HTML · CSS · Vanilla JavaScript · Local storage',
    href: 'https://github.com/mueezahmed455/phishswipe.github.io',
    live: 'https://mueezahmed455.github.io/phishswipe.github.io/',
    caseStudy: 'phishswipe',
  },
  {
    name: 'Geo-Sense Africa',
    year: '2026',
    kind: 'Featured system',
    summary:
      'An ESP32 + Arduino multi-hazard prototype with flood, drought, tilt and motion inputs, EMA risk logic, a local WiFi dashboard and autonomous alarms. Hack Keele 2026 winning team prototype.',
    stack: 'ESP32 · Arduino · C++ · Sensor fusion',
    href: 'https://github.com/mueezahmed455/hack-keele-hackathon',
    caseStudy: 'geo-sense',
  },
  {
    name: 'Space Invaders',
    year: '2022',
    kind: 'Early experiment',
    summary:
      'A 2022 Pygame learning build with six respawning enemies, keyboard movement, a single-bullet state machine, distance-based collision, score rendering and sound effects. It is an early exercise in game-loop and sprite-state management, not a finished game.',
    stack: 'Python · Pygame',
    href: 'https://github.com/mueezahmed455/space-invader-type-game-pygame',
  },
  {
    name: '3D ASCII Donut',
    year: '2022',
    kind: 'Early experiment',
    summary:
      'A 2022 terminal graphics study: a dependency-free Python implementation of the classic rotating-torus projection, with nested sine/cosine sampling, a z-buffer and luminance-mapped ASCII shading. It is a study in projection math, not a reusable renderer.',
    stack: 'Python · ASCII rendering',
    href: 'https://github.com/mueezahmed455/3D-DONUT-PY',
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: 'x-group',
    role: 'Founder and Lead Engineer',
    organization: 'X.Group International',
    period: '2024 — Present',
    kind: 'Product',
    summary:
      'Founder and lead engineer of a multi-tenant automation platform for growing firms, covering workflow automation, workspace isolation and a real-time control plane.',
    highlights: [
      'Built the Next.js and TypeScript web application with Tailwind CSS, Three.js and GSAP, backed by PostgreSQL.',
      'Designed automated prospecting and follow-up workflows using n8n and the OpenAI API.',
      'Architected workspace isolation and a real-time control plane for multi-tenant automation.',
    ],
    slugs: ['x-group'],
  },
  {
    id: 'independent-practice',
    role: 'Independent Software Engineer',
    organization: 'Independent practice',
    period: '2022 — Present',
    kind: 'Independent practice',
    summary:
      'Independent engineer for B2B clients, building serverless backends, full-stack commerce platforms and web applications with production security headers, data integrity and auditable state.',
    highlights: [
      'Built WeBuyAnyVehicle, a serverless Flask and PostgreSQL platform with JWT admin sessions, asynchronous email through QStash, Redis rate limiting and production security headers.',
      'Built The Kebab Lab, a Next.js and Supabase commerce system with server-side price validation, signed Stripe webhooks and an order status history. Delivered as a commercial full-stack package.',
      'Built Dragon-Tech, a technology storefront with Firebase Authentication, Firestore, synced carts, admin operations and a Stripe test-mode integration, using vanilla JavaScript.',
    ],
    slugs: ['webuyanyvehicle', 'kebab-lab', 'dragon-tech', 'auzbiz'],
  },
  {
    id: 'cognify-os',
    role: 'Founder & systems architect',
    organization: 'Cognify OS',
    period: 'Ongoing',
    kind: 'Product',
    summary:
      'Building a control point between AI agents and the tools they call, with policy evaluation, scoped agent identity, human approval routing and append-only evidence logs on the execution path. Preparing a Y Combinator S2026 application.',
    highlights: [
      'Designs the policy engine and approval routing at the MCP tool-call boundary.',
      'Keeps the enforcement boundary explicit: governed calls pass through Cognify, while arbitrary MCP traffic is not claimed to be intercepted.',
      'Pairs the control plane with a deterministic reference implementation and Vitest coverage in Control Plane Lab.',
    ],
    slugs: ['cognify-os', 'control-plane-lab'],
  },
  {
    id: 'spectra-gnn',
    role: 'Independent researcher',
    organization: 'SPECTRA-GNN',
    period: 'Ongoing',
    kind: 'Research',
    summary:
      'Author of an independent research paper on fairness in temporal graph neural networks, using Lyapunov stability theory and spectral graph methods. Targeting IEEE TNNLS or FAccT, currently in revision following detailed lecturer feedback.',
    highlights: [
      'Applies Lyapunov stability theory and spectral graph methods to ensure fairness under dynamic graph evolution.',
      'Incorporating detailed lecturer feedback on stability proofs and benchmark evaluations prior to journal submission.',
    ],
    slugs: ['spectra-gnn'],
  },
  {
    id: 'geo-sense',
    role: 'Hardware & firmware engineer',
    organization: 'Geo-Sense Africa / Hack Keele',
    period: '2026',
    kind: 'Team project',
    summary:
      'A Hack Keele 2026 winning team prototype for local-first multi-hazard sensing, built on an ESP32 master and an Arduino Uno slave.',
    highlights: [
      'Built the dual-board sensor telemetry path and EMA-smoothed risk logic for flood, drought, tilt and motion signals.',
      'Added a local WiFi dashboard, OLED/LCD displays, servo/relay/buzzer alerts and watchdog recovery.',
      'Delivered the prototype as a winning entry at Hack Keele 2026.',
    ],
    slugs: ['geo-sense'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-governance',
    title: 'AI & governance',
    summary:
      'Policy evaluation, scoped agent identity, approval routing, Model Context Protocol, and APIs for LLM-driven systems.',
    items: [
      'Model Context Protocol (MCP)',
      'Anthropic API',
      'OpenAI API',
      'LangChain',
      'Policy evaluation',
      'Scoped agent identity',
      'Approval routing',
    ],
    slugs: ['cognify-os', 'control-plane-lab'],
  },
  {
    id: 'backend-data',
    title: 'Backend & data',
    summary:
      'APIs, relational schemas, ORMs and managed infrastructure with explicit auth and failure boundaries.',
    items: [
      'PostgreSQL',
      'Drizzle ORM',
      'Prisma',
      'Supabase',
      'Redis',
      'pgvector',
      'Firebase / Firestore',
      'Oracle SQL',
      'Node.js',
      'Fastify',
      'Express',
      'Flask',
      'REST APIs',
      'Server-side route handlers',
    ],
    slugs: ['webuyanyvehicle', 'kebab-lab', 'auzbiz', 'x-group'],
  },
  {
    id: 'payments-automation',
    title: 'Payments & automation',
    summary:
      'Order and payment state machines, signed webhooks, asynchronous messaging and workflow automation.',
    items: [
      'Stripe (webhooks, signature verification, idempotent processing)',
      'QStash',
      'BullMQ',
      'n8n',
      'Order state machines',
    ],
    slugs: ['kebab-lab', 'webuyanyvehicle', 'x-group', 'dragon-tech'],
  },
  {
    id: 'frontend-product',
    title: 'Frontend & product engineering',
    summary:
      'Typed interfaces, design systems, 3D scenes and interactions that make complex system state visible.',
    items: [
      'React',
      'Next.js (App Router)',
      'Tailwind CSS',
      'Three.js / React Three Fiber',
      'GSAP',
      'Framer Motion',
      'TypeScript',
      'JavaScript',
    ],
    slugs: ['x-group', 'auzbiz', 'dragon-tech', 'phishswipe', 'vantry-pos'],
  },
  {
    id: 'security-delivery',
    title: 'Security, testing & delivery',
    summary:
      'Defensive security controls, automated test suites, containerization and continuous deployment.',
    items: [
      'JWT authentication',
      'CSP and HSTS headers',
      'CSRF protection',
      'Rate limiting',
      'Firestore security rules',
      'Vitest',
      'Jest',
      'Docker',
      'Vercel',
      'GitHub Pages',
    ],
    slugs: [
      'webuyanyvehicle',
      'control-plane-lab',
      'phishswipe',
      'dragon-tech',
    ],
  },
  {
    id: 'embedded-hardware',
    title: 'Embedded & hardware',
    summary:
      'Local-first firmware, flight controllers, companion compute, NPU acceleration and hardware interfaces.',
    items: [
      'ESP32',
      'Arduino',
      'Raspberry Pi 5',
      'Pixhawk',
      'Hailo-8L NPU',
      'Sensor fusion',
      'Serial telemetry',
      'Watchdog timers',
      'C++',
      'Python',
      'Rust',
    ],
    slugs: ['geo-sense', 'autonomous-quadcopter', 'vantry-pos'],
  },
  {
    id: 'research-learning',
    title: 'Research & machine learning',
    summary:
      'Graph neural networks, dynamic and temporal graph learning, stability theory and fairness metrics.',
    items: [
      'Graph neural networks',
      'Temporal graph learning',
      'Fairness metrics',
      'Lyapunov stability',
      'Spectral graph methods',
    ],
    slugs: ['spectra-gnn'],
  },
];

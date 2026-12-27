'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import {
  experience,
  profile,
  publicRepositories,
  skillGroups,
  type Project,
} from '@/content/profile';
import { ServiceStatusPanel } from './ServiceStatusPanel';
import { buildCatalogRepositories, type GitHubSnapshot } from '@/lib/github';
import styles from './TerminalShell.module.css';

const LOGO = [
  '##   ##  #### ',
  '### ### ##  ##',
  '## # ## ##  ##',
  '##   ## ##  ##',
  '##   ##  #### ',
].join('\n');

const RunContext = createContext<(cmd: string) => void>(() => {});

function Cmd({ cmd, children }: { cmd: string; children?: ReactNode }) {
  const run = useContext(RunContext);
  return (
    <button type="button" className={styles.link} onClick={() => run(cmd)}>
      {children ?? cmd}
    </button>
  );
}

interface Line {
  id: number;
  cmd: string;
  output: ReactNode;
}

const ALIAS = profile.alias.toLowerCase();
const LIVE_PROJECTS = profile.projects.filter((project) => project.live).length;

function hostname(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

function tokenize(line: string) {
  const out: string[] = [];
  const pattern = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(line))) {
    out.push(match[1] ?? match[2] ?? match[3] ?? '');
  }
  return out;
}

function secondsSince(start: number) {
  return Math.max(0, Math.floor((Date.now() - start) / 1000));
}

function utcNow() {
  return new Date().toUTCString();
}

function levenshtein(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const current = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      previous = current;
    }
  }
  return row[b.length];
}

function badgeTone(status: string) {
  if (/live|deployed/i.test(status)) return styles.badgeOk;
  if (/development|progress|revision|planned|private/i.test(status)) {
    return styles.badgeWarn;
  }
  if (/verified|benchmark|reference|harness|open-source|build|architecture/i.test(status)) {
    return styles.badgeAcc;
  }
  return '';
}

function Badge({ status }: { status: string }) {
  return (
    <span className={`${styles.badge} ${badgeTone(status)}`}>
      <i />
      {status}
    </span>
  );
}

function Meta({ rows }: { rows: Array<[string, ReactNode]> }) {
  return (
    <dl className={styles.meta}>
      {rows.map(([term, value]) => (
        <div className={styles.metaRow} key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className={styles.ext} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function findProject(query: string) {
  const q = query.toLowerCase().replace(/\/+$/, '').replace(/\.git$/, '');
  if (!q) return undefined;
  return (
    profile.projects.find(
      (project) =>
        project.slug === q ||
        project.code.toLowerCase() === q ||
        project.name.toLowerCase() === q
    ) ??
    profile.projects.find(
      (project) =>
        project.slug.startsWith(q) || project.name.toLowerCase().startsWith(q)
    )
  );
}

function projectsOutput(filter?: string) {
  const q = (filter ?? '').toLowerCase();
  let list = profile.projects;
  let label = 'all systems';
  if (q === 'live') {
    list = list.filter((project) => project.live);
    label = 'live systems';
  } else if (q) {
    list = list.filter(
      (project) =>
        project.discipline.toLowerCase().includes(q) ||
        project.status.toLowerCase().includes(q) ||
        project.stack.some((item) => item.toLowerCase().includes(q))
    );
    label = `matching “${filter}”`;
  }

  if (!list.length) {
    return (
      <p className={styles.p}>
        <span className={styles.err}>projects: nothing matches “{filter}”.</span>{' '}
        <span className={styles.dim}>Try</span> <Cmd cmd="projects">projects</Cmd>{' '}
        <span className={styles.dim}>or</span> <Cmd cmd="projects live">projects live</Cmd>.
      </p>
    );
  }

  return (
    <div>
      <p className={styles.p}>
        <span className={styles.dim}>
          {list.length} {label} · {LIVE_PROJECTS} live ·{' '}
        </span>
        {profile.projects.length} total. Click a name for its case study.
      </p>
      <div className={styles.rows}>
        {list.map((project) => (
          <div className={styles.row} key={project.slug}>
            <span className={styles.rowHead}>{project.code}</span>
            <span className={styles.rowName}>
              <Cmd cmd={`project ${project.slug}`}>{project.name}</Cmd>
            </span>
            <span className={styles.rowMeta}>{project.discipline}</span>
            <Badge status={project.status} />
          </div>
        ))}
      </div>
      <p className={styles.hint}>
        {['ai', 'backend', 'product', 'commerce', 'security', 'research', 'embedded'].map(
          (tag, index) => (
            <span key={tag}>
              {index ? ' · ' : 'filter: '}
              <Cmd cmd={`projects ${tag}`}>{tag}</Cmd>
            </span>
          )
        )}
      </p>
    </div>
  );
}

function projectOutput(project: Project) {
  return (
    <div>
      <p className={styles.h2}># {project.name}</p>
      <p className={styles.lead}>{project.tagline}</p>
      <p className={styles.badgeRow}>
        <Badge status={project.status} />
        <span className={styles.dim}>
          {project.code} · {project.discipline} · {project.role}
        </span>
      </p>

      <p className={styles.h3}>Problem</p>
      <p className={styles.p}>{project.problem}</p>

      <p className={styles.h3}>Architecture</p>
      <p className={styles.p}>{project.architecture}</p>

      <p className={styles.h3}>Trade-off</p>
      <p className={styles.p}>{project.tradeoff}</p>

      <p className={styles.h3}>
        {project.adr.code} — {project.adr.title}
      </p>
      <Meta
        rows={[
          ['decision', project.adr.decision],
          ['cost', project.adr.consequence],
        ]}
      />

      <div className={styles.facts}>
        {project.facts.map((fact) => (
          <div key={fact.label}>
            <p className={styles.h3}>{fact.label}</p>
            {fact.items ? (
              <ul className={styles.bullets}>
                {fact.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className={styles.p}>{fact.text}</p>
            )}
          </div>
        ))}
      </div>

      <div className={styles.tagList}>
        {project.stack.map((item) => (
          <span key={item} className={styles.tag}>
            {item}
          </span>
        ))}
      </div>

      <p className={styles.hint}>
        {project.links.map((link) => (
          <span key={link.href}>
            <Ext href={link.href}>{link.label} ↗</Ext> ·{' '}
          </span>
        ))}
        <Link className={styles.ext} href={`/projects/${project.slug}`}>
          full case study →
        </Link>{' '}
        · <Cmd cmd={`open ${project.slug}`}>open {project.slug}</Cmd>
      </p>
      <p className={styles.hint}>
        <span className={styles.faint}>{project.scopeNote}</span>
      </p>
    </div>
  );
}

function GitHubStatusPanel() {
  const [data, setData] = useState<GitHubSnapshot | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github', { cache: 'no-store', signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<GitHubSnapshot>) : null))
      .then((json) => {
        if (json) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  if (loading && !data) {
    return <p className={styles.p}>syncing with github.com/mueezahmed455…</p>;
  }

  const repos = data?.repos ?? buildCatalogRepositories();
  const mode = data?.mode ?? 'fallback';
  const publicCount = repos.filter((r) => r.visibility === 'public').length;
  const privateCount = repos.length - publicCount;

  return (
    <div>
      <p className={styles.p}>
        <span className={mode === 'live' ? styles.acc : styles.dim}>
          {mode === 'live' ? '● connected live' : '○ catalog snapshot'}
        </span>{' '}
        <span className={styles.dim}>
          · {publicCount} public · {privateCount} private (code staged) ·{' '}
        </span>
        <Ext href="https://github.com/mueezahmed455">github.com/mueezahmed455 ↗</Ext>
      </p>
      <div className={styles.rows}>
        {repos.map((repo) => (
          <div className={styles.row} key={repo.slug}>
            <span className={styles.rowHead}>
              {repo.visibility === 'public' ? 'pub' : 'prv'}
            </span>
            <span className={styles.rowName}>
              {repo.visibility === 'public' && repo.href ? (
                <Ext href={repo.href}>{repo.name}</Ext>
              ) : (
                <span>{repo.name}</span>
              )}
            </span>
            <span className={styles.rowMeta}>{repo.primaryLanguage}</span>
            <span className={styles.rowHead}>
              {repo.visibility === 'public' ? 'public' : 'private · staged'}
            </span>
          </div>
        ))}
      </div>
      {data?.note ? (
        <p className={styles.hint}>
          <span className={styles.faint}>{data.note}</span>
        </p>
      ) : null}
    </div>
  );
}

export function TerminalShell() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>(() => [
    {
      id: 0,
      cmd: '',
      output: (
        <div>
          <p className={styles.p}>
            <span className={styles.dim}>Last login: today on web</span>
          </p>
          <p className={styles.p}>
            <span className={styles.dim}>tip:</span> type <Cmd cmd="help">help</Cmd>
            , run <Cmd cmd="github">github</Cmd> for live repository sync, press{' '}
            <kbd className={styles.kbd}>tab</kbd> to complete, or click any underlined command.
          </p>
        </div>
      ),
    },
    { id: 1, cmd: 'neofetch', output: neofetchOutput() },
    { id: 2, cmd: 'projects live', output: projectsOutput('live') },
  ]);
  const [input, setInput] = useState('');
  const [theme, setTheme] = useState<'dark' | 'paper'>('dark');
  const [clock, setClock] = useState('--:-- utc');
  const [toast, setToast] = useState('');
  const [activeWin, setActiveWin] = useState<'home' | 'projects' | 'repos' | 'help'>(
    'home'
  );

  const idRef = useRef(3);
  const historyRef = useRef<string[]>([]);
  const historyIndex = useRef<number | null>(null);
  const startedRef = useRef<number>(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number>(0);

  useEffect(() => {
    startedRef.current = Date.now();
    const tick = () => {
      const now = new Date();
      setClock(
        `${String(now.getUTCHours()).padStart(2, '0')}:${String(
          now.getUTCMinutes()
        ).padStart(2, '0')} utc`
      );
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const node = screenRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [lines]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 1900);
  }, []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`copied · ${text}`);
      } catch {
        showToast('copy failed, select the text instead');
      }
    },
    [showToast]
  );

  const push = useCallback((cmd: string, output: ReactNode) => {
    idRef.current += 1;
    setLines((prev) => [...prev, { id: idRef.current, cmd, output }]);
  }, []);

  const reposOutput = () => <GitHubStatusPanel />;

  const aboutOutput = () => (
    <div>
      <p className={styles.p}>{profile.summary}</p>
      <Meta
        rows={[
          ['now', profile.currentFocus],
          ['based', `${profile.location} · remote`],
          [
            'study',
            `${profile.education.degree}, ${profile.education.institution} (${profile.education.period})`,
          ],
          [
            'recognition',
            profile.recognition
              .map((item) => `${item.title} — ${item.context}`)
              .join(' · '),
          ],
          ['contact', <Cmd cmd="contact" key="contact">contact</Cmd>],
        ]}
      />
      <p className={styles.hint}>
        {profile.recognitionNote}
      </p>
    </div>
  );

  const contactOutput = () => (
    <div>
      <p className={styles.p}>
        Email is the most reliable channel. No form, no simulated delivery.
      </p>
      <Meta
        rows={[
          [
            'email',
            <span key="email">
              <a className={styles.ext} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>{' '}
              · <Cmd cmd="copyemail">copy</Cmd>
            </span>,
          ],
          [
            'phone',
            <Ext href={`tel:${profile.phone.replace(/\s+/g, '')}`} key="phone">
              {profile.phone}
            </Ext>,
          ],
          [
            'github',
            <Ext href={profile.links.github} key="github">
              github.com/mueezahmed455
            </Ext>,
          ],
          [
            'linkedin',
            <Ext href={profile.links.linkedin} key="linkedin">
              linkedin.com/in/mueezahmed1
            </Ext>,
          ],
          [
            'cv',
            <Cmd cmd="cv" key="cv">
              /cv — printable resume
            </Cmd>,
          ],
          ['status', 'Open to founding roles, 2027 placements and design-partner pilots.'],
        ]}
      />
    </div>
  );

  const historyOutput = () => {
    const items = historyRef.current;
    if (!items.length) {
      return <p className={styles.p}>No commands yet this session.</p>;
    }
    return (
      <div className={styles.rows}>
        {items.map((item, index) => (
          <div className={styles.row} key={`${item}-${index}`}>
            <span className={styles.rowHead}>{String(index + 1).padStart(3, '0')}</span>
            <span className={styles.rowMeta} style={{ gridColumn: '2 / -1' }}>
              {item}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const themeOutput = (arg: string) => {
    const next = arg === 'light' || arg === 'paper' ? 'paper' : arg === 'dark' ? 'dark' : theme === 'dark' ? 'paper' : 'dark';
    setTheme(next);
    return (
      <span>
        theme: <span className={styles.acc}>{next}</span>{' '}
        <span className={styles.dim}>
          {next === 'paper' ? '— warm paper, easier in daylight' : '— the default obsidian'}
        </span>
      </span>
    );
  };

  const stackOutput = () => (
    <div>
      {skillGroups.map((group) => (
        <div key={group.id}>
          <p className={styles.h3}>{group.title}</p>
          <p className={styles.p}>{group.items.join(' · ')}</p>
        </div>
      ))}
      <p className={styles.hint}>
        Grouped by where the tool is used, not by invented proficiency.
      </p>
    </div>
  );

  const experienceOutput = () => (
    <div>
      {experience.map((entry) => (
        <div key={entry.id} style={{ marginBottom: '16px' }}>
          <p className={styles.h2}>{entry.organization}</p>
          <p className={styles.badgeRow}>
            <span className={styles.dim}>
              {entry.role} · {entry.period} · {entry.kind}
            </span>
          </p>
          <p className={styles.p}>{entry.summary}</p>
          <ul className={styles.bullets}>
            {entry.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className={styles.hint}>
            {entry.slugs.map((slug, index) => {
              const project = findProject(slug);
              if (!project) return null;
              return (
                <span key={slug}>
                  {index ? ' · ' : 'case studies: '}
                  <Cmd cmd={`project ${slug}`}>{project.name}</Cmd>
                </span>
              );
            })}
          </p>
        </div>
      ))}
    </div>
  );

  const catalogReposOutput = () => {
    const items = buildCatalogRepositories();
    const pub = items.filter((repo) => repo.visibility === 'public').length;
    const prv = items.length - pub;
    return (
      <div>
        <p className={styles.p}>
          <span className={styles.dim}>
            {items.length} repositories indexed · {pub} public · {prv} private (code staged)
          </span>
        </p>
        <div className={styles.rows}>
          {items.map((repo) => (
            <div className={styles.row} key={repo.slug}>
              <span className={styles.rowHead}>
                {repo.visibility === 'public' ? 'pub' : 'prv'}
              </span>
              <span className={styles.rowName}>
                {repo.visibility === 'public' && repo.href ? (
                  <Ext href={repo.href}>{repo.name}</Ext>
                ) : (
                  <span>{repo.name}</span>
                )}
              </span>
              <span className={styles.rowMeta}>{repo.primaryLanguage}</span>
              <span className={styles.rowHead}>
                {repo.visibility === 'public' ? 'public' : 'private · staged'}
              </span>
            </div>
          ))}
        </div>
        <p className={styles.hint}>
          <Ext href={profile.links.github}>github.com/mueezahmed455 ↗</Ext> ·{' '}
          <Cmd cmd="github">github</Cmd> to sync live API status
        </p>
      </div>
    );
  };

  const treeOutput = () => {
    const shown = profile.projects.slice(0, 10);
    const remaining = profile.projects.length - shown.length;
    return (
      <pre className={styles.p} style={{ whiteSpace: 'pre-wrap' }}>
        {`~
├── about.txt
├── cv -> /cv
├── contact
├── projects/
${shown
  .map(
    (project, index) =>
      `│   ${index === shown.length - 1 ? '└──' : '├──'} ${project.slug}/README.md`
  )
  .join('\n')}${remaining > 0 ? `\n│   └── … ${remaining} more` : ''}
├── repos/ -> github.com/mueezahmed455
└── .secrets`}
        {'\n'}
      </pre>
    );
  };

  const lsOutput = (args: string[]) => {
    const all = args.includes('-a') || args.includes('-la');
    return (
      <p className={styles.p}>
        about.txt &nbsp; cv -&gt; /cv &nbsp; contact &nbsp; projects/ &nbsp; repos/
        {all ? (
          <>
            {' '}
            &nbsp; <span className={styles.faint}>.secrets</span>
          </>
        ) : null}
        {!all && (
          <span className={styles.faint}> &nbsp;(try ls -a)</span>
        )}
      </p>
    );
  };

  const catOutput = (target: string) => {
    const key = target.toLowerCase().replace(/^~\//, '');
    if (!key) return <span className={styles.err}>cat: missing file operand</span>;
    if (key === 'about.txt' || key === 'about') return aboutOutput();
    if (key === 'contact') return contactOutput();
    if (key === 'cv' || key === 'cv.pdf') {
      return (
        <p className={styles.p}>
          CV lives at <Link className={styles.ext} href="/cv">/cv</Link> — the same
          experience data, formatted for print.
        </p>
      );
    }
    if (key === '.secrets') {
      return (
        <span>
          <span className={styles.err}>cat: .secrets: Permission denied</span>
          <br />
          <span className={styles.dim}>nice try. the real secrets live in a password manager.</span>
        </span>
      );
    }
    const slug = key.replace(/^projects\//, '').replace(/\/readme\.md$/, '');
    const project = findProject(slug);
    if (project) return projectOutput(project);
    return (
      <span className={styles.err}>
        cat: {target}: No such file or directory
      </span>
    );
  };

  const openOutput = (target: string) => {
    const key = target.toLowerCase().replace(/\/+$/, '');
    if (!key) return <span className={styles.err}>open: missing target</span>;
    const project = findProject(key);
    if (project) {
      const href = project.links[0]?.href ?? `/projects/${project.slug}`;
      if (href.startsWith('http')) {
        window.open(href, '_blank', 'noopener,noreferrer');
        return (
          <span>
            ↗ opening <span className={styles.blue}>{href}</span>
          </span>
        );
      }
      router.push(href);
      return <span>→ {href}</span>;
    }
    const map: Record<string, string> = {
      github: profile.links.github,
      linkedin: profile.links.linkedin,
      cv: '/cv',
      email: `mailto:${profile.email}`,
      home: '/',
      site: '/',
    };
    const href = map[key];
    if (!href) {
      return (
        <span className={styles.err}>
          open: unknown target “{target}”. Try a project slug, github, linkedin, cv or
          email.
        </span>
      );
    }
    if (href.startsWith('http') || href.startsWith('mailto:')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return (
        <span>
          ↗ opening <span className={styles.blue}>{href}</span>
        </span>
      );
    }
    router.push(href);
    return <span>→ {href}</span>;
  };

  const usageOf = (name: string) => {
    const spec = COMMANDS.find((command) => command.name === name);
    if (!spec) return null;
    return (
      <div>
        <p className={styles.h2}>{spec.usage ?? spec.name}</p>
        <p className={styles.p}>{spec.desc}</p>
        <p className={styles.hint}>
          <kbd className={styles.kbd}>tab</kbd> completes ·{' '}
          <kbd className={styles.kbd}>↑</kbd>{' '}
          <kbd className={styles.kbd}>↓</kbd> history ·{' '}
          <kbd className={styles.kbd}>ctrl</kbd> <kbd className={styles.kbd}>l</kbd>{' '}
          clears
        </p>
      </div>
    );
  };

  const helpOutput = () => (
    <div>
      <p className={styles.p}>
        <span className={styles.dim}>
          This shell is the short version of the portfolio. Everything it reads is
          the same typed content the rest of the site uses.
        </span>
      </p>
      {COMMANDS.map((command) => (
        <div className={styles.helpRow} key={command.name}>
          <span className={styles.helpCmd}>
            <Cmd cmd={command.usage ? `${command.name} ` : command.name}>
              {command.usage ?? command.name}
            </Cmd>
          </span>
          <span className={styles.dim}>{command.desc}</span>
        </div>
      ))}
      <p className={styles.hint}>
        <kbd className={styles.kbd}>tab</kbd> completes ·{' '}
        <kbd className={styles.kbd}>↑</kbd>{' '}
        <kbd className={styles.kbd}>↓</kbd> history ·{' '}
        <kbd className={styles.kbd}>ctrl</kbd> <kbd className={styles.kbd}>l</kbd>{' '}
        clears · anything with a dotted underline runs
      </p>
    </div>
  );

  const notFoundOutput = (word: string) => {
    const project = findProject(word);
    if (project) {
      return (
        <span>
          <span className={styles.err}>mo-sh: command not found: {word}</span>
          <br />
          <span className={styles.dim}>did you mean</span>{' '}
          <Cmd cmd={`project ${project.slug}`}>project {project.slug}</Cmd>
          <span className={styles.dim}>?</span>
        </span>
      );
    }
    let best: string | null = null;
    let bestDistance = word.length > 4 ? 3 : 2;
    COMMANDS.forEach((command) => {
      const distance = levenshtein(word.toLowerCase(), command.name);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = command.name;
      }
    });
    return (
      <span>
        <span className={styles.err}>mo-sh: command not found: {word}</span>
        <br />
        <span className={styles.dim}>
          {best ? 'did you mean ' : 'try '}
        </span>
        <Cmd cmd={best ?? 'help'}>{best ?? 'help'}</Cmd>
        <span className={styles.dim}>?</span>
      </span>
    );
  };

  const COMMANDS: Array<{
    name: string;
    usage?: string;
    desc: string;
    run?: (args: string[]) => ReactNode;
  }> = [
    { name: 'help', desc: 'list what this shell can do', run: () => helpOutput() },
    { name: 'about', desc: 'who this is, in plain text', run: () => aboutOutput() },
    {
      name: 'neofetch',
      desc: 'host, focus and stack at a glance',
      run: () => neofetchOutput(),
    },
    {
      name: 'status',
      desc: 'live reachability of the services behind this site',
      run: () => <ServiceStatusPanel />,
    },
    {
      name: 'github',
      desc: 'live GitHub API sync for public & private staged repos',
      run: () => reposOutput(),
    },
    {
      name: 'projects',
      usage: 'projects [live|discipline]',
      desc: 'every system, with its real status',
      run: (args) => projectsOutput(args[0]),
    },
    {
      name: 'project',
      usage: 'project <slug>',
      desc: 'one case study: problem, architecture, trade-off, ADR',
      run: (args) => {
        if (!args.length) return projectsOutput();
        const project = findProject(args.join(' '));
        return project ? (
          projectOutput(project)
        ) : (
          <span className={styles.err}>
            project: unknown system “{args.join(' ')}”. Try{' '}
            <Cmd cmd="projects">projects</Cmd>.
          </span>
        );
      },
    },
    {
      name: 'repos',
      desc: 'public & private staged GitHub repositories',
      run: () => catalogReposOutput(),
    },
    {
      name: 'experience',
      desc: 'roles, periods and evidence',
      run: () => experienceOutput(),
    },
    {
      name: 'stack',
      desc: 'tools grouped by where they are used',
      run: () => stackOutput(),
    },
    { name: 'contact', desc: 'email, phone, socials, CV', run: () => contactOutput() },
    {
      name: 'open',
      usage: 'open <project|github|cv>',
      desc: 'open a live system or profile link',
      run: (args) => openOutput(args[0] ?? ''),
    },
    { name: 'cv', desc: 'the printable CV route', run: () => openOutput('cv') },
    { name: 'ls', desc: 'list this home directory', run: (args) => lsOutput(args) },
    {
      name: 'cat',
      usage: 'cat <file>',
      desc: 'read about.txt, contact, cv or a project',
      run: (args) => catOutput(args[0] ?? ''),
    },
    { name: 'tree', desc: 'the portfolio as a tree', run: () => treeOutput() },
    {
      name: 'theme',
      usage: 'theme [dark|light]',
      desc: 'switch the shell palette',
      run: (args) => themeOutput(args[0] ?? ''),
    },
    { name: 'history', desc: 'commands from this session', run: () => historyOutput() },
    {
      name: 'man',
      usage: 'man <command>',
      desc: 'what a command does',
      run: (args) => {
        const page = usageOf(args[0] ?? '');
        return page ?? <span className={styles.err}>man: no manual entry for {args[0] ?? ''}</span>;
      },
    },
    {
      name: 'date',
      desc: 'current UTC time',
      run: () => <span>{utcNow()}</span>,
    },
    {
      name: 'uptime',
      desc: 'how long this session has been open',
      run: () => {
        const seconds = secondsSince(startedRef.current);
        const minutes = Math.floor(seconds / 60);
        return (
          <span>
            up {minutes ? `${minutes}m ${String(seconds % 60).padStart(2, '0')}s` : `${seconds}s`}
            <span className={styles.dim}>
              {' '}· a browser session, not a VPS
            </span>
          </span>
        );
      },
    },
    {
      name: 'whoami',
      desc: 'prints the current identity',
      run: () => (
        <span>
          guest <span className={styles.dim}>— you are reading a portfolio built by {profile.name}.</span>
        </span>
      ),
    },
    { name: 'clear', desc: 'clear the screen', run: () => null },
  ];

  const visibleCommands = COMMANDS;

  const run = (raw: string) => {
    const line = raw.trim();
      if (!line) return;
      const history = historyRef.current;
      if (history[history.length - 1] !== line) history.push(line);
      historyIndex.current = null;

      const tokens = tokenize(line);
      const name = (tokens[0] ?? '').toLowerCase();

      if (name === 'clear' || name === 'cls') {
        setLines([]);
        setActiveWin('home');
        return;
      }
      if (name === 'copyemail') {
        void copy(profile.email);
        return;
      }
      if (name === 'sudo') {
        push(
          line,
          <span className={styles.err}>
            guest is not in the sudoers file. This incident has been logged to
            /dev/null.
          </span>
        );
        return;
      }
      if (name === 'exit') {
        push(
          line,
          <span className={styles.dim}>
            there is no exit — try closing the tab, or `cv`.
          </span>
        );
        return;
      }

      const spec = COMMANDS.find(
        (command) => command.name === name || (name === 'cls' && command.name === 'clear')
      );
      let output: ReactNode;
      try {
        output = spec ? (spec.run?.(tokens.slice(1)) ?? null) : notFoundOutput(tokens[0] ?? '');
      } catch (error) {
        output = (
          <span className={styles.err}>
            mo-sh: {name}: {error instanceof Error ? error.message : 'command failed'}
          </span>
        );
      }

      if (name === 'neofetch') setActiveWin('home');
      if (name === 'projects' || name === 'project') setActiveWin('projects');
      if (name === 'repos') setActiveWin('repos');
      if (name === 'help') setActiveWin('help');

      push(line, output);
      window.requestAnimationFrame(() => {
        if (window.matchMedia('(pointer: fine)').matches) {
          inputRef.current?.focus({ preventScroll: true });
        }
      });
  };

  const completionsFor = (first: string) => {
    switch (first) {
      case 'project':
        return profile.projects.map((project) => project.slug);
      case 'open':
        return [
          ...profile.projects.map((project) => project.slug),
          'github',
          'linkedin',
          'cv',
          'email',
        ];
      case 'cat':
        return [
          'about.txt',
          'contact',
          'cv',
          ...profile.projects.map((project) => `projects/${project.slug}`),
        ];
      case 'theme':
        return ['dark', 'light'];
      default:
        return [];
    }
  };

  const complete = () => {
    const raw = input;
    if (!raw.trim()) return;
    const hasSpace = raw.includes(' ');
    let options: string[];
    let prefixText: string;
    if (!hasSpace) {
      options = visibleCommands.map((command) => command.name);
      prefixText = '';
    } else {
      const first = raw.trimStart().split(/\s+/)[0].toLowerCase();
      options = completionsFor(first);
      prefixText = raw.endsWith(' ') ? raw : raw.slice(0, raw.lastIndexOf(' ') + 1);
    }
    const fragment = hasSpace
      ? raw.endsWith(' ')
        ? ''
        : raw.slice(raw.lastIndexOf(' ') + 1)
      : raw;
    const matches = options.filter((option) =>
      option.toLowerCase().startsWith(fragment.toLowerCase())
    );
    if (!matches.length) return;
    if (matches.length === 1) {
      setInput(`${prefixText}${matches[0]} `);
      return;
    }
    let common = matches[0];
    matches.forEach((option) => {
      while (common && !option.startsWith(common)) common = common.slice(0, -1);
    });
    setInput(`${prefixText}${common}`);
    push(input, (
      <p className={styles.p}>
        {matches.map((option) => (
          <span key={option} className={styles.dim}>
            {option}&nbsp;&nbsp;
          </span>
        ))}
      </p>
    ));
  };

  const submit = () => {
    const value = input;
    setInput('');
    run(value);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    const key = event.key;
    const ctrl = event.ctrlKey && !event.altKey && !event.metaKey;
    if (key === 'Enter') {
      event.preventDefault();
      submit();
    } else if (key === 'Tab') {
      event.preventDefault();
      complete();
    } else if (key === 'ArrowUp') {
      event.preventDefault();
      const history = historyRef.current;
      if (!history.length) return;
      const next =
        historyIndex.current === null
          ? history.length - 1
          : Math.max(0, historyIndex.current - 1);
      historyIndex.current = next;
      setInput(history[next]);
    } else if (key === 'ArrowDown') {
      event.preventDefault();
      const history = historyRef.current;
      if (historyIndex.current === null) return;
      const next = historyIndex.current + 1;
      if (next >= history.length) {
        historyIndex.current = null;
        setInput('');
      } else {
        historyIndex.current = next;
        setInput(history[next]);
      }
    } else if (ctrl && (key === 'l' || key === 'L')) {
      event.preventDefault();
      setLines([]);
      setActiveWin('home');
    } else if (ctrl && (key === 'c' || key === 'C')) {
      if (!input) return;
      event.preventDefault();
      setInput('');
      push(input, <span className={styles.dim}>^C</span>);
    } else if (ctrl && (key === 'u' || key === 'U')) {
      event.preventDefault();
      setInput('');
    } else if (key === 'Escape') {
      event.preventDefault();
      setInput('');
    }
  };

  const jump = (window: 'home' | 'projects' | 'repos' | 'help') => {
    const command = {
      home: 'neofetch',
      projects: 'projects',
      repos: 'repos',
      help: 'help',
    }[window];
    run(command);
  };

  return (
    <div className={styles.term} data-theme={theme} id="shell">
      <div className={styles.window}>
        <div className={styles.titlebar}>
          <div className={styles.titleLeft}>
            <span className={styles.titleText}>
              <span>
                {ALIAS}@{hostname(profile.siteUrl)}
              </span>
              <span className={styles.titleDim}>— mo-sh</span>
            </span>
          </div>
          <button
            type="button"
            className={styles.themeBtn}
            onClick={() => setTheme((current) => (current === 'dark' ? 'paper' : 'dark'))}
            aria-label="Switch shell theme"
            title="Switch shell theme"
          >
            ◐
          </button>
        </div>

        <div
          className={styles.screen}
          ref={screenRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          onClick={(event) => {
            const target = event.target as HTMLElement;
            if (target.closest('a, button, input')) return;
            if (window.getSelection()?.toString()) return;
            inputRef.current?.focus({ preventScroll: true });
          }}
        >
          <RunContext.Provider value={run}>
            {lines.map((line) => (
              <div className={styles.block} key={line.id}>
                {line.cmd ? (
                  <div className={styles.cmdline}>
                    <span className={styles.ps1}>
                      {ALIAS} <span className={styles.ps1Dim}>@ portfolio</span>{' '}
                      <span className={styles.ps1Dim}>~</span> ❯
                    </span>
                    <span>{line.cmd}</span>
                  </div>
                ) : null}
                <div className={styles.out}>{line.output}</div>
              </div>
            ))}
          </RunContext.Provider>
          <noscript>
            <div className={styles.noscript}>
              <p>mo-sh needs JavaScript. The short version:</p>
              <ul>
                <li>
                  <Link href="/projects">Case studies — every shipped system</Link>
                </li>
                <li>
                  <Link href="/experience">Experience — roles and evidence</Link>
                </li>
                <li>
                  <a href={profile.links.github}>GitHub — public source</a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`}>Email — {profile.email}</a>
                </li>
              </ul>
            </div>
          </noscript>
        </div>

        <RunContext.Provider value={run}>
          <form
            className={styles.promptbar}
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
            autoComplete="off"
          >
            <div className={styles.chips} aria-label="Quick commands">
              {['help', 'github', 'status', 'projects', 'repos', 'experience', 'stack', 'contact', 'theme'].map(
                (command) => (
                  <button
                    type="button"
                    className={styles.chip}
                    key={command}
                    onClick={() => run(command)}
                  >
                    {command}
                  </button>
                )
              )}
            </div>
            <label className={styles.promptLine}>
              <span className={styles.ps1}>
                {ALIAS} <span className={styles.ps1Dim}>@ portfolio</span>{' '}
                <span className={styles.ps1Dim}>~</span> ❯
              </span>
              <input
                ref={inputRef}
                className={styles.promptInput}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="type help, or press tab"
                aria-label="Command"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="go"
              />
            </label>
          </form>
        </RunContext.Provider>

        <div className={styles.statusbar}>
          <span>{ALIAS}</span>
          <nav className={styles.wins} aria-label="Sections">
            {(
              [
                ['home', '0:~'],
                ['projects', '1:projects'],
                ['repos', '2:repos'],
                ['help', '3:help'],
              ] as const
            ).map(([key, label]) => (
              <button
                type="button"
                className={styles.winLink}
                key={key}
                aria-current={activeWin === key ? 'true' : undefined}
                onClick={() => jump(key)}
              >
                {label}
              </button>
            ))}
          </nav>
          <span className={styles.sbRight}>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              ⎇ github
            </a>
            <span>{clock}</span>
          </span>
        </div>
      </div>

      <div
        className={`${styles.toast} ${toast ? styles.toastShow : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </div>
  );
}

function neofetchOutput() {
  return (
    <div className={styles.nf}>
      <pre className={styles.logo} aria-hidden="true">
        {LOGO}
      </pre>
      <div>
        <p className={styles.nfTitle}>
          <span className={styles.acc}>{ALIAS}</span>
          <span className={styles.dim}>@</span>
          <span className={styles.acc}>{hostname(profile.siteUrl)}</span>
        </p>
        <hr className={styles.rule} />
        <Meta
          rows={[
            ['host', 'portfolio — typed content, one source of truth'],
            ['about', profile.headline],
            ['focus', profile.currentFocus],
            [
              'projects',
              <span key="projects">
                {profile.projects.length} systems · {LIVE_PROJECTS} live ·{' '}
                <Cmd cmd="projects">list them</Cmd>
              </span>,
            ],
            [
              'repos',
              <span key="repos">
                {publicRepositories.length} public ·{' '}
                <Cmd cmd="repos">repos</Cmd>
              </span>,
            ],
            ['stack', 'typescript · rust · postgresql · next.js'],
            ['roles', 'open to founding roles, 2027 placements & pilots'],
            ['shell', 'mo-sh 1.0 · runs in your browser'],
          ]}
        />
        <div className={styles.swatches} aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

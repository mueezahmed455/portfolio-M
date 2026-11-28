import Link from 'next/link';
import { FolderGit2, Linkedin, Mail, FileText, TerminalSquare } from 'lucide-react';
import { profile } from '@/content/profile';

const DOCK = [
  { label: 'GitHub', href: profile.links.github, Icon: FolderGit2, external: true },
  { label: 'LinkedIn', href: profile.links.linkedin, Icon: Linkedin, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: 'Experience', href: '/experience', Icon: FileText, external: false },
  { label: 'CV', href: '/cv', Icon: TerminalSquare, external: false },
];

export function SiteFooter() {
  return (
    <footer className="print-hide relative pb-28 pt-10">
      <div className="shell flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-zinc-500">
        <span>
          © {new Date().getFullYear()} {profile.name} — Golden Gate desktop
        </span>
        <span className="flex gap-4">
          <Link href="/llms.txt" className="transition-colors hover:text-zinc-200">
            llms.txt
          </Link>
          <Link href="/projects" className="transition-colors hover:text-zinc-200">
            All systems
          </Link>
          <span>Next.js · no simulated claims</span>
        </span>
      </div>

      {/* macOS dock */}
      <nav
        aria-label="Quick links dock"
        className="mac-dock fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-end gap-1.5 rounded-2xl px-3 py-2"
      >
        <Link
          href="/"
          aria-label={`${profile.name} — home`}
          className="mac-dock-icon group flex flex-col items-center gap-1"
        >
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-b from-zinc-100 to-zinc-400 font-display text-lg font-bold text-obsidian shadow-lg">
            M
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-400 group-hover:text-white">
            Finder
          </span>
        </Link>
        <span aria-hidden="true" className="mx-1 h-10 w-px bg-white/15" />
        {DOCK.map(({ label, href, Icon, external }) =>
          external ? (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="mac-dock-icon group flex flex-col items-center gap-1"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/[0.07] text-zinc-200 shadow-lg backdrop-blur-xl transition-colors group-hover:border-signal/40 group-hover:text-signal">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-500 group-hover:text-white">
                {label}
              </span>
            </a>
          ) : (
            <Link
              key={label}
              href={href}
              aria-label={label}
              className="mac-dock-icon group flex flex-col items-center gap-1"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/[0.07] text-zinc-200 shadow-lg backdrop-blur-xl transition-colors group-hover:border-signal/40 group-hover:text-signal">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-500 group-hover:text-white">
                {label}
              </span>
            </Link>
          )
        )}
      </nav>
    </footer>
  );
}

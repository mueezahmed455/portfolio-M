import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/content/profile';

export function SiteFooter() {
  return (
    <footer className="print-hide border-t border-white/[0.08] bg-[#07080a] py-14">
      <div className="shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-6 w-6 place-items-center rounded-[4px] bg-zinc-100 font-display text-[12px] font-bold leading-none text-[#07080a]">
              M
            </span>
            <span className="font-display text-sm font-medium text-zinc-100">
              {profile.name}
            </span>
          </div>
          <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-zinc-500">
            AI infrastructure, Rust backend systems, and production software.
            Based in {profile.location}. Public source and private staged
            repositories are separated honestly.
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-600">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>

        <div>
          <p className="mono-label">Index</p>
          <ul className="mt-3 space-y-2 font-mono text-[11px] text-zinc-400">
            <li>
              <Link href="/projects" className="transition-colors hover:text-zinc-100">
                /projects — All {profile.projects.length} systems
              </Link>
            </li>
            <li>
              <Link href="/notes" className="transition-colors hover:text-zinc-100">
                /notes — Engineering notes
              </Link>
            </li>
            <li>
              <Link href="/experience" className="transition-colors hover:text-zinc-100">
                /experience — Dossier
              </Link>
            </li>
            <li>
              <Link href="/shell" className="transition-colors hover:text-zinc-100">
                /shell — Browser CLI
              </Link>
            </li>
            <li>
              <Link href="/cv" className="transition-colors hover:text-zinc-100">
                /cv — Print resume
              </Link>
            </li>
            <li>
              <Link href="/llms.txt" className="transition-colors hover:text-zinc-100">
                /llms.txt
              </Link>
            </li>
            <li>
              <a
                href="/api/github"
                className="transition-colors hover:text-zinc-100"
              >
                /api/github
              </a>
            </li>
            <li>
              <a
                href="/api/status"
                className="transition-colors hover:text-zinc-100"
              >
                /api/status
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mono-label">Direct channels</p>
          <ul className="mt-3 space-y-2 font-mono text-[11px] text-zinc-400">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-signal"
              >
                {profile.email}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
              >
                github.com/mueezahmed455
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
              >
                linkedin.com/in/mueezahmed1
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li className="text-zinc-500">{profile.phone}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import { profile } from '@/content/profile';

export function SiteFooter() {
  return (
    <footer className="print-hide border-t border-white/[0.08]">
      <div className="shell grid gap-8 py-10 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label={`${profile.name} — home`}
          >
            <span className="grid h-8 w-8 place-items-center rounded-md bg-zinc-100 font-display text-base font-bold leading-none tracking-[-0.08em] text-obsidian">
              M<span className="text-zinc-500">.</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
              {profile.name} / research & systems
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
            Thoughtful software, clear systems, and work in progress documented
            honestly.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-zinc-400 md:justify-end">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            GitHub ↗
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            LinkedIn ↗
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-signal"
          >
            Email ↗
          </a>
          <Link href="/experience" className="transition-colors hover:text-signal">
            Experience
          </Link>
          <Link href="/cv" className="transition-colors hover:text-signal">
            CV
          </Link>
          <Link href="/llms.txt" className="transition-colors hover:text-signal">
            llms.txt
          </Link>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-4 font-mono text-[10px] text-zinc-600">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js. No unsupported metrics, no simulated claims.</span>
        </div>
      </div>
    </footer>
  );
}

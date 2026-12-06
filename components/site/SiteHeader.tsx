'use client';

import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import { Wifi, BatteryMedium, Search } from 'lucide-react';
import { CommandPalette } from '@/components/interactive/CommandPalette';
import { profile } from '@/content/profile';

const NAV_LINKS = [
  { label: 'Work', href: '/#systems' },
  { label: 'Experience', href: '/experience' },
  { label: 'Case studies', href: '/projects' },
  { label: 'Research', href: '/#research' },
  { label: 'Shell', href: '/shell' },
  { label: 'CV', href: '/cv' },
];

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.closest('details')?.removeAttribute('open');
}

function useClock() {
  const [now, setNow] = useState<string>('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
    const update = () => setNow(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 20000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function SiteHeader() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const clock = useClock();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="print-hide sticky top-0 z-50">
        {/* macOS menu bar */}
        <div className="mac-menubar">
          <div className="shell flex h-11 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-4">
              <Link
                href="/"
                aria-label={`${profile.name} — home`}
                className="flex items-center gap-2"
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-zinc-100 font-display text-[13px] font-bold leading-none text-obsidian">
                  M
                </span>
                <span className="hidden font-display text-[12px] font-bold tracking-tight text-zinc-100 sm:inline">
                  Founder OS
                </span>
                <span className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-zinc-300 lg:inline">
                  Golden Gate
                </span>
              </Link>
              <nav aria-label="Primary navigation" className="hidden items-center gap-4 md:flex">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-[12.5px] font-medium text-zinc-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-300">
              <span className="hidden items-center gap-1.5 rounded-full border border-signal/25 bg-signal/[0.08] px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-signal sm:flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
                Booking 2027
              </span>
              <span className="hidden text-zinc-400 sm:inline" aria-live="off">
                {clock}
              </span>
              <span className="hidden items-center gap-2 text-zinc-400 sm:flex" aria-hidden="true">
                <Wifi className="h-3.5 w-3.5" />
                <BatteryMedium className="h-4 w-4" />
              </span>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.06] px-2 py-1 text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <Search className="h-3 w-3" />
                <span className="text-[10px]">⌘K</span>
              </button>
              <details className="group relative md:hidden">
                <summary className="flex cursor-pointer list-none items-center rounded-md border border-white/10 bg-white/[0.06] px-2 py-1 text-[11px] text-zinc-200 [&::-webkit-details-marker]:hidden">
                  Menu
                </summary>
                <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-white/15 bg-[#14141f]/95 p-2 shadow-2xl backdrop-blur-2xl">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="block rounded-md px-3 py-2 font-mono text-[11px] text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* notification-center hiring banner */}
        <div className="border-b border-white/10 bg-black/35 backdrop-blur-xl">
          <div className="shell flex items-center justify-between gap-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em]">
            <span className="truncate text-zinc-300">
              <span className="text-signal">●</span> Available Q1–Q2 2027 — pilots
              · founding roles · internships
            </span>
            <a href={`mailto:${profile.email}`} className="shrink-0 text-signal hover:text-white">
              Book intro ↗
            </a>
          </div>
        </div>
      </header>

      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
    </>
  );
}

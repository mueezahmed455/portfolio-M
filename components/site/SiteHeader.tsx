'use client';

import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import { CommandPalette } from '@/components/interactive/CommandPalette';
import { profile } from '@/content/profile';

const NAV_LINKS = [
  { label: 'Work', href: '/#systems' },
  { label: 'Experience', href: '/experience' },
  { label: 'Case studies', href: '/projects' },
  { label: 'Research', href: '/#research' },
  { label: 'CV', href: '/cv' },
];

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.closest('details')?.removeAttribute('open');
}

export function SiteHeader() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`print-hide sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-white/[0.1] bg-obsidian/90 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-white/[0.06] bg-obsidian/70 backdrop-blur-xl'
        }`}
      >
        {/* hiring strip */}
        <div className="border-b border-signal/[0.12] bg-signal/[0.06]">
          <div className="shell flex items-center justify-between gap-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em]">
            <span className="truncate text-signal">
              ● Available Q1–Q2 2027 — pilots · founding roles · internships
            </span>
            <a href={`mailto:${profile.email}`} className="shrink-0 text-zinc-300 hover:text-signal">
              Book intro ↗
            </a>
          </div>
        </div>

        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-3"
            aria-label={`${profile.name} — home`}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-signal font-display text-lg font-bold leading-none tracking-[-0.08em] text-obsidian shadow-[0_8px_24px_-8px_rgba(216,239,121,0.7)] transition-transform group-hover:-rotate-6">
              M<span className="text-obsidian/50">.</span>
            </span>
            <span className="hidden min-w-0 flex-col sm:flex">
              <span className="font-display text-[12px] font-bold uppercase tracking-[0.12em] text-zinc-100">
                {profile.name} <span className="ml-1 rounded bg-signal/15 px-1.5 py-0.5 text-[9px] text-signal">2027</span>
              </span>
              <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-zinc-500">
                Founder · AI systems · Commerce
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 md:gap-4">
            <nav
              className="hidden items-center gap-5 md:flex"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[12.5px] font-medium text-zinc-400 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`mailto:${profile.email}`}
                className="btn-founder rounded-full bg-zinc-100 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-obsidian transition-transform hover:-translate-y-0.5 hover:bg-signal"
              >
                Hire me ↗
              </a>
            </nav>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="flex items-center gap-2 rounded-md border border-white/[0.1] bg-white/[0.02] px-2.5 py-1.5 font-mono text-[10px] text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100"
            >
              <span className="text-[11px]">⌘</span>
              <span>K</span>
            </button>

            <details className="group relative md:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md border border-white/[0.1] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-300 [&::-webkit-details-marker]:hidden">
                Menu
              </summary>
              <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-white/[0.12] bg-elevated p-2 shadow-2xl">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="block rounded-md px-3 py-2 font-mono text-[11px] text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={`mailto:${profile.email}`}
                  onClick={(event) =>
                    event.currentTarget
                      .closest('details')
                      ?.removeAttribute('open')
                  }
                  className="mt-1 block rounded-md border-t border-white/[0.06] bg-signal px-3 py-2 font-mono text-[11px] font-bold text-obsidian"
                >
                  Hire me ↗
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>

      {paletteOpen && (
        <CommandPalette onClose={() => setPaletteOpen(false)} />
      )}
    </>
  );
}

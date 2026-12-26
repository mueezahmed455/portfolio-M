'use client';

import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { CommandPalette } from '@/components/interactive/CommandPalette';
import { ThemeToggle } from '@/components/site/ThemeToggle';
import { profile } from '@/content/profile';

const NAV_LINKS = [
  { label: 'Systems', href: '/#systems' },
  { label: 'Proofs', href: '/#proofs' },
  { label: 'GitHub', href: '/#github' },
  { label: 'Experience', href: '/experience' },
  { label: 'Shell', href: '/shell' },
  { label: 'CV', href: '/cv' },
];

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.closest('details')?.removeAttribute('open');
}

export function SiteHeader() {
  const [paletteOpen, setPaletteOpen] = useState(false);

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
      <header className="print-hide sticky top-0 z-50 border-b border-white/[0.08] bg-[#07080a]/90 backdrop-blur-md">
        <div className="shell flex h-14 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={`${profile.name} — home`}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="grid h-6 w-6 place-items-center rounded-[4px] bg-zinc-100 font-display text-[12px] font-bold leading-none text-[#07080a]">
              M
            </span>
            <span className="font-display text-[13.5px] font-medium tracking-[-0.02em] text-zinc-100">
              {profile.name}
            </span>
            <span className="hidden font-mono text-[10px] text-zinc-600 sm:inline">
              / systems
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-400 transition-colors hover:text-zinc-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-400 transition-colors hover:text-signal sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 rounded border border-white/[0.12] bg-[#0c0e12] px-2.5 py-1.5 font-mono text-[10px] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Search className="h-3 w-3 text-zinc-500" aria-hidden="true" />
              <span>⌘K</span>
            </button>

            <details className="relative md:hidden">
              <summary className="flex cursor-pointer list-none items-center rounded border border-white/[0.12] bg-[#0c0e12] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 [&::-webkit-details-marker]:hidden">
                Menu
              </summary>
              <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-white/[0.12] bg-[#0c0e12] p-1.5 shadow-2xl">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="block rounded px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
          </div>
        </div>
      </header>

      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
    </>
  );
}

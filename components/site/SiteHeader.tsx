'use client';

import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { CommandPalette } from '@/components/interactive/CommandPalette';
import { ThemeToggle } from '@/components/site/ThemeToggle';
import { profile } from '@/content/profile';

const NAV_LINKS = [
  { label: 'Systems', href: '/#systems' },
  { label: 'Notes', href: '/notes' },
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
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <header className="print-hide sticky top-0 z-50 border-b border-white/[0.09] bg-[#0a0a0c]/92 backdrop-blur-md">
        {/* Precision 1px Vermilion Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-transparent"
        >
          <div
            className="h-full bg-signal transition-[width] duration-75"
            style={{ width: `${scrollPct}%` }}
          />
        </div>

        <div className="shell flex h-14 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={`${profile.name} — home`}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span className="grid h-6 w-6 place-items-center rounded-[2px] bg-[#f2efe9] font-display text-[12px] font-bold leading-none text-[#0a0a0c] transition-colors group-hover:bg-signal group-hover:text-[#0a0a0c]">
              M
            </span>
            <span className="font-display text-[13.5px] font-medium tracking-[-0.025em] text-[#f2efe9]">
              {profile.name}
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-zinc-500 lg:inline-flex">
              <span className="h-1.5 w-1.5 bg-signal" />
              <span>[ 53.48°N · MANCHESTER ]</span>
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
                className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-400 transition-colors hover:text-[#f2efe9]"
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
              className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-400 transition-colors hover:text-signal sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/[0.12] bg-[#101114] px-2.5 py-1.5 font-mono text-[10px] text-zinc-300 transition-colors hover:border-signal/60 hover:text-[#f2efe9]"
            >
              <Search className="h-3 w-3 text-zinc-500" aria-hidden="true" />
              <span>⌘K</span>
            </button>

            <details className="relative md:hidden">
              <summary className="flex cursor-pointer list-none items-center rounded-[3px] border border-white/[0.12] bg-[#101114] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 [&::-webkit-details-marker]:hidden">
                Menu
              </summary>
              <div className="absolute right-0 top-full mt-2 w-48 rounded-[4px] border border-white/[0.12] bg-[#101114] p-1.5 shadow-2xl">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="block rounded-[2px] px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-300 hover:bg-white/[0.06] hover:text-[#f2efe9]"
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

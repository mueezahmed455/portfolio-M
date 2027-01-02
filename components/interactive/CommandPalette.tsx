'use client';

import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CornerDownLeft, Search } from 'lucide-react';
import { engineeringNotes } from '@/content/notes';
import { profile } from '@/content/profile';

interface CommandPaletteProps {
  onClose: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  href?: string;
  copyEmail?: boolean;
}

export function CommandPalette({ onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const actions = useMemo<PaletteAction[]>(
    () => [
      { id: 'home', label: 'Home // Systems overview', hint: '/', href: '/' },
      {
        id: 'work',
        label: 'Selected systems',
        hint: '/#systems',
        href: '/#systems',
      },
      {
        id: 'github',
        label: 'GitHub // Live repository ledger',
        hint: '/#github',
        href: '/#github',
      },
      {
        id: 'proofs',
        label: 'Proofs // Raft, benchmarks & workbench',
        hint: '/#proofs',
        href: '/#proofs',
      },
      {
        id: 'experience',
        label: 'Experience // Evidence dossier',
        hint: '/experience',
        href: '/experience',
      },
      {
        id: 'notes',
        label: 'Notes // Engineering essays & disassembly',
        hint: '/notes',
        href: '/notes',
      },
      {
        id: 'case-studies',
        label: 'Archive // All case studies',
        hint: '/projects',
        href: '/projects',
      },
      {
        id: 'shell',
        label: 'Shell // Browser CLI over the archive',
        hint: '/shell',
        href: '/shell',
      },
      { id: 'cv', label: 'CV // Printable resume', hint: '/cv', href: '/cv' },
      {
        id: 'research',
        label: 'Research note // SPECTRA-GNN',
        hint: '/#research',
        href: '/#research',
      },
      {
        id: 'contact',
        label: 'Contact // Direct email',
        hint: '/#contact',
        href: '/#contact',
      },
      ...engineeringNotes.map((note) => ({
        id: `note-${note.slug}`,
        label: `${note.code} // ${note.title}`,
        hint: 'NOTE',
        href: `/notes/${note.slug}`,
      })),
      ...profile.projects.map((project) => ({
        id: `project-${project.slug}`,
        label: `${project.code} // ${project.name}`,
        hint:
          project.repo.visibility === 'private'
            ? 'PRIVATE · STAGED'
            : 'PUBLIC',
        href: `/projects/${project.slug}`,
      })),
      {
        id: 'copy-email',
        label: `Copy email // ${profile.email}`,
        hint: 'CLIPBOARD',
        copyEmail: true,
      },
      {
        id: 'call-phone',
        label: `Call phone // ${profile.phone}`,
        hint: 'TEL',
        href: `tel:${profile.phone.replace(/\s+/g, '')}`,
      },
    ],
    []
  );

  const filtered = actions.filter((action) => {
    const haystack = `${action.label} ${action.hint}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  async function selectAction(action: PaletteAction | undefined) {
    if (!action) return;

    if (action.copyEmail) {
      try {
        await navigator.clipboard.writeText(profile.email);
        setCopiedEmail(true);
      } catch {
        window.location.href = `mailto:${profile.email}`;
        onClose();
      }
      return;
    }

    if (action.href) {
      onClose();
      router.push(action.href);
    }
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) =>
        filtered.length === 0 ? 0 : (current + 1) % filtered.length
      );
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) =>
        filtered.length === 0
          ? 0
          : (current - 1 + filtered.length) % filtered.length
      );
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      void selectAction(filtered[activeIndex]);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        className="w-full max-w-lg overflow-hidden rounded-lg border border-white/[0.14] bg-[#0c0e12] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onClose();
        }}
      >
        <h2 id="command-palette-title" className="sr-only">
          Command palette
        </h2>
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
          <Search className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to a system, GitHub ledger, or copy email…"
            aria-label="Search commands"
            className="w-full bg-transparent py-3.5 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
          />
          <kbd className="shrink-0 rounded border border-white/[0.1] px-1.5 py-0.5 font-mono text-[9px] text-zinc-500">
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-[11px] text-zinc-500">
              No matching command.
            </p>
          ) : (
            filtered.map((action, index) => (
              <button
                key={action.id}
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => void selectAction(action)}
                className={`flex w-full items-center justify-between gap-4 rounded px-3 py-2 text-left transition-colors ${
                  index === activeIndex
                    ? 'bg-white/[0.08] text-white'
                    : 'text-zinc-300 hover:bg-white/[0.04]'
                }`}
              >
                <span className="truncate font-mono text-[11px]">
                  {action.label}
                </span>
                <span className="flex shrink-0 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500">
                  {action.copyEmail && copiedEmail ? (
                    <span className="text-signal">Copied</span>
                  ) : (
                    action.hint
                  )}
                  {index === activeIndex && (
                    <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
                  )}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600">
          <span>↑ ↓ navigate · ↵ open · esc close</span>
          <span>{profile.alias} / command</span>
        </div>
      </div>
    </div>
  );
}

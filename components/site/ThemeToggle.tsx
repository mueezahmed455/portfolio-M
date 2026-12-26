'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'paper';
const STORAGE_KEY = 'portfolio-theme';
const EVENT_NAME = 'portfolio-theme-change';

function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'paper' ? 'paper' : 'dark';
}

function getServerSnapshot(): Theme {
  return 'dark';
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next: Theme = theme === 'dark' ? 'paper' : 'dark';
    if (next === 'paper') {
      document.documentElement.dataset.theme = 'paper';
    } else {
      delete document.documentElement.dataset.theme;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
    window.dispatchEvent(new Event(EVENT_NAME));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === 'dark'
          ? 'Switch to editorial paper light theme'
          : 'Switch to obsidian dark theme'
      }
      title={theme === 'dark' ? 'Paper light mode' : 'Obsidian dark mode'}
      className="inline-flex items-center gap-1.5 rounded border border-white/[0.12] bg-[#0c0e12] px-2 py-1.5 font-mono text-[10px] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
    >
      {theme === 'dark' ? (
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span className="hidden lg:inline">
        {theme === 'dark' ? 'Paper' : 'Obsidian'}
      </span>
    </button>
  );
}

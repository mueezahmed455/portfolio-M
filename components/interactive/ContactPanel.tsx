'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '@/content/profile';

export function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  return (
    <div className="panel grid gap-6 rounded-xl p-6 md:grid-cols-[1fr_auto] md:items-center md:p-7">
      <div>
        <span className="mono-label">Direct channel</span>
        <a
          href={`mailto:${profile.email}`}
          className="mt-3 block break-all font-mono text-base text-zinc-100 transition-colors hover:text-signal sm:text-lg"
        >
          {profile.email}
        </a>
        <a
          href={`tel:${profile.phone.replace(/\s+/g, '')}`}
          className="mt-1 block font-mono text-xs text-zinc-400 transition-colors hover:text-signal"
        >
          {profile.phone}
        </a>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
          No contact form that pretends to send. Copy the address or open it
          directly in your mail app — the message either reaches me or it does
          not.
        </p>
        <p className="mt-2 font-mono text-[10px] text-zinc-600">
          <span aria-live="polite">
            {copied && 'EMAIL COPIED TO CLIPBOARD'}
            {copyFailed && 'CLIPBOARD UNAVAILABLE — USE THE MAIL LINK'}
            {!copied && !copyFailed && `${profile.location} · email or direct call`}
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-2 md:min-w-[185px]">
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="inline-flex items-center justify-between gap-3 rounded-md border border-white/[0.12] bg-white/[0.03] px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-signal/50 hover:text-signal"
        >
          <span>{copied ? 'Copied' : 'Copy email'}</span>
          {copied ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center justify-between gap-3 rounded-md bg-zinc-100 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-obsidian transition-colors hover:bg-white"
        >
          Open mail app
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <div className="mt-1 flex gap-4 px-1 font-mono text-[10px] text-zinc-500">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            GitHub ↗
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  );
}

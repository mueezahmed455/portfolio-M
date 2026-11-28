'use client';

import type { ReactNode } from 'react';

export function MacTrafficLights() {
  return (
    <span aria-hidden="true" className="flex items-center gap-2">
      <span className="h-3 w-3 rounded-full bg-[#ff5f57] shadow-[inset_0_0_2px_rgba(0,0,0,0.4)] ring-1 ring-black/30" />
      <span className="h-3 w-3 rounded-full bg-[#febc2e] shadow-[inset_0_0_2px_rgba(0,0,0,0.4)] ring-1 ring-black/30" />
      <span className="h-3 w-3 rounded-full bg-[#28c840] shadow-[inset_0_0_2px_rgba(0,0,0,0.4)] ring-1 ring-black/30" />
    </span>
  );
}

export function MacWindow({
  title,
  subtitle,
  children,
  footer,
  id,
  labelledBy,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="mac-window overflow-hidden"
    >
      <div className="mac-titlebar">
        <MacTrafficLights />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 px-20">
          <span className="truncate font-mono text-[10px] tracking-[0.08em] text-zinc-300">
            {title}
          </span>
          {subtitle ? (
            <span className="hidden truncate font-mono text-[10px] text-zinc-600 sm:inline">
              — {subtitle}
            </span>
          ) : null}
        </div>
        <span
          aria-hidden="true"
          className="hidden items-center gap-1 font-mono text-[9px] text-zinc-600 sm:flex"
        >
          <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
            ⌘
          </span>
          <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
            K
          </span>
        </span>
      </div>
      <div>{children}</div>
      {footer ? <div className="mac-statusbar">{footer}</div> : null}
    </section>
  );
}

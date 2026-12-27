import type { ProjectDiscipline } from '@/content/profile';

export interface DisciplineTone {
  /** Raw hex used for CSS custom properties and diagram accents. */
  hex: string;
  /** Tailwind classes for the discipline pill. */
  chip: string;
  /** Tailwind text colour for codes and accents. */
  text: string;
}

/**
 * Swiss Obsidian & Vermilion discipline palette against matte charcoal (#0a0a0c).
 * Precision industrial vermilion (#ff4d2e) reserved for AI infrastructure and active controls.
 */
export const DISCIPLINE_TONE: Record<ProjectDiscipline, DisciplineTone> = {
  'AI infrastructure': {
    hex: '#ff4d2e',
    chip: 'border-signal/35 bg-signal/[0.08] text-signal',
    text: 'text-signal',
  },
  'Backend engineering': {
    hex: '#f2efe9',
    chip: 'border-[#f2efe9]/20 bg-[#f2efe9]/[0.05] text-[#f2efe9]',
    text: 'text-[#f2efe9]',
  },
  'Automation & commerce': {
    hex: '#c7c2b9',
    chip: 'border-white/[0.14] bg-white/[0.04] text-zinc-200',
    text: 'text-zinc-200',
  },
  'Product engineering': {
    hex: '#e7e3da',
    chip: 'border-white/[0.14] bg-white/[0.04] text-zinc-200',
    text: 'text-zinc-200',
  },
  'Security engineering': {
    hex: '#fb7185',
    chip: 'border-rose-400/30 bg-rose-400/[0.07] text-rose-300',
    text: 'text-rose-300',
  },
  'Applied research': {
    hex: '#f59e0b',
    chip: 'border-amber-400/30 bg-amber-400/[0.07] text-amber-200',
    text: 'text-amber-200',
  },
  'Embedded systems': {
    hex: '#34d399',
    chip: 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-300',
    text: 'text-emerald-300',
  },
};

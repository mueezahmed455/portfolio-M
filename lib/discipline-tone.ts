import type { ProjectDiscipline } from '@/content/profile';

export interface DisciplineTone {
  /** Raw hex used for CSS custom properties and SVG strokes. */
  hex: string;
  /** Tailwind classes for the discipline pill. */
  chip: string;
  /** Tailwind text colour for codes and accents. */
  text: string;
}

/**
 * One accent per discipline so the work index reads as a system of colours
 * rather than a wall of identical cards.
 */
export const DISCIPLINE_TONE: Record<ProjectDiscipline, DisciplineTone> = {
  'AI infrastructure': {
    hex: '#d8ef79',
    chip: 'border-signal/30 bg-signal/[0.08] text-signal',
    text: 'text-signal',
  },
  'Backend engineering': {
    hex: '#7dd3fc',
    chip: 'border-sky-400/25 bg-sky-400/[0.07] text-sky-300',
    text: 'text-sky-300',
  },
  'Automation & commerce': {
    hex: '#c4b5fd',
    chip: 'border-violet-400/25 bg-violet-400/[0.07] text-violet-300',
    text: 'text-violet-300',
  },
  'Product engineering': {
    hex: '#e4e4e7',
    chip: 'border-white/[0.12] bg-white/[0.05] text-zinc-200',
    text: 'text-zinc-200',
  },
  'Security education': {
    hex: '#fda4af',
    chip: 'border-rose-400/25 bg-rose-400/[0.07] text-rose-300',
    text: 'text-rose-300',
  },
  'Applied research': {
    hex: '#fde68a',
    chip: 'border-amber-300/25 bg-amber-300/[0.07] text-amber-200',
    text: 'text-amber-200',
  },
  'Embedded systems': {
    hex: '#6ee7b7',
    chip: 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300',
    text: 'text-emerald-300',
  },
};

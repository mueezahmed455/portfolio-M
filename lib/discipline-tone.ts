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
 * Restrained per-discipline accents mapped against the carbon #07080a ground.
 * Single phosphor signal (#d4f268) reserved for AI infrastructure and active controls.
 */
export const DISCIPLINE_TONE: Record<ProjectDiscipline, DisciplineTone> = {
  'AI infrastructure': {
    hex: '#d4f268',
    chip: 'border-signal/30 bg-signal/[0.06] text-signal',
    text: 'text-signal',
  },
  'Backend engineering': {
    hex: '#93c5fd',
    chip: 'border-blue-300/25 bg-blue-300/[0.06] text-blue-200',
    text: 'text-blue-200',
  },
  'Automation & commerce': {
    hex: '#d4d4d8',
    chip: 'border-white/[0.14] bg-white/[0.04] text-zinc-200',
    text: 'text-zinc-200',
  },
  'Product engineering': {
    hex: '#e4e4e7',
    chip: 'border-white/[0.14] bg-white/[0.04] text-zinc-200',
    text: 'text-zinc-200',
  },
  'Security engineering': {
    hex: '#fda4af',
    chip: 'border-rose-300/25 bg-rose-300/[0.06] text-rose-200',
    text: 'text-rose-200',
  },
  'Applied research': {
    hex: '#fcd34d',
    chip: 'border-amber-300/25 bg-amber-300/[0.06] text-amber-200',
    text: 'text-amber-200',
  },
  'Embedded systems': {
    hex: '#6ee7b7',
    chip: 'border-emerald-300/25 bg-emerald-300/[0.06] text-emerald-200',
    text: 'text-emerald-200',
  },
};

'use client';

import { useEffect } from 'react';
import MiamiDriveGame, { driveInput } from '@/components/three/MiamiDriveGame';
import { SnakeGame } from './games/SnakeGame';
import { DoomGame } from './games/DoomGame';
import styles from './TerminalArcade.module.css';

export type ArcadeGame = 'vice' | 'snake' | 'doom';

const GAMES: Array<{ id: ArcadeGame; label: string; blurb: string }> = [
  {
    id: 'vice',
    label: 'Vice Bay',
    blurb: 'Synthwave free drive — thread the rings in a procedural sunset city.',
  },
  {
    id: 'snake',
    label: 'Snake',
    blurb: '24×24 grid, one food cell, no wall forgiveness.',
  },
  {
    id: 'doom',
    label: 'Doom-ish',
    blurb: 'An original canvas raycaster with procedural walls and sprites.',
  },
];

export function TerminalArcade({
  game,
  onSelect,
  onClose,
}: {
  game: ArcadeGame;
  onSelect: (game: ArcadeGame) => void;
  onClose: () => void;
}) {
  const active = GAMES.find((entry) => entry.id === game) ?? GAMES[0];

  useEffect(() => {
    (document.activeElement as HTMLElement | null)?.blur?.();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      driveInput.forward = false;
      driveInput.back = false;
      driveInput.left = false;
      driveInput.right = false;
      driveInput.boost = false;
    };
  }, [onClose]);

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`Terminal arcade — ${active.label}`}
    >
      <div className={styles.panel}>
        <div className={styles.head}>
          <span className={styles.kicker}>mo-sh // arcade</span>
          <div className={styles.tabs} role="tablist" aria-label="Games">
            {GAMES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={entry.id === game}
                className={`${styles.tab} ${entry.id === game ? styles.tabActive : ''}`}
                onClick={() => onSelect(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <button type="button" className={styles.close} onClick={onClose}>
            esc ✕
          </button>
        </div>

        <div className={styles.body}>
          {game === 'vice' ? (
            <div className={styles.fill}>
              <MiamiDriveGame activeDomain="governance" />
            </div>
          ) : null}
          {game === 'snake' ? <SnakeGame /> : null}
          {game === 'doom' ? <DoomGame /> : null}
        </div>

        <div className={styles.foot}>
          <span>{active.blurb}</span>
          <span className={styles.footDim}>
            esc closes · terminal keeps its session underneath
          </span>
        </div>
      </div>
    </div>
  );
}

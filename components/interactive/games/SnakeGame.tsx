'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const COLS = 24;
const ROWS = 24;
const CELL = 20;
const SIZE = COLS * CELL;
const TICK_MS = 110;

interface Point {
  x: number;
  y: number;
}

const START: Point[] = [
  { x: 11, y: 12 },
  { x: 10, y: 12 },
  { x: 9, y: 12 },
];

function samePoint(a: Point, b: Point) {
  return a.x === b.x && a.y === b.y;
}

function placeFood(snake: Point[]): Point {
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const point = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    if (!snake.some((segment) => samePoint(segment, point))) return point;
  }
  return { x: 1, y: 1 };
}

function drawGrid(context: CanvasRenderingContext2D) {
  context.fillStyle = '#07090c';
  context.fillRect(0, 0, SIZE, SIZE);
  context.strokeStyle = 'rgba(255,255,255,0.035)';
  context.lineWidth = 1;
  for (let index = 1; index < COLS; index += 1) {
    context.beginPath();
    context.moveTo(index * CELL + 0.5, 0);
    context.lineTo(index * CELL + 0.5, SIZE);
    context.stroke();
    context.beginPath();
    context.moveTo(0, index * CELL + 0.5);
    context.lineTo(SIZE, index * CELL + 0.5);
    context.stroke();
  }
}

function drawCell(
  context: CanvasRenderingContext2D,
  point: Point,
  color: string,
  inset = 1
) {
  context.fillStyle = color;
  context.fillRect(
    point.x * CELL + inset,
    point.y * CELL + inset,
    CELL - inset * 2,
    CELL - inset * 2
  );
}

export function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [over, setOver] = useState(false);

  const game = useRef({
    snake: START.map((segment) => ({ ...segment })),
    direction: { x: 1, y: 0 },
    queued: { x: 1, y: 0 },
    food: { x: 17, y: 12 },
    score: 0,
    over: false,
    paused: false,
    accumulator: 0,
    best: 0,
  });

  const reset = useCallback(() => {
    const state = game.current;
    state.snake = START.map((segment) => ({ ...segment }));
    state.direction = { x: 1, y: 0 };
    state.queued = { x: 1, y: 0 };
    state.food = placeFood(state.snake);
    state.score = 0;
    state.over = false;
    state.paused = false;
    state.accumulator = 0;
    setScore(0);
    setOver(false);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let raf = 0;
    let last = performance.now();

    const step = () => {
      const state = game.current;
      state.direction = state.queued;
      const head = state.snake[0];
      const next = {
        x: head.x + state.direction.x,
        y: head.y + state.direction.y,
      };
      const hitsWall =
        next.x < 0 || next.y < 0 || next.x >= COLS || next.y >= ROWS;
      const hitsSelf = state.snake.some((segment) => samePoint(segment, next));

      if (hitsWall || hitsSelf) {
        state.over = true;
        state.best = Math.max(state.best, state.score);
        setOver(true);
        setBest(state.best);
        return;
      }

      const eats = samePoint(next, state.food);
      state.snake.unshift(next);
      if (eats) {
        state.score += 10;
        state.food = placeFood(state.snake);
        setScore(state.score);
      } else {
        state.snake.pop();
      }
    };

    const render = () => {
      const state = game.current;
      drawGrid(context);
      drawCell(context, state.food, '#ff8270', 3);
      state.snake.forEach((segment, index) => {
        const tone = index === 0 ? '#eefbb9' : '#d8ef79';
        drawCell(context, segment, tone, index === 0 ? 1 : 2);
      });
      if (state.paused && !state.over) {
        context.fillStyle = 'rgba(7,9,12,0.72)';
        context.fillRect(0, SIZE / 2 - 28, SIZE, 56);
        context.fillStyle = '#e9e7e0';
        context.font = '12px ui-monospace, monospace';
        context.textAlign = 'center';
        context.fillText('PAUSED — SPACE TO RESUME', SIZE / 2, SIZE / 2 + 4);
      }
    };

    const loop = (now: number) => {
      const state = game.current;
      const delta = Math.min(now - last, 200);
      last = now;
      if (!state.over && !state.paused) {
        state.accumulator += delta;
        while (state.accumulator >= TICK_MS) {
          state.accumulator -= TICK_MS;
          step();
          if (state.over) break;
        }
      }
      render();
      raf = requestAnimationFrame(loop);
    };

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }
      const state = game.current;
      const key = event.key;
      const map: Record<string, Point> = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
      };
      const wanted = map[key] ?? map[key.toLowerCase()];
      if (wanted) {
        event.preventDefault();
        if (wanted.x !== -state.direction.x || wanted.y !== -state.direction.y) {
          state.queued = wanted;
        }
        return;
      }
      if (key === ' ' || key === 'Spacebar') {
        event.preventDefault();
        if (state.over) {
          reset();
          return;
        }
        state.paused = !state.paused;
        return;
      }
      if (key === 'Enter' || key === 'r' || key === 'R') {
        event.preventDefault();
        if (state.over) reset();
      }
    };

    window.addEventListener('keydown', onKey);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(raf);
    };
  }, [reset]);

  const turn = (direction: Point) => {
    const state = game.current;
    if (
      state.over ||
      (direction.x === -state.direction.x && direction.y === -state.direction.y)
    ) {
      return;
    }
    state.queued = direction;
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 overflow-y-auto p-4">
      <div className="flex w-full max-w-[480px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
        <span>
          score <span className="text-signal">{score}</span>
        </span>
        <span>
          best <span className="text-zinc-200">{best}</span>
        </span>
        <span className="hidden sm:inline">arrows / wasd · space pause · r restart</span>
      </div>

      <div className="relative w-full max-w-[480px]">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          role="img"
          aria-label="Snake game board"
          className="block w-full rounded-lg border border-white/10"
        />
        {over && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-black/75 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              grid locked
            </p>
            <p className="font-display text-3xl font-semibold text-white">{score}</p>
            <button
              type="button"
              onClick={reset}
              className="rounded-full bg-signal px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-black"
            >
              run it again
            </button>
          </div>
        )}
      </div>

      <div className="grid w-full max-w-[480px] grid-cols-4 gap-2 sm:hidden">
        {[
          ['↑', { x: 0, y: -1 }],
          ['←', { x: -1, y: 0 }],
          ['↓', { x: 0, y: 1 }],
          ['→', { x: 1, y: 0 }],
        ].map(([label, direction]) => (
          <button
            key={String(label)}
            type="button"
            aria-label={`Turn ${String(label)}`}
            className="h-11 rounded-lg border border-white/15 bg-white/[0.04] font-mono text-lg text-white active:bg-white/15"
            onPointerDown={(event) => {
              event.preventDefault();
              turn(direction as Point);
            }}
          >
            {String(label)}
          </button>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const W = 320;
const H = 200;

const MAP_ROWS = [
  '1111111111111111',
  '1..............1',
  '1..11..1111..1.1',
  '1..1......1..1.1',
  '1..1..11..1..1.1',
  '1.....1....1...1',
  '1..1111..111...1',
  '1..............1',
  '1..1..1111..1..1',
  '1..1.....1..1..1',
  '1..111...1..1..1',
  '1........1.....1',
  '1..1111..1111..1',
  '1..............1',
  '1..............1',
  '1111111111111111',
];

const MAP_WIDTH = MAP_ROWS[0].length;
const MAP_HEIGHT = MAP_ROWS.length;
const ENEMY_SPAWNS = [
  { x: 7.5, y: 7.5 },
  { x: 12.5, y: 2.5 },
  { x: 3.5, y: 13.5 },
  { x: 13.5, y: 13.5 },
];

interface Enemy {
  x: number;
  y: number;
  hp: number;
  alive: boolean;
}

interface Hud {
  health: number;
  ammo: number;
  kills: number;
  over: boolean;
}

function isWall(x: number, y: number) {
  if (x < 0 || y < 0 || x >= MAP_WIDTH || y >= MAP_HEIGHT) return true;
  return MAP_ROWS[Math.floor(y)][Math.floor(x)] === '1';
}

function spawnEnemies(): Enemy[] {
  return ENEMY_SPAWNS.map((spawn) => ({ ...spawn, hp: 3, alive: true }));
}

function makeEnemySprite() {
  const canvas = document.createElement('canvas');
  canvas.width = 40;
  canvas.height = 56;
  const context = canvas.getContext('2d');
  if (!context) return canvas;

  context.fillStyle = '#5b1518';
  context.beginPath();
  context.moveTo(20, 5);
  context.lineTo(31, 17);
  context.lineTo(28, 45);
  context.lineTo(20, 52);
  context.lineTo(12, 45);
  context.lineTo(9, 17);
  context.closePath();
  context.fill();

  context.fillStyle = '#a52d2a';
  context.fillRect(14, 19, 12, 22);
  context.fillStyle = '#7c1d1f';
  context.fillRect(12, 24, 3, 14);
  context.fillRect(25, 24, 3, 14);

  context.fillStyle = '#f4c56b';
  context.fillRect(15, 18, 4, 3);
  context.fillRect(22, 18, 4, 3);
  context.fillStyle = '#170405';
  context.fillRect(16, 19, 2, 2);
  context.fillRect(23, 19, 2, 2);

  context.fillStyle = '#e8dfd0';
  for (let tooth = 0; tooth < 4; tooth += 1) {
    context.fillRect(15 + tooth * 3, 31 + (tooth % 2), 2, 3);
  }

  return canvas;
}

export function DoomGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sprite = useMemo(() => makeEnemySprite(), []);
  const keys = useRef({
    forward: false,
    back: false,
    left: false,
    right: false,
    turnLeft: false,
    turnRight: false,
  });
  const fireRef = useRef<() => void>(() => {});
  const [hud, setHud] = useState<Hud>({
    health: 100,
    ammo: 48,
    kills: 0,
    over: false,
  });

  const game = useRef({
    px: 1.5,
    py: 1.5,
    dirX: 1,
    dirY: 0,
    planeX: 0,
    planeY: 0.66,
    health: 100,
    ammo: 48,
    kills: 0,
    over: false,
    enemies: spawnEnemies(),
    muzzle: 0,
    cooldown: 0,
    lastHit: 0,
  });

  const reset = useCallback(() => {
    const state = game.current;
    state.px = 1.5;
    state.py = 1.5;
    state.dirX = 1;
    state.dirY = 0;
    state.planeX = 0;
    state.planeY = 0.66;
    state.health = 100;
    state.ammo = 48;
    state.kills = 0;
    state.over = false;
    state.enemies = spawnEnemies();
    state.muzzle = 0;
    state.cooldown = 0;
    state.lastHit = 0;
    setHud({ health: 100, ammo: 48, kills: 0, over: false });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const zBuffer = new Float32Array(W);
    let raf = 0;
    let last = performance.now();

    const sync = () => {
      const state = game.current;
      setHud({
        health: Math.max(0, Math.round(state.health)),
        ammo: state.ammo,
        kills: state.kills,
        over: state.over,
      });
    };

    const move = (dx: number, dy: number) => {
      const state = game.current;
      if (!isWall(state.px + dx, state.py)) state.px += dx;
      if (!isWall(state.px, state.py + dy)) state.py += dy;
    };

    const rotate = (angle: number) => {
      const state = game.current;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const dirX = state.dirX;
      const planeX = state.planeX;
      state.dirX = dirX * cos - state.dirY * sin;
      state.dirY = dirX * sin + state.dirY * cos;
      state.planeX = planeX * cos - state.planeY * sin;
      state.planeY = planeX * sin + state.planeY * cos;
    };

    const fire = () => {
      const state = game.current;
      if (state.over || state.cooldown > 0 || state.ammo <= 0) return;
      state.ammo -= 1;
      state.cooldown = 0.18;
      state.muzzle = 1;
      const angle = Math.atan2(state.dirY, state.dirX);
      let target: Enemy | null = null;
      let targetDistance = Infinity;

      state.enemies.forEach((enemy) => {
        if (!enemy.alive) return;
        const dx = enemy.x - state.px;
        const dy = enemy.y - state.py;
        const distance = Math.hypot(dx, dy);
        if (distance > 14 || distance >= targetDistance) return;
        let delta = Math.atan2(dy, dx) - angle;
        delta = Math.atan2(Math.sin(delta), Math.cos(delta));
        if (Math.abs(delta) < Math.max(0.07, 0.4 / distance)) {
          target = enemy;
          targetDistance = distance;
        }
      });

      if (target) {
        const hit = target as Enemy;
        hit.hp -= 1;
        if (hit.hp <= 0) {
          hit.alive = false;
          state.kills += 1;
        }
      }
      sync();
    };
    fireRef.current = fire;

    const update = (delta: number) => {
      const state = game.current;
      if (state.over) return;
      const speed = 2.1 * delta;
      const strafe = 1.7 * delta;

      if (keys.current.turnLeft) rotate(-2.1 * delta);
      if (keys.current.turnRight) rotate(2.1 * delta);
      if (keys.current.forward) move(state.dirX * speed, state.dirY * speed);
      if (keys.current.back) move(-state.dirX * speed, -state.dirY * speed);
      if (keys.current.left) move(state.dirY * strafe, -state.dirX * strafe);
      if (keys.current.right) move(-state.dirY * strafe, state.dirX * strafe);

      state.cooldown = Math.max(0, state.cooldown - delta);
      state.muzzle = Math.max(0, state.muzzle - delta * 5);

      const now = performance.now();
      state.enemies.forEach((enemy) => {
        if (!enemy.alive) return;
        const dx = state.px - enemy.x;
        const dy = state.py - enemy.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 0.7 && now - state.lastHit > 650) {
          state.lastHit = now;
          state.health -= 12;
          sync();
          if (state.health <= 0) {
            state.health = 0;
            state.over = true;
            setHud((current) => ({ ...current, health: 0, over: true }));
          }
        }
        if (distance > 0.6 && distance < 7) {
          const step = 0.5 * delta;
          const nx = enemy.x + (dx / distance) * step;
          const ny = enemy.y + (dy / distance) * step;
          if (!isWall(nx, enemy.y)) enemy.x = nx;
          if (!isWall(enemy.x, ny)) enemy.y = ny;
        }
      });
    };

    const render = () => {
      const state = game.current;

      context.fillStyle = '#08060d';
      context.fillRect(0, 0, W, H / 2);
      context.fillStyle = '#121016';
      context.fillRect(0, H / 2, W, H / 2);

      for (let x = 0; x < W; x += 1) {
        const cameraX = (2 * x) / W - 1;
        const rayX = state.dirX + state.planeX * cameraX;
        const rayY = state.dirY + state.planeY * cameraX;
        let mapX = Math.floor(state.px);
        let mapY = Math.floor(state.py);
        const deltaX = rayX === 0 ? Infinity : Math.abs(1 / rayX);
        const deltaY = rayY === 0 ? Infinity : Math.abs(1 / rayY);
        const stepX = rayX < 0 ? -1 : 1;
        const stepY = rayY < 0 ? -1 : 1;
        let sideX = rayX < 0 ? (state.px - mapX) * deltaX : (mapX + 1 - state.px) * deltaX;
        let sideY = rayY < 0 ? (state.py - mapY) * deltaY : (mapY + 1 - state.py) * deltaY;
        let side = 0;
        let hit = false;
        let steps = 0;

        while (!hit && steps < 80) {
          if (sideX < sideY) {
            sideX += deltaX;
            mapX += stepX;
            side = 0;
          } else {
            sideY += deltaY;
            mapY += stepY;
            side = 1;
          }
          if (mapX < 0 || mapY < 0 || mapX >= MAP_WIDTH || mapY >= MAP_HEIGHT) {
            hit = true;
            break;
          }
          if (MAP_ROWS[mapY][mapX] === '1') hit = true;
          steps += 1;
        }

        const perpendicular = Math.max(
          0.001,
          side === 0
            ? (mapX - state.px + (1 - stepX) / 2) / rayX
            : (mapY - state.py + (1 - stepY) / 2) / rayY
        );
        zBuffer[x] = perpendicular;
        const lineHeight = Math.floor(H / perpendicular);
        const drawStart = Math.floor(-lineHeight / 2 + H / 2);
        const drawEnd = Math.floor(lineHeight / 2 + H / 2);
        const shade = Math.max(0.22, 1 - perpendicular / 15) * (side === 1 ? 0.72 : 1);
        const check = (mapX + mapY) % 2 === 0 ? 1 : 0.86;
        const red = Math.round((side === 0 ? 66 : 48) * shade * check);
        const green = Math.round((side === 0 ? 60 : 44) * shade * check);
        const blue = Math.round((side === 0 ? 84 : 66) * shade * check);
        context.fillStyle = `rgb(${red},${green},${blue})`;
        context.fillRect(x, drawStart, 1, Math.max(1, drawEnd - drawStart));
      }

      const ordered = state.enemies
        .map((enemy) => ({
          enemy,
          distance: (enemy.x - state.px) ** 2 + (enemy.y - state.py) ** 2,
        }))
        .filter((entry) => entry.enemy.alive)
        .sort((a, b) => b.distance - a.distance);

      const inverse = 1 / (state.planeX * state.dirY - state.dirX * state.planeY);
      ordered.forEach(({ enemy }) => {
        const relX = enemy.x - state.px;
        const relY = enemy.y - state.py;
        const transformX = inverse * (state.dirY * relX - state.dirX * relY);
        const transformY = inverse * (-state.planeY * relX + state.planeX * relY);
        if (transformY <= 0.12) return;
        const screenX = Math.floor((W / 2) * (1 + transformX / transformY));
        const enemyHeight = Math.min(H * 1.5, Math.abs(H / transformY) * 0.86);
        const enemyWidth = enemyHeight * (40 / 56);
        const startX = Math.floor(screenX - enemyWidth / 2);
        const endX = Math.floor(screenX + enemyWidth / 2);
        const startY = Math.floor(H / 2 - enemyHeight / 2 + H / transformY * 0.06);
        for (let stripe = startX; stripe < endX; stripe += 1) {
          if (stripe < 0 || stripe >= W) continue;
          if (zBuffer[stripe] <= transformY) continue;
          const sourceX = Math.floor(((stripe - startX) / enemyWidth) * 40);
          context.drawImage(
            sprite,
            Math.max(0, Math.min(39, sourceX)),
            0,
            1,
            56,
            stripe,
            startY,
            1,
            enemyHeight
          );
        }
      });

      if (state.muzzle > 0) {
        context.fillStyle = `rgba(255,214,130,${state.muzzle * 0.16})`;
        context.fillRect(0, 0, W, H);
      }
    };

    const loop = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      update(delta);
      render();
      raf = requestAnimationFrame(loop);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }
      const handled = [
        'KeyW',
        'KeyS',
        'KeyA',
        'KeyD',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'Space',
        'KeyR',
        'Enter',
      ];
      if (handled.includes(event.code)) event.preventDefault();
      if (event.code === 'Space') {
        fire();
        return;
      }
      if (event.code === 'KeyR' || event.code === 'Enter') {
        if (game.current.over) reset();
        return;
      }
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.back = true;
          break;
        case 'KeyA':
          keys.current.left = true;
          break;
        case 'KeyD':
          keys.current.right = true;
          break;
        case 'ArrowLeft':
          keys.current.turnLeft = true;
          break;
        case 'ArrowRight':
          keys.current.turnRight = true;
          break;
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.back = false;
          break;
        case 'KeyA':
          keys.current.left = false;
          break;
        case 'KeyD':
          keys.current.right = false;
          break;
        case 'ArrowLeft':
          keys.current.turnLeft = false;
          break;
        case 'ArrowRight':
          keys.current.turnRight = false;
          break;
      }
    };

    const clearKeys = () => {
      keys.current.forward = false;
      keys.current.back = false;
      keys.current.left = false;
      keys.current.right = false;
      keys.current.turnLeft = false;
      keys.current.turnRight = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      cancelAnimationFrame(raf);
    };
  }, [reset, sprite]);

  const hold = (key: keyof typeof keys.current, pressed: boolean) => {
    keys.current[key] = pressed;
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-y-auto bg-black p-2 sm:p-3">
      <div className="relative w-full max-w-4xl">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          role="img"
          aria-label="Original first-person raycaster maze"
          className="block w-full rounded border border-white/10"
          style={{ imageRendering: 'pixelated', aspectRatio: '16 / 10' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              'linear-gradient(#d8ef79,#d8ef79) center/1px 100% no-repeat, linear-gradient(#d8ef79,#d8ef79) center/100% 1px no-repeat',
            opacity: 0.7,
          }}
        />
        <div className="pointer-events-none absolute inset-x-2 top-2 flex items-start justify-between font-mono text-[9px] uppercase tracking-[0.12em]">
          <div className="rounded border border-white/15 bg-black/70 px-2 py-1.5 text-zinc-300">
            <div className="text-zinc-500">E1M0 // original raycaster</div>
            <div className="mt-1 flex gap-3">
              <span>
                hp{' '}
                <span style={{ color: hud.health > 35 ? '#7fdd8f' : '#ff8270' }}>
                  {hud.health}
                </span>
              </span>
              <span>
                ammo <span className="text-signal">{hud.ammo}</span>
              </span>
              <span>
                kills <span className="text-zinc-100">{hud.kills}</span>
              </span>
            </div>
          </div>
          <span className="hidden rounded border border-white/10 bg-black/60 px-2 py-1.5 text-zinc-500 sm:block">
            wasd · arrows turn · space fire · r restart
          </span>
        </div>

        {hud.over && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff8270]">
              signal lost
            </p>
            <p className="font-display text-3xl font-semibold text-white">
              {hud.kills} / 4 cleared
            </p>
            <button
              type="button"
              onClick={reset}
              className="rounded-full bg-signal px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-black"
            >
              respawn
            </button>
          </div>
        )}
      </div>

      <div className="grid w-full max-w-4xl grid-cols-6 gap-1.5 sm:hidden">
        {[
          ['↑', 'forward'],
          ['↓', 'back'],
          ['↶', 'turnLeft'],
          ['↷', 'turnRight'],
          ['◀', 'left'],
          ['▶', 'right'],
        ].map(([label, key]) => (
          <button
            key={key}
            type="button"
            aria-label={key}
            className="h-10 rounded border border-white/15 bg-white/[0.05] font-mono text-sm text-white active:bg-white/20"
            onPointerDown={(event) => {
              event.preventDefault();
              hold(key as keyof typeof keys.current, true);
            }}
            onPointerUp={() => hold(key as keyof typeof keys.current, false)}
            onPointerLeave={() => hold(key as keyof typeof keys.current, false)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          aria-label="Fire"
          className="col-span-6 h-10 rounded border border-[#ff8270]/40 bg-[#ff8270]/15 font-mono text-[11px] uppercase tracking-[0.16em] text-[#ffd7a0] active:bg-[#ff8270]/30"
          onPointerDown={(event) => {
            event.preventDefault();
            fireRef.current();
          }}
        >
          fire
        </button>
      </div>
      <p className="max-w-4xl font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-600">
        Original raycaster — procedural walls and sprite, no Doom WAD, no id assets.
      </p>
    </div>
  );
}

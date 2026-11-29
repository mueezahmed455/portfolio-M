'use client';

/**
 * Vice Bay — from-scratch free-drive mini-game (R3F + Three).
 * Designed for reliability: no HalfFloat post stack, explicit Play gate,
 * frameloop stays on while playing, keyboard + on-screen pads.
 */

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ───────── shared mutable input / score ───────── */

const input = {
  forward: false,
  back: false,
  left: false,
  right: false,
  boost: false,
};

type HudSnap = {
  speed: number;
  score: number;
  checkpoint: number;
  lap: number;
  toast: string;
};

const hud: HudSnap = {
  speed: 0,
  score: 0,
  checkpoint: 0,
  lap: 1,
  toast: '',
};

let hudVersion = 0;
const hudSubs = new Set<() => void>();
function bumpHud() {
  hudVersion += 1;
  hudSubs.forEach((cb) => cb());
}
function subscribeHud(cb: () => void) {
  hudSubs.add(cb);
  return () => {
    hudSubs.delete(cb);
  };
}
function getHudVersion() {
  return hudVersion;
}

const CHECKPOINTS: { x: number; z: number; name: string }[] = [
  { x: -4, z: 20, name: 'BACKEND BAY' },
  { x: -4, z: -10, name: 'RUST ROW' },
  { x: -4, z: -40, name: 'KERNEL KEYS' },
  { x: -4, z: -70, name: 'SHIPYARD' },
];

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia('(prefers-reduced-motion: reduce)');
      m.addEventListener('change', onChange);
      return () => m.removeEventListener('change', onChange);
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );
}

function Road() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4, 0, -30]} receiveShadow>
        <planeGeometry args={[12, 160]} />
        <meshStandardMaterial color="#1a1f2a" roughness={0.85} metalness={0.15} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-12, -0.01, -30]} receiveShadow>
        <planeGeometry args={[8, 160]} />
        <meshStandardMaterial color="#2a1f18" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6, -0.01, -30]} receiveShadow>
        <planeGeometry args={[12, 160]} />
        <meshStandardMaterial color="#12161e" roughness={1} />
      </mesh>
      {Array.from({ length: 40 }, (_, i) => {
        const z = 40 - i * 4;
        return (
          <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[-4, 0.02, z]}>
            <planeGeometry args={[0.35, 1.6]} />
            <meshBasicMaterial color="#e8e8ea" />
          </mesh>
        );
      })}
      {[-9.8, 1.8].map((x) => (
        <mesh key={x} position={[x, 0.04, -30]}>
          <boxGeometry args={[0.12, 0.08, 160]} />
          <meshBasicMaterial color="#ff5e7a" />
        </mesh>
      ))}
    </group>
  );
}

function Buildings() {
  const blocks = useMemo(() => {
    const out: { x: number; z: number; w: number; h: number; d: number; c: string }[] = [];
    const colors = ['#1c1228', '#221833', '#141a28', '#2a1535', '#101820'];
    for (let i = 0; i < 28; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const x = side === 1 ? 10 + (i % 5) * 3.2 : -16 - (i % 4) * 3;
      const z = 45 - Math.floor(i / 2) * 7;
      out.push({
        x,
        z,
        w: 2.2 + (i % 3) * 0.8,
        h: 4 + (i % 7) * 1.6,
        d: 2.4 + (i % 2) * 1.2,
        c: colors[i % colors.length],
      });
    }
    return out;
  }, []);

  return (
    <group>
      {blocks.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]} castShadow receiveShadow>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color={b.c} roughness={0.7} metalness={0.25} />
        </mesh>
      ))}
      {[
        { x: 9, z: 20, color: '#ff5e7a' },
        { x: 9, z: -5, color: '#7df9ff' },
        { x: 9, z: -35, color: '#d8ef79' },
        { x: -15, z: 10, color: '#ff9f1c' },
      ].map((s, i) => (
        <mesh key={i} position={[s.x, 5.5, s.z]}>
          <boxGeometry args={[0.2, 1.4, 3]} />
          <meshBasicMaterial color={s.color} />
        </mesh>
      ))}
    </group>
  );
}

function SkyDome() {
  return (
    <mesh>
      <sphereGeometry args={[120, 24, 16]} />
      <meshBasicMaterial color="#0a0514" side={THREE.BackSide} depthWrite={false} />
    </mesh>
  );
}

function CheckpointRings({ activeIndex }: { activeIndex: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((_, dt) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.y += dt * (i === activeIndex % CHECKPOINTS.length ? 1.6 : 0.35);
    });
  });
  return (
    <group>
      {CHECKPOINTS.map((c, i) => {
        const active = i === activeIndex % CHECKPOINTS.length;
        return (
          <mesh
            key={c.name}
            ref={(el) => {
              refs.current[i] = el;
            }}
            position={[c.x, 1.4, c.z]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[2.2, 0.12, 12, 32]} />
            <meshBasicMaterial
              color={active ? '#d8ef79' : '#ff5e7a'}
              transparent
              opacity={active ? 1 : 0.35}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Car({ playing }: { playing: boolean }) {
  const group = useRef<THREE.Group>(null);
  const st = useRef({ x: -4, z: 38, yaw: Math.PI, speed: 0 });
  const { camera } = useThree();
  const cam = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const lastToast = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = st.current;

    if (!playing) {
      const t = performance.now() * 0.00025;
      cam.set(s.x + Math.sin(t) * 10, 3.2, s.z + Math.cos(t) * 10);
      camera.position.lerp(cam, 0.04);
      look.set(s.x, 1, s.z);
      camera.lookAt(look);
      if (group.current) {
        group.current.position.set(s.x, 0, s.z);
        group.current.rotation.y = s.yaw;
      }
      return;
    }

    const accel = input.forward ? (input.boost ? 38 : 24) : 0;
    const brake = input.back ? 30 : 0;
    s.speed += (accel - brake) * dt;
    if (!input.forward && !input.back) s.speed *= 1 - 0.9 * dt;
    s.speed = THREE.MathUtils.clamp(s.speed, -12, input.boost ? 42 : 28);

    const steer = ((input.left ? 1 : 0) - (input.right ? 1 : 0)) * (1.9 + Math.abs(s.speed) * 0.04);
    if (Math.abs(s.speed) > 0.4) s.yaw += steer * dt * Math.sign(s.speed || 1);

    s.x += Math.sin(s.yaw) * s.speed * dt;
    s.z += Math.cos(s.yaw) * s.speed * dt;
    s.x = THREE.MathUtils.clamp(s.x, -9.2, 1.2);

    if (group.current) {
      group.current.position.set(s.x, 0, s.z);
      group.current.rotation.y = s.yaw;
      group.current.rotation.z = -steer * 0.04;
    }

    const back = 7.5;
    const height = 3.1;
    cam.set(s.x - Math.sin(s.yaw) * back, height, s.z - Math.cos(s.yaw) * back);
    camera.position.lerp(cam, 1 - Math.pow(0.001, dt));
    look.set(s.x + Math.sin(s.yaw) * 6, 1.1, s.z + Math.cos(s.yaw) * 6);
    camera.lookAt(look);

    const cp = CHECKPOINTS[hud.checkpoint % CHECKPOINTS.length];
    const dx = s.x - cp.x;
    const dz = s.z - cp.z;
    if (dx * dx + dz * dz < 5.5 * 5.5 && Math.abs(s.speed) > 2) {
      hud.checkpoint += 1;
      hud.score += 100 + (input.boost ? 25 : 0);
      if (hud.checkpoint % CHECKPOINTS.length === 0) hud.lap += 1;
      hud.toast = `${cp.name} +100`;
      lastToast.current = performance.now();
      bumpHud();
    }
    if (hud.toast && performance.now() - lastToast.current > 1800) {
      hud.toast = '';
      bumpHud();
    }

    const nextSpeed = Math.round(Math.abs(s.speed) * 3.6);
    if (nextSpeed !== hud.speed) {
      hud.speed = nextSpeed;
      bumpHud();
    }
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.4, 0.45, 2.6]} />
        <meshStandardMaterial color="#ff5e7a" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.85, -0.15]} castShadow>
        <boxGeometry args={[1.2, 0.4, 1.4]} />
        <meshStandardMaterial color="#1a1020" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0.45, 0.45, 1.3]}>
        <boxGeometry args={[0.25, 0.12, 0.08]} />
        <meshBasicMaterial color="#ffe6a8" />
      </mesh>
      <mesh position={[-0.45, 0.45, 1.3]}>
        <boxGeometry args={[0.25, 0.12, 0.08]} />
        <meshBasicMaterial color="#ffe6a8" />
      </mesh>
      {[
        [0.7, 0.28, 0.85],
        [-0.7, 0.28, 0.85],
        [0.7, 0.28, -0.85],
        [-0.7, 0.28, -0.85],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.28, 0.22, 12]} />
          <meshStandardMaterial color="#0a0a0c" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#9a86ff', '#1a0b1e', 0.7]} />
      <directionalLight
        position={[-20, 28, -10]}
        intensity={1.35}
        color="#ffb36b"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 6, 20]} intensity={40} distance={40} color="#ff5e7a" />
      <pointLight position={[-4, 6, -40]} intensity={30} distance={40} color="#7df9ff" />
    </>
  );
}

function Scene({ playing }: { playing: boolean }) {
  const cp = useSyncExternalStore(subscribeHud, () => hud.checkpoint, () => 0);
  return (
    <>
      <color attach="background" args={['#0a0514']} />
      <fog attach="fog" args={['#1a0b1e', 35, 110]} />
      <SkyDome />
      <Lights />
      <Road />
      <Buildings />
      <CheckpointRings activeIndex={cp} />
      <Car playing={playing} />
    </>
  );
}

function useHud(): HudSnap {
  useSyncExternalStore(subscribeHud, getHudVersion, () => 0);
  return { ...hud };
}

function TouchPad({
  enabled,
  setKey,
}: {
  enabled: boolean;
  setKey: (k: keyof typeof input, v: boolean) => void;
}) {
  if (!enabled) return null;
  const btn = (label: string, key: keyof typeof input) => (
    <button
      key={key}
      type="button"
      aria-label={key}
      className="h-14 w-14 touch-none rounded-full border border-white/20 bg-black/70 text-lg text-white backdrop-blur active:bg-white/25"
      onPointerDown={(e) => {
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        setKey(key, true);
      }}
      onPointerUp={() => setKey(key, false)}
      onPointerCancel={() => setKey(key, false)}
    >
      {label}
    </button>
  );
  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-4 z-30 flex items-end justify-between px-4 sm:hidden">
      <div className="flex gap-2">
        {btn('◀', 'left')}
        {btn('▶', 'right')}
      </div>
      <div className="flex gap-2">
        {btn('⚡', 'boost')}
        {btn('▲', 'forward')}
        {btn('▼', 'back')}
      </div>
    </div>
  );
}

export default function ViceBayGame() {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);
  const hudSnap = useHud();

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const isTyping = (t: EventTarget | null) => {
      const el = t as HTMLElement | null;
      if (!el) return false;
      return /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || !!el.isContentEditable;
    };
    const down = (e: KeyboardEvent) => {
      if (isTyping(e.target)) return;
      const map: Record<string, keyof typeof input> = {
        KeyW: 'forward',
        ArrowUp: 'forward',
        KeyS: 'back',
        ArrowDown: 'back',
        KeyA: 'left',
        ArrowLeft: 'left',
        KeyD: 'right',
        ArrowRight: 'right',
        ShiftLeft: 'boost',
        ShiftRight: 'boost',
        Space: 'boost',
      };
      const k = map[e.code];
      if (!k) return;
      e.preventDefault();
      input[k] = true;
    };
    const up = (e: KeyboardEvent) => {
      const map: Record<string, keyof typeof input> = {
        KeyW: 'forward',
        ArrowUp: 'forward',
        KeyS: 'back',
        ArrowDown: 'back',
        KeyA: 'left',
        ArrowLeft: 'left',
        KeyD: 'right',
        ArrowRight: 'right',
        ShiftLeft: 'boost',
        ShiftRight: 'boost',
        Space: 'boost',
      };
      const k = map[e.code];
      if (!k) return;
      e.preventDefault();
      input[k] = false;
    };
    const clear = () => {
      input.forward = input.back = input.left = input.right = input.boost = false;
    };
    window.addEventListener('keydown', down, { passive: false });
    window.addEventListener('keyup', up, { passive: false });
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
      clear();
    };
  }, [playing]);

  const setKey = useCallback((k: keyof typeof input, v: boolean) => {
    input[k] = v;
  }, []);

  const start = useCallback(() => {
    setPlaying(true);
    hud.score = 0;
    hud.checkpoint = 0;
    hud.lap = 1;
    hud.speed = 0;
    hud.toast = 'GO';
    bumpHud();
    shellRef.current?.focus({ preventScroll: true });
  }, []);

  if (reduced) {
    return (
      <div className="grid h-[min(70vh,640px)] place-items-center rounded-2xl border border-white/10 bg-gradient-to-b from-[#0a0514] via-[#521a68] to-[#ff5e7a] p-8 text-center">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">Vice Bay</p>
          <p className="mt-2 text-sm text-zinc-200">Motion reduced — interactive drive disabled.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={shellRef}
      tabIndex={0}
      className="relative h-[min(70vh,640px)] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0514] outline-none focus-visible:ring-2 focus-visible:ring-[#ff5e7a]/60"
    >
      {ready ? (
        <Canvas
          dpr={[1, 1.5]}
          shadows
          camera={{ position: [-4, 3.2, 48], fov: 55, near: 0.1, far: 200 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor('#0a0514');
          }}
        >
          <Scene playing={playing} />
        </Canvas>
      ) : (
        <div className="grid h-full place-items-center font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          Booting Vice Bay…
        </div>
      )}

      {playing && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4">
          <div className="rounded-xl border border-white/10 bg-black/55 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-200 backdrop-blur">
            <div>
              SPD <span className="text-white">{hudSnap.speed}</span> km/h
            </div>
            <div className="mt-1 text-zinc-400">
              LAP {hudSnap.lap} · CP {(hudSnap.checkpoint % CHECKPOINTS.length) + 1}/{CHECKPOINTS.length}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/55 px-3 py-2 text-right font-mono text-[10px] uppercase tracking-[0.12em] text-[#d8ef79] backdrop-blur">
            SCORE {hudSnap.score}
          </div>
        </div>
      )}

      {playing && hudSnap.toast && (
        <div className="pointer-events-none absolute left-1/2 top-16 z-20 -translate-x-1/2 rounded-full border border-[#d8ef79]/30 bg-black/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d8ef79]">
          {hudSnap.toast}
        </div>
      )}

      {!playing && ready && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/50 p-6 backdrop-blur-[2px]">
          <div className="max-w-md rounded-2xl border border-white/15 bg-black/80 p-8 text-center shadow-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#ff5e7a]">Interactive lab</p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
              VICE<span className="text-[#ff5e7a]">BAY</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Free-drive the strip. Hit the glowing rings in order for score. Built with Three.js + React Three Fiber —
              click play, then use the keys or on-screen pads.
            </p>
            <button
              type="button"
              onClick={start}
              className="mt-6 w-full rounded-full bg-[#ff5e7a] px-6 py-3.5 font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Play Vice Bay
            </button>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
              WASD / arrows · Shift boost · mobile pads
            </p>
          </div>
        </div>
      )}

      <TouchPad enabled={playing} setKey={setKey} />
    </div>
  );
}

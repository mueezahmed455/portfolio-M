'use client';

/**
 * Vice Bay — free-drive strip (R3F + Three).
 * Reliable loop: Play gate, frameloop while playing, keyboard + pads.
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
  boost: number;
  elapsed: number;
  combo: number;
};

const hud: HudSnap = {
  speed: 0,
  score: 0,
  checkpoint: 0,
  lap: 1,
  toast: '',
  boost: 100,
  elapsed: 0,
  combo: 0,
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
  { x: -4, z: 22, name: 'BACKEND BAY' },
  { x: -4, z: -8, name: 'RUST ROW' },
  { x: -4, z: -38, name: 'KERNEL KEYS' },
  { x: -4, z: -68, name: 'SHIPYARD' },
];

const STORAGE_KEY = 'vice-bay-bests';

type Bests = { score: number; lapMs: number };

function readBests(): Bests {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { score: 0, lapMs: 0 };
    const parsed = JSON.parse(raw) as Bests;
    return {
      score: typeof parsed.score === 'number' ? parsed.score : 0,
      lapMs: typeof parsed.lapMs === 'number' ? parsed.lapMs : 0,
    };
  } catch {
    return { score: 0, lapMs: 0 };
  }
}

function writeBests(next: Bests) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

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

function formatTime(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  const cs = Math.floor((ms % 1000) / 10);
  return `${m}:${r.toString().padStart(2, '0')}.${cs.toString().padStart(2, '0')}`;
}

function Road() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4, 0, -30]} receiveShadow>
        <planeGeometry args={[12, 170]} />
        <meshStandardMaterial color="#161b26" roughness={0.88} metalness={0.12} />
      </mesh>
      {/* sidewalks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-12.2, 0.02, -30]} receiveShadow>
        <planeGeometry args={[6.5, 170]} />
        <meshStandardMaterial color="#2a2430" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.4, 0.02, -30]} receiveShadow>
        <planeGeometry args={[9, 170]} />
        <meshStandardMaterial color="#12161e" roughness={1} />
      </mesh>
      {/* water edge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[14, -0.08, -30]}>
        <planeGeometry args={[10, 170]} />
        <meshStandardMaterial color="#0a1528" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* center dashes */}
      {Array.from({ length: 44 }, (_, i) => {
        const z = 46 - i * 4;
        return (
          <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[-4, 0.03, z]}>
            <planeGeometry args={[0.32, 1.5]} />
            <meshBasicMaterial color="#d8d8dc" />
          </mesh>
        );
      })}
      {/* curb lines */}
      {[-9.95, 1.95].map((x) => (
        <mesh key={x} position={[x, 0.05, -30]}>
          <boxGeometry args={[0.14, 0.1, 170]} />
          <meshBasicMaterial color="#ff5e7a" />
        </mesh>
      ))}
      {/* lane edge ticks */}
      {Array.from({ length: 20 }, (_, i) => {
        const z = 40 - i * 8;
        return (
          <group key={`tick-${z}`}>
            <mesh position={[-9.95, 0.12, z]}>
              <boxGeometry args={[0.18, 0.06, 0.5]} />
              <meshBasicMaterial color="#ffe6a8" />
            </mesh>
            <mesh position={[1.95, 0.12, z]}>
              <boxGeometry args={[0.18, 0.06, 0.5]} />
              <meshBasicMaterial color="#ffe6a8" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function StreetLamps() {
  const posts = useMemo(() => {
    const out: { x: number; z: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const z = 40 - i * 10;
      out.push({ x: -10.6, z });
      out.push({ x: 3.2, z });
    }
    return out;
  }, []);

  return (
    <group>
      {posts.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]}>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[0.06, 0.08, 4.4, 8]} />
            <meshStandardMaterial color="#1a1a22" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, 4.45, 0]}>
            <boxGeometry args={[0.5, 0.08, 0.15]} />
            <meshStandardMaterial color="#22222c" />
          </mesh>
          <mesh position={[p.x < 0 ? 0.2 : -0.2, 4.35, 0]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshBasicMaterial color="#ffd6a0" />
          </mesh>
          <pointLight
            position={[p.x < 0 ? 0.2 : -0.2, 4.2, 0]}
            intensity={8}
            distance={12}
            color="#ffc98a"
          />
        </group>
      ))}
    </group>
  );
}

function Buildings() {
  const blocks = useMemo(() => {
    const out: {
      x: number;
      z: number;
      w: number;
      h: number;
      d: number;
      c: string;
      neon?: string;
    }[] = [];
    const colors = ['#1c1228', '#221833', '#141a28', '#2a1535', '#101820', '#1a1024'];
    const neons = ['#ff5e7a', '#7df9ff', '#d8ef79', '#ff9f1c', '#c4b5fd'];
    for (let i = 0; i < 32; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const x = side === 1 ? 10 + (i % 5) * 3.1 : -16.5 - (i % 4) * 2.9;
      const z = 48 - Math.floor(i / 2) * 6.5;
      out.push({
        x,
        z,
        w: 2.1 + (i % 3) * 0.7,
        h: 3.8 + (i % 8) * 1.45,
        d: 2.2 + (i % 2) * 1.1,
        c: colors[i % colors.length],
        neon: i % 3 === 0 ? neons[i % neons.length] : undefined,
      });
    }
    return out;
  }, []);

  return (
    <group>
      {blocks.map((b, i) => (
        <group key={i} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial color={b.c} roughness={0.72} metalness={0.22} />
          </mesh>
          {b.neon ? (
            <mesh position={[b.x > 0 ? -b.w / 2 - 0.02 : b.w / 2 + 0.02, b.h * 0.55, 0]}>
              <boxGeometry args={[0.08, 1.1, Math.min(b.d * 0.7, 2.2)]} />
              <meshBasicMaterial color={b.neon} />
            </mesh>
          ) : null}
        </group>
      ))}
    </group>
  );
}

function SkyDome() {
  return (
    <mesh>
      <sphereGeometry args={[130, 24, 16]} />
      <meshBasicMaterial color="#090412" side={THREE.BackSide} depthWrite={false} />
    </mesh>
  );
}

function CheckpointRings({ activeIndex }: { activeIndex: number }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame((_, dt) => {
    refs.current.forEach((g, i) => {
      if (!g) return;
      const ring = g.children[0] as THREE.Mesh | undefined;
      if (ring) ring.rotation.y += dt * (i === activeIndex % CHECKPOINTS.length ? 1.7 : 0.3);
    });
  });

  return (
    <group>
      {CHECKPOINTS.map((c, i) => {
        const active = i === activeIndex % CHECKPOINTS.length;
        const color = active ? '#d8ef79' : '#ff5e7a';
        return (
          <group
            key={c.name}
            ref={(el) => {
              refs.current[i] = el;
            }}
            position={[c.x, 0, c.z]}
          >
            <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.15, 0.1, 10, 36]} />
              <meshBasicMaterial color={color} transparent opacity={active ? 1 : 0.32} />
            </mesh>
            {/* gate posts */}
            {[-2.2, 2.2].map((x) => (
              <mesh key={x} position={[x, 1.1, 0]}>
                <boxGeometry args={[0.12, 2.2, 0.12]} />
                <meshStandardMaterial
                  color={active ? '#2a3a18' : '#2a1520'}
                  emissive={color}
                  emissiveIntensity={active ? 0.35 : 0.08}
                />
              </mesh>
            ))}
            <mesh position={[0, 2.35, 0]}>
              <boxGeometry args={[4.6, 0.1, 0.12]} />
              <meshBasicMaterial color={color} transparent opacity={active ? 0.9 : 0.25} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function BoostTrail({ active }: { active: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    if (active) {
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.55, 1 - Math.pow(0.001, dt));
      ref.current.scale.z = THREE.MathUtils.lerp(ref.current.scale.z, 1.4, 0.15);
    } else {
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0, 1 - Math.pow(0.0002, dt));
      ref.current.scale.z = THREE.MathUtils.lerp(ref.current.scale.z, 0.4, 0.1);
    }
  });
  return (
    <mesh ref={ref} position={[0, 0.25, -1.6]}>
      <boxGeometry args={[0.7, 0.08, 1.8]} />
      <meshBasicMaterial color="#7df9ff" transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

function Car({ playing, onLap }: { playing: boolean; onLap: (lapMs: number) => void }) {
  const group = useRef<THREE.Group>(null);
  const st = useRef({
    x: -4,
    z: 40,
    yaw: Math.PI,
    speed: 0,
    boost: 100,
    runStart: 0,
    lapStart: 0,
    lastCpAt: 0,
  });
  const { camera } = useThree();
  const cam = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const lastToast = useRef(0);
  const boosting = useRef(false);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = st.current;

    if (!playing) {
      const t = performance.now() * 0.00022;
      cam.set(s.x + Math.sin(t) * 11, 3.4, s.z + Math.cos(t) * 11);
      camera.position.lerp(cam, 0.04);
      look.set(s.x, 1, s.z);
      camera.lookAt(look);
      if (group.current) {
        group.current.position.set(s.x, 0, s.z);
        group.current.rotation.y = s.yaw;
      }
      return;
    }

    if (!s.runStart) {
      s.runStart = performance.now();
      s.lapStart = s.runStart;
      s.lastCpAt = s.runStart;
    }

    // boost drain / recharge
    const wantsBoost = input.boost && s.boost > 2 && input.forward;
    if (wantsBoost) {
      s.boost = Math.max(0, s.boost - 28 * dt);
      boosting.current = s.boost > 0;
    } else {
      boosting.current = false;
      s.boost = Math.min(100, s.boost + 12 * dt);
    }

    const accel = input.forward ? (boosting.current ? 40 : 23) : 0;
    const brake = input.back ? 32 : 0;
    s.speed += (accel - brake) * dt;
    if (!input.forward && !input.back) s.speed *= 1 - 1.05 * dt;
    s.speed = THREE.MathUtils.clamp(s.speed, -14, boosting.current ? 44 : 27);

    const steer =
      ((input.left ? 1 : 0) - (input.right ? 1 : 0)) *
      (1.85 + Math.abs(s.speed) * 0.045);
    if (Math.abs(s.speed) > 0.35) s.yaw += steer * dt * Math.sign(s.speed || 1);

    s.x += Math.sin(s.yaw) * s.speed * dt;
    s.z += Math.cos(s.yaw) * s.speed * dt;

    // soft curb bounce
    if (s.x < -9.3) {
      s.x = -9.3;
      s.speed *= 0.55;
    } else if (s.x > 1.4) {
      s.x = 1.4;
      s.speed *= 0.55;
    }

    if (group.current) {
      group.current.position.set(s.x, 0, s.z);
      group.current.rotation.y = s.yaw;
      group.current.rotation.z = -steer * 0.045;
    }

    const back = boosting.current ? 8.2 : 7.4;
    const height = 3.05;
    cam.set(s.x - Math.sin(s.yaw) * back, height, s.z - Math.cos(s.yaw) * back);
    camera.position.lerp(cam, 1 - Math.pow(0.001, dt));
    look.set(s.x + Math.sin(s.yaw) * 6.2, 1.05, s.z + Math.cos(s.yaw) * 6.2);
    camera.lookAt(look);
    camera.fov = THREE.MathUtils.lerp(camera.fov, boosting.current ? 60 : 55, 0.08);
    camera.updateProjectionMatrix();

    // checkpoints
    const cp = CHECKPOINTS[hud.checkpoint % CHECKPOINTS.length];
    const dx = s.x - cp.x;
    const dz = s.z - cp.z;
    if (dx * dx + dz * dz < 5.2 * 5.2 && Math.abs(s.speed) > 2) {
      const now = performance.now();
      const gap = now - s.lastCpAt;
      s.lastCpAt = now;

      hud.checkpoint += 1;
      const comboNext = gap < 9000 ? hud.combo + 1 : 1;
      hud.combo = Math.min(comboNext, 8);
      const bonus = Math.floor(hud.combo * 15) + (boosting.current ? 30 : 0);
      hud.score += 100 + bonus;

      if (hud.checkpoint % CHECKPOINTS.length === 0) {
        const lapMs = now - s.lapStart;
        s.lapStart = now;
        hud.lap += 1;
        onLap(lapMs);
        hud.toast = `LAP ${hud.lap - 1} · ${formatTime(lapMs)}`;
      } else {
        hud.toast = `${cp.name} +${100 + bonus}`;
      }
      lastToast.current = now;
      bumpHud();
    }

    if (hud.toast && performance.now() - lastToast.current > 1700) {
      hud.toast = '';
      bumpHud();
    }

    const nextSpeed = Math.round(Math.abs(s.speed) * 3.6);
    const nextBoost = Math.round(s.boost);
    const nextElapsed = Math.floor(performance.now() - s.runStart);
    if (
      nextSpeed !== hud.speed ||
      nextBoost !== hud.boost ||
      Math.abs(nextElapsed - hud.elapsed) > 80
    ) {
      hud.speed = nextSpeed;
      hud.boost = nextBoost;
      hud.elapsed = nextElapsed;
      bumpHud();
    }
  });

  // reset internal state when play starts
  useEffect(() => {
    if (!playing) return;
    st.current = {
      x: -4,
      z: 40,
      yaw: Math.PI,
      speed: 0,
      boost: 100,
      runStart: 0,
      lapStart: 0,
      lastCpAt: 0,
    };
  }, [playing]);

  return (
    <group ref={group}>
      {/* body */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[1.35, 0.42, 2.55]} />
        <meshStandardMaterial color="#ff5e7a" metalness={0.55} roughness={0.32} />
      </mesh>
      {/* cabin */}
      <mesh position={[0, 0.82, -0.12]} castShadow>
        <boxGeometry args={[1.15, 0.38, 1.35]} />
        <meshStandardMaterial color="#140e1c" metalness={0.45} roughness={0.35} />
      </mesh>
      {/* windshield */}
      <mesh position={[0, 0.78, 0.55]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[1.05, 0.28, 0.06]} />
        <meshStandardMaterial color="#7df9ff" transparent opacity={0.35} metalness={0.8} roughness={0.1} />
      </mesh>
      {/* headlights */}
      <mesh position={[0.42, 0.42, 1.28]}>
        <boxGeometry args={[0.22, 0.1, 0.06]} />
        <meshBasicMaterial color="#ffe6a8" />
      </mesh>
      <mesh position={[-0.42, 0.42, 1.28]}>
        <boxGeometry args={[0.22, 0.1, 0.06]} />
        <meshBasicMaterial color="#ffe6a8" />
      </mesh>
      {/* taillights */}
      <mesh position={[0.4, 0.42, -1.28]}>
        <boxGeometry args={[0.2, 0.08, 0.05]} />
        <meshBasicMaterial color="#ff3b5c" />
      </mesh>
      <mesh position={[-0.4, 0.42, -1.28]}>
        <boxGeometry args={[0.2, 0.08, 0.05]} />
        <meshBasicMaterial color="#ff3b5c" />
      </mesh>
      {/* wheels */}
      {[
        [0.68, 0.26, 0.82],
        [-0.68, 0.26, 0.82],
        [0.68, 0.26, -0.82],
        [-0.68, 0.26, -0.82],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.27, 0.27, 0.2, 12]} />
          <meshStandardMaterial color="#0a0a0c" roughness={0.9} />
        </mesh>
      ))}
      <BoostTrail active={boosting.current} />
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.28} />
      <hemisphereLight args={['#9a86ff', '#12081c', 0.65]} />
      <directionalLight
        position={[-18, 26, -8]}
        intensity={1.2}
        color="#ffb36b"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 5, 22]} intensity={35} distance={36} color="#ff5e7a" />
      <pointLight position={[-4, 5, -38]} intensity={28} distance={36} color="#7df9ff" />
    </>
  );
}

function Scene({
  playing,
  onLap,
}: {
  playing: boolean;
  onLap: (lapMs: number) => void;
}) {
  const cp = useSyncExternalStore(subscribeHud, () => hud.checkpoint, () => 0);
  return (
    <>
      <color attach="background" args={['#090412']} />
      <fog attach="fog" args={['#160b22', 32, 105]} />
      <SkyDome />
      <Lights />
      <Road />
      <StreetLamps />
      <Buildings />
      <CheckpointRings activeIndex={cp} />
      <Car playing={playing} onLap={onLap} />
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
  const [bests, setBests] = useState<Bests>({ score: 0, lapMs: 0 });
  const shellRef = useRef<HTMLDivElement>(null);
  const hudSnap = useHud();

  useEffect(() => {
    setBests(readBests());
    const t = window.setTimeout(() => setReady(true), 180);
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
      if (e.code === 'KeyR') {
        e.preventDefault();
        start();
        return;
      }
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

  const onLap = useCallback((lapMs: number) => {
    setBests((prev) => {
      const next = {
        score: Math.max(prev.score, hud.score),
        lapMs: prev.lapMs === 0 ? lapMs : Math.min(prev.lapMs, lapMs),
      };
      writeBests(next);
      return next;
    });
  }, []);

  const start = useCallback(() => {
    setPlaying(true);
    hud.score = 0;
    hud.checkpoint = 0;
    hud.lap = 1;
    hud.speed = 0;
    hud.boost = 100;
    hud.elapsed = 0;
    hud.combo = 0;
    hud.toast = 'GO';
    bumpHud();
    shellRef.current?.focus({ preventScroll: true });
  }, []);

  const stop = useCallback(() => {
    setPlaying(false);
    setBests((prev) => {
      const next = { ...prev, score: Math.max(prev.score, hud.score) };
      writeBests(next);
      return next;
    });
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

  const nextCp = CHECKPOINTS[hudSnap.checkpoint % CHECKPOINTS.length];

  return (
    <div
      ref={shellRef}
      tabIndex={0}
      className="relative h-[min(72vh,680px)] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090412] outline-none focus-visible:ring-2 focus-visible:ring-[#ff5e7a]/60"
    >
      {ready ? (
        <Canvas
          dpr={[1, 1.5]}
          shadows
          camera={{ position: [-4, 3.2, 50], fov: 55, near: 0.1, far: 200 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor('#090412');
          }}
        >
          <Scene playing={playing} onLap={onLap} />
        </Canvas>
      ) : (
        <div className="grid h-full place-items-center font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          Booting Vice Bay…
        </div>
      )}

      {playing && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 sm:p-4">
          <div className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-200 backdrop-blur">
            <div>
              SPD <span className="text-white">{hudSnap.speed}</span>
              <span className="text-zinc-500"> km/h</span>
            </div>
            <div className="mt-1 text-zinc-400">
              {formatTime(hudSnap.elapsed)} · LAP {hudSnap.lap}
            </div>
            <div className="mt-1 text-[9px] text-zinc-500">
              NEXT {nextCp.name}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-[#d8ef79] backdrop-blur">
              SCORE {hudSnap.score}
              {hudSnap.combo > 1 ? (
                <span className="ml-2 text-[#ff5e7a]">×{hudSnap.combo}</span>
              ) : null}
            </div>
            <div className="w-28 rounded-full border border-white/10 bg-black/50 p-1 backdrop-blur">
              <div
                className="h-1.5 rounded-full bg-[#7df9ff] transition-[width] duration-100"
                style={{ width: `${hudSnap.boost}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {playing && hudSnap.toast && (
        <div className="pointer-events-none absolute left-1/2 top-16 z-20 -translate-x-1/2 rounded-full border border-[#d8ef79]/30 bg-black/75 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#d8ef79]">
          {hudSnap.toast}
        </div>
      )}

      {playing && (
        <div className="pointer-events-auto absolute bottom-3 right-3 z-30 hidden sm:flex gap-2">
          <button
            type="button"
            onClick={start}
            className="rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300 backdrop-blur hover:text-white"
          >
            Restart (R)
          </button>
          <button
            type="button"
            onClick={stop}
            className="rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300 backdrop-blur hover:text-white"
          >
            Exit
          </button>
        </div>
      )}

      {!playing && ready && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/55 p-6 backdrop-blur-[2px]">
          <div className="max-w-md rounded-2xl border border-white/15 bg-black/85 p-8 text-center shadow-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#ff5e7a]">
              Interactive lab
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
              VICE<span className="text-[#ff5e7a]">BAY</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Drive the strip. Hit the gates in order. Boost drains a meter; curb
              hits cut speed. Best score and best lap are stored on this device.
            </p>
            {(bests.score > 0 || bests.lapMs > 0) && (
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                Best {bests.score}
                {bests.lapMs > 0 ? ` · lap ${formatTime(bests.lapMs)}` : ''}
              </p>
            )}
            <button
              type="button"
              onClick={start}
              className="mt-6 w-full rounded-full bg-[#ff5e7a] px-6 py-3.5 font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Play Vice Bay
            </button>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
              WASD / arrows · Shift boost · R restart · pads on mobile
            </p>
          </div>
        </div>
      )}

      <TouchPad enabled={playing} setKey={setKey} />
    </div>
  );
}

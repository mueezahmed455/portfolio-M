'use client';

/**
 * Vice Bay — free-drive strip (R3F + Three).
 * Routes, boost meter, animated car, Play gate + pads.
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

type RouteId = 'strip' | 'coast' | 'alley';

type Checkpoint = { x: number; z: number; name: string };

const ROUTES: Record<
  RouteId,
  { label: string; blurb: string; color: string; gates: Checkpoint[]; spawn: { x: number; z: number; yaw: number }; bounds: { minX: number; maxX: number } }
> = {
  strip: {
    label: 'STRIP',
    blurb: 'Long center lane · four gates',
    color: '#ff5e7a',
    spawn: { x: -4, z: 42, yaw: Math.PI },
    bounds: { minX: -9.3, maxX: 1.4 },
    gates: [
      { x: -4, z: 22, name: 'BACKEND BAY' },
      { x: -4, z: -8, name: 'RUST ROW' },
      { x: -4, z: -38, name: 'KERNEL KEYS' },
      { x: -4, z: -68, name: 'SHIPYARD' },
    ],
  },
  coast: {
    label: 'COAST',
    blurb: 'Water edge · weave right',
    color: '#7df9ff',
    spawn: { x: -2, z: 42, yaw: Math.PI },
    bounds: { minX: -9.3, maxX: 1.4 },
    gates: [
      { x: -2.5, z: 18, name: 'DOCK LIGHTS' },
      { x: -5.5, z: -5, name: 'PIER CODE' },
      { x: -1.8, z: -32, name: 'TIDE WALL' },
      { x: -5.2, z: -55, name: 'FOG MARKER' },
      { x: -3, z: -78, name: 'HARBOUR END' },
    ],
  },
  alley: {
    label: 'ALLEY',
    blurb: 'Left curb · tight gates',
    color: '#d8ef79',
    spawn: { x: -6.5, z: 40, yaw: Math.PI },
    bounds: { minX: -9.3, maxX: 1.4 },
    gates: [
      { x: -7, z: 20, name: 'SERVICE LANE' },
      { x: -5.5, z: 2, name: 'CABLE DROP' },
      { x: -7.2, z: -22, name: 'BACKDOOR' },
      { x: -5.8, z: -48, name: 'FIRE ESCAPE' },
      { x: -6.8, z: -72, name: 'DEAD END EXIT' },
    ],
  },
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
  route: RouteId;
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
  route: 'strip',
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

const STORAGE_KEY = 'vice-bay-bests-v2';

type BestsMap = Record<RouteId, { score: number; lapMs: number }>;

function emptyBests(): BestsMap {
  return {
    strip: { score: 0, lapMs: 0 },
    coast: { score: 0, lapMs: 0 },
    alley: { score: 0, lapMs: 0 },
  };
}

function readBests(): BestsMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyBests();
    const parsed = JSON.parse(raw) as Partial<BestsMap>;
    const base = emptyBests();
    (Object.keys(base) as RouteId[]).forEach((k) => {
      if (parsed[k]) {
        base[k] = {
          score: typeof parsed[k]!.score === 'number' ? parsed[k]!.score : 0,
          lapMs: typeof parsed[k]!.lapMs === 'number' ? parsed[k]!.lapMs : 0,
        };
      }
    });
    return base;
  } catch {
    return emptyBests();
  }
}

function writeBests(next: BestsMap) {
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
        <planeGeometry args={[12, 180]} />
        <meshStandardMaterial color="#141922" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-12.3, 0.02, -30]} receiveShadow>
        <planeGeometry args={[6.8, 180]} />
        <meshStandardMaterial color="#2a2430" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.5, 0.02, -30]} receiveShadow>
        <planeGeometry args={[9.2, 180]} />
        <meshStandardMaterial color="#10141c" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[14.2, -0.06, -30]}>
        <planeGeometry args={[10.5, 180]} />
        <meshStandardMaterial color="#071422" roughness={0.25} metalness={0.55} />
      </mesh>
      {Array.from({ length: 48 }, (_, i) => {
        const z = 50 - i * 4;
        return (
          <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[-4, 0.03, z]}>
            <planeGeometry args={[0.3, 1.45]} />
            <meshBasicMaterial color="#cfd0d4" />
          </mesh>
        );
      })}
      {[-9.95, 1.95].map((x) => (
        <mesh key={x} position={[x, 0.05, -30]}>
          <boxGeometry args={[0.14, 0.1, 180]} />
          <meshBasicMaterial color="#ff5e7a" />
        </mesh>
      ))}
      {Array.from({ length: 22 }, (_, i) => {
        const z = 44 - i * 8;
        return (
          <group key={`tick-${z}`}>
            <mesh position={[-9.95, 0.12, z]}>
              <boxGeometry args={[0.18, 0.06, 0.48]} />
              <meshBasicMaterial color="#ffe6a8" />
            </mesh>
            <mesh position={[1.95, 0.12, z]}>
              <boxGeometry args={[0.18, 0.06, 0.48]} />
              <meshBasicMaterial color="#ffe6a8" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function WaterShimmer() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.08 + Math.sin(clock.elapsedTime * 1.4) * 0.04;
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[14.2, -0.04, -30]}>
      <planeGeometry args={[10.2, 180]} />
      <meshBasicMaterial color="#7df9ff" transparent opacity={0.1} depthWrite={false} />
    </mesh>
  );
}

function StreetLamps() {
  const posts = useMemo(() => {
    const out: { x: number; z: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const z = 44 - i * 9;
      out.push({ x: -10.7, z });
      out.push({ x: 3.3, z });
    }
    return out;
  }, []);

  return (
    <group>
      {posts.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]}>
          <mesh position={[0, 2.3, 0]}>
            <cylinderGeometry args={[0.055, 0.08, 4.6, 8]} />
            <meshStandardMaterial color="#18181f" metalness={0.65} roughness={0.35} />
          </mesh>
          <mesh position={[0, 4.6, 0]}>
            <boxGeometry args={[0.55, 0.07, 0.14]} />
            <meshStandardMaterial color="#22222c" metalness={0.4} />
          </mesh>
          <mesh position={[p.x < 0 ? 0.22 : -0.22, 4.5, 0]}>
            <sphereGeometry args={[0.13, 10, 10]} />
            <meshBasicMaterial color="#ffd6a0" />
          </mesh>
          <pointLight
            position={[p.x < 0 ? 0.22 : -0.22, 4.35, 0]}
            intensity={9}
            distance={13}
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
      windows: boolean;
    }[] = [];
    const colors = ['#1c1228', '#221833', '#141a28', '#2a1535', '#101820', '#1a1024'];
    const neons = ['#ff5e7a', '#7df9ff', '#d8ef79', '#ff9f1c', '#c4b5fd'];
    for (let i = 0; i < 36; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const x = side === 1 ? 10.2 + (i % 5) * 3.05 : -16.8 - (i % 4) * 2.85;
      const z = 50 - Math.floor(i / 2) * 6.2;
      out.push({
        x,
        z,
        w: 2.05 + (i % 3) * 0.65,
        h: 4 + (i % 9) * 1.35,
        d: 2.15 + (i % 2) * 1.05,
        c: colors[i % colors.length],
        neon: i % 3 === 0 ? neons[i % neons.length] : undefined,
        windows: i % 2 === 0,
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
            <meshStandardMaterial color={b.c} roughness={0.7} metalness={0.25} />
          </mesh>
          {b.windows
            ? Array.from({ length: 4 }, (_, r) =>
                Array.from({ length: 3 }, (_, c) => (
                  <mesh
                    key={`${r}-${c}`}
                    position={[
                      (c - 1) * 0.45,
                      1.2 + r * 1.1,
                      b.x > 0 ? -b.d / 2 - 0.02 : b.d / 2 + 0.02,
                    ]}
                  >
                    <planeGeometry args={[0.28, 0.38]} />
                    <meshBasicMaterial
                      color={r % 2 === 0 ? '#ffb36b' : '#7df9ff'}
                      transparent
                      opacity={0.35 + ((i + r + c) % 3) * 0.12}
                    />
                  </mesh>
                ))
              )
            : null}
          {b.neon ? (
            <mesh position={[b.x > 0 ? -b.w / 2 - 0.03 : b.w / 2 + 0.03, b.h * 0.55, 0]}>
              <boxGeometry args={[0.07, 1.15, Math.min(b.d * 0.65, 2)]} />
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
      <sphereGeometry args={[140, 28, 18]} />
      <meshBasicMaterial color="#080310" side={THREE.BackSide} depthWrite={false} />
    </mesh>
  );
}

function CheckpointRings({
  activeIndex,
  gates,
}: {
  activeIndex: number;
  gates: Checkpoint[];
}) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame((_, dt) => {
    refs.current.forEach((g, i) => {
      if (!g) return;
      const ring = g.children[0] as THREE.Mesh | undefined;
      if (ring) ring.rotation.y += dt * (i === activeIndex % gates.length ? 1.8 : 0.28);
    });
  });

  return (
    <group>
      {gates.map((c, i) => {
        const active = i === activeIndex % gates.length;
        const color = active ? '#d8ef79' : '#ff5e7a';
        return (
          <group
            key={`${c.name}-${i}`}
            ref={(el) => {
              refs.current[i] = el;
            }}
            position={[c.x, 0, c.z]}
          >
            <mesh position={[0, 1.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.1, 0.09, 12, 40]} />
              <meshBasicMaterial color={color} transparent opacity={active ? 1 : 0.3} />
            </mesh>
            {[-2.15, 2.15].map((x) => (
              <mesh key={x} position={[x, 1.05, 0]}>
                <boxGeometry args={[0.11, 2.1, 0.11]} />
                <meshStandardMaterial
                  color={active ? '#2a3a18' : '#2a1520'}
                  emissive={color}
                  emissiveIntensity={active ? 0.4 : 0.07}
                />
              </mesh>
            ))}
            <mesh position={[0, 2.25, 0]}>
              <boxGeometry args={[4.5, 0.09, 0.11]} />
              <meshBasicMaterial color={color} transparent opacity={active ? 0.92 : 0.22} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function AnimatedCarBody({
  speed,
  steer,
  boosting,
}: {
  speed: number;
  steer: number;
  boosting: boolean;
}) {
  const wheels = useRef<(THREE.Mesh | null)[]>([]);
  const body = useRef<THREE.Group>(null);
  const trailL = useRef<THREE.Mesh>(null);
  const trailR = useRef<THREE.Mesh>(null);

  useFrame((_, dt) => {
    const spin = speed * 2.2 * dt;
    wheels.current.forEach((w) => {
      if (w) w.rotation.x += spin;
    });
    if (body.current) {
      body.current.rotation.z = THREE.MathUtils.lerp(
        body.current.rotation.z,
        -steer * 0.05,
        0.15
      );
      body.current.position.y = Math.sin(performance.now() * 0.012) * Math.min(Math.abs(speed) * 0.004, 0.03);
    }
    const targetOp = boosting ? 0.65 : 0;
    const targetLen = boosting ? 1.5 : 0.35;
    [trailL, trailR].forEach((r) => {
      if (!r.current) return;
      const mat = r.current.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOp, 0.12);
      r.current.scale.z = THREE.MathUtils.lerp(r.current.scale.z, targetLen, 0.12);
    });
  });

  const wheel = (x: number, z: number, i: number) => (
    <mesh
      key={i}
      ref={(el) => {
        wheels.current[i] = el;
      }}
      position={[x, 0.28, z]}
      rotation={[0, 0, Math.PI / 2]}
      castShadow
    >
      <cylinderGeometry args={[0.28, 0.28, 0.22, 14]} />
      <meshStandardMaterial color="#0c0c10" roughness={0.85} metalness={0.2} />
    </mesh>
  );

  return (
    <group ref={body}>
      {/* lower chassis */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[1.42, 0.22, 2.7]} />
        <meshStandardMaterial color="#1a0e16" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* main body */}
      <mesh position={[0, 0.48, 0.05]} castShadow>
        <boxGeometry args={[1.38, 0.36, 2.35]} />
        <meshStandardMaterial color="#ff5e7a" metalness={0.62} roughness={0.28} />
      </mesh>
      {/* hood slope hint */}
      <mesh position={[0, 0.58, 0.85]} castShadow>
        <boxGeometry args={[1.28, 0.12, 0.7]} />
        <meshStandardMaterial color="#ff6e88" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* cabin */}
      <mesh position={[0, 0.88, -0.15]} castShadow>
        <boxGeometry args={[1.18, 0.4, 1.25]} />
        <meshStandardMaterial color="#120c18" metalness={0.5} roughness={0.32} />
      </mesh>
      {/* windshield */}
      <mesh position={[0, 0.86, 0.48]} rotation={[-0.42, 0, 0]}>
        <boxGeometry args={[1.08, 0.32, 0.05]} />
        <meshStandardMaterial
          color="#8ef3ff"
          transparent
          opacity={0.38}
          metalness={0.9}
          roughness={0.08}
        />
      </mesh>
      {/* rear glass */}
      <mesh position={[0, 0.86, -0.72]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[1.05, 0.28, 0.05]} />
        <meshStandardMaterial color="#6ad0e8" transparent opacity={0.3} metalness={0.85} roughness={0.1} />
      </mesh>
      {/* spoiler */}
      <mesh position={[0, 1.05, -1.15]} castShadow>
        <boxGeometry args={[1.2, 0.06, 0.28]} />
        <meshStandardMaterial color="#0e0a12" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[-0.5, 0.9, -1.1]}>
        <boxGeometry args={[0.06, 0.28, 0.08]} />
        <meshStandardMaterial color="#0e0a12" />
      </mesh>
      <mesh position={[0.5, 0.9, -1.1]}>
        <boxGeometry args={[0.06, 0.28, 0.08]} />
        <meshStandardMaterial color="#0e0a12" />
      </mesh>
      {/* mirrors */}
      <mesh position={[0.78, 0.72, 0.35]}>
        <boxGeometry args={[0.18, 0.08, 0.12]} />
        <meshStandardMaterial color="#1a1020" metalness={0.4} />
      </mesh>
      <mesh position={[-0.78, 0.72, 0.35]}>
        <boxGeometry args={[0.18, 0.08, 0.12]} />
        <meshStandardMaterial color="#1a1020" metalness={0.4} />
      </mesh>
      {/* lights */}
      <mesh position={[0.45, 0.45, 1.32]}>
        <boxGeometry args={[0.26, 0.11, 0.06]} />
        <meshBasicMaterial color="#fff0c8" />
      </mesh>
      <mesh position={[-0.45, 0.45, 1.32]}>
        <boxGeometry args={[0.26, 0.11, 0.06]} />
        <meshBasicMaterial color="#fff0c8" />
      </mesh>
      <mesh position={[0.42, 0.45, -1.32]}>
        <boxGeometry args={[0.22, 0.09, 0.05]} />
        <meshBasicMaterial color="#ff2d55" />
      </mesh>
      <mesh position={[-0.42, 0.45, -1.32]}>
        <boxGeometry args={[0.22, 0.09, 0.05]} />
        <meshBasicMaterial color="#ff2d55" />
      </mesh>
      {/* exhaust trails */}
      <mesh ref={trailL} position={[-0.28, 0.22, -1.55]}>
        <boxGeometry args={[0.22, 0.06, 1.4]} />
        <meshBasicMaterial color="#7df9ff" transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={trailR} position={[0.28, 0.22, -1.55]}>
        <boxGeometry args={[0.22, 0.06, 1.4]} />
        <meshBasicMaterial color="#ff9f1c" transparent opacity={0} depthWrite={false} />
      </mesh>
      {wheel(0.72, 0.88, 0)}
      {wheel(-0.72, 0.88, 1)}
      {wheel(0.72, -0.88, 2)}
      {wheel(-0.72, -0.88, 3)}
    </group>
  );
}

function Car({
  playing,
  onLap,
  routeId,
}: {
  playing: boolean;
  onLap: (lapMs: number) => void;
  routeId: RouteId;
}) {
  const group = useRef<THREE.Group>(null);
  const route = ROUTES[routeId];
  const st = useRef({
    x: route.spawn.x,
    z: route.spawn.z,
    yaw: route.spawn.yaw,
    speed: 0,
    boost: 100,
    runStart: 0,
    lapStart: 0,
    lastCpAt: 0,
    steer: 0,
  });
  const { camera } = useThree();
  const cam = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const lastToast = useRef(0);
  const boosting = useRef(false);
  const [anim, setAnim] = useState({ speed: 0, steer: 0, boosting: false });

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = st.current;
    const gates = ROUTES[hud.route].gates;
    const bounds = ROUTES[hud.route].bounds;

    if (!playing) {
      const t = performance.now() * 0.0002;
      cam.set(s.x + Math.sin(t) * 12, 3.5, s.z + Math.cos(t) * 12);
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

    const wantsBoost = input.boost && s.boost > 2 && input.forward;
    if (wantsBoost) {
      s.boost = Math.max(0, s.boost - 28 * dt);
      boosting.current = s.boost > 0;
    } else {
      boosting.current = false;
      s.boost = Math.min(100, s.boost + 12 * dt);
    }

    const accel = input.forward ? (boosting.current ? 41 : 23.5) : 0;
    const brake = input.back ? 33 : 0;
    s.speed += (accel - brake) * dt;
    if (!input.forward && !input.back) s.speed *= 1 - 1.05 * dt;
    s.speed = THREE.MathUtils.clamp(s.speed, -14, boosting.current ? 45 : 27.5);

    s.steer =
      ((input.left ? 1 : 0) - (input.right ? 1 : 0)) *
      (1.9 + Math.abs(s.speed) * 0.045);
    if (Math.abs(s.speed) > 0.35) s.yaw += s.steer * dt * Math.sign(s.speed || 1);

    s.x += Math.sin(s.yaw) * s.speed * dt;
    s.z += Math.cos(s.yaw) * s.speed * dt;

    if (s.x < bounds.minX) {
      s.x = bounds.minX;
      s.speed *= 0.52;
    } else if (s.x > bounds.maxX) {
      s.x = bounds.maxX;
      s.speed *= 0.52;
    }

    if (group.current) {
      group.current.position.set(s.x, 0, s.z);
      group.current.rotation.y = s.yaw;
    }

    const back = boosting.current ? 8.4 : 7.5;
    cam.set(s.x - Math.sin(s.yaw) * back, 3.1, s.z - Math.cos(s.yaw) * back);
    camera.position.lerp(cam, 1 - Math.pow(0.001, dt));
    look.set(s.x + Math.sin(s.yaw) * 6.3, 1.05, s.z + Math.cos(s.yaw) * 6.3);
    camera.lookAt(look);

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, boosting.current ? 61 : 55, 0.08);
      camera.updateProjectionMatrix();
    }

    const cp = gates[hud.checkpoint % gates.length];
    const dx = s.x - cp.x;
    const dz = s.z - cp.z;
    if (dx * dx + dz * dz < 5.1 * 5.1 && Math.abs(s.speed) > 2) {
      const now = performance.now();
      const gap = now - s.lastCpAt;
      s.lastCpAt = now;

      hud.checkpoint += 1;
      const comboNext = gap < 9000 ? hud.combo + 1 : 1;
      hud.combo = Math.min(comboNext, 8);
      const bonus = Math.floor(hud.combo * 15) + (boosting.current ? 30 : 0);
      hud.score += 100 + bonus;

      if (hud.checkpoint % gates.length === 0) {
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

    setAnim({
      speed: s.speed,
      steer: s.steer,
      boosting: boosting.current,
    });
  });

  useEffect(() => {
    if (!playing) return;
    const r = ROUTES[routeId];
    st.current = {
      x: r.spawn.x,
      z: r.spawn.z,
      yaw: r.spawn.yaw,
      speed: 0,
      boost: 100,
      runStart: 0,
      lapStart: 0,
      lastCpAt: 0,
      steer: 0,
    };
  }, [playing, routeId]);

  return (
    <group ref={group}>
      <AnimatedCarBody speed={anim.speed} steer={anim.steer} boosting={anim.boosting} />
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.26} />
      <hemisphereLight args={['#a090ff', '#100818', 0.7]} />
      <directionalLight
        position={[-16, 28, -6]}
        intensity={1.25}
        color="#ffb36b"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 6, 24]} intensity={38} distance={40} color="#ff5e7a" />
      <pointLight position={[-4, 6, -40]} intensity={32} distance={40} color="#7df9ff" />
      <pointLight position={[8, 4, -10]} intensity={18} distance={28} color="#d8ef79" />
    </>
  );
}

function Scene({
  playing,
  onLap,
  routeId,
}: {
  playing: boolean;
  onLap: (lapMs: number) => void;
  routeId: RouteId;
}) {
  const cp = useSyncExternalStore(subscribeHud, () => hud.checkpoint, () => 0);
  const gates = ROUTES[routeId].gates;
  return (
    <>
      <color attach="background" args={['#080310']} />
      <fog attach="fog" args={['#150a20', 28, 100]} />
      <SkyDome />
      <Lights />
      <Road />
      <WaterShimmer />
      <StreetLamps />
      <Buildings />
      <CheckpointRings activeIndex={cp} gates={gates} />
      <Car playing={playing} onLap={onLap} routeId={routeId} />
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
  const [routeId, setRouteId] = useState<RouteId>('strip');
  const [bests, setBests] = useState<BestsMap>(emptyBests);
  const shellRef = useRef<HTMLDivElement>(null);
  const hudSnap = useHud();

  useEffect(() => {
    setBests(readBests());
    const t = window.setTimeout(() => setReady(true), 180);
    return () => window.clearTimeout(t);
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
    hud.route = routeId;
    hud.toast = 'GO';
    bumpHud();
    shellRef.current?.focus({ preventScroll: true });
  }, [routeId]);

  const stop = useCallback(() => {
    setPlaying(false);
    setBests((prev) => {
      const next = {
        ...prev,
        [hud.route]: {
          score: Math.max(prev[hud.route].score, hud.score),
          lapMs: prev[hud.route].lapMs,
        },
      };
      writeBests(next);
      return next;
    });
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
  }, [playing, start]);

  const setKey = useCallback((k: keyof typeof input, v: boolean) => {
    input[k] = v;
  }, []);

  const onLap = useCallback(
    (lapMs: number) => {
      setBests((prev) => {
        const cur = prev[hud.route];
        const next = {
          ...prev,
          [hud.route]: {
            score: Math.max(cur.score, hud.score),
            lapMs: cur.lapMs === 0 ? lapMs : Math.min(cur.lapMs, lapMs),
          },
        };
        writeBests(next);
        return next;
      });
    },
    []
  );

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

  const gates = ROUTES[routeId].gates;
  const nextCp = gates[hudSnap.checkpoint % gates.length];
  const routeBest = bests[routeId];

  return (
    <div
      ref={shellRef}
      tabIndex={0}
      className="relative h-[min(72vh,700px)] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080310] outline-none focus-visible:ring-2 focus-visible:ring-[#ff5e7a]/60"
    >
      {ready ? (
        <Canvas
          dpr={[1, 1.6]}
          shadows
          camera={{ position: [-4, 3.3, 52], fov: 55, near: 0.1, far: 220 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor('#080310');
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.05;
          }}
        >
          <Scene playing={playing} onLap={onLap} routeId={routeId} />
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
              {ROUTES[routeId].label} · NEXT {nextCp.name}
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
        <div className="pointer-events-auto absolute bottom-3 right-3 z-30 hidden gap-2 sm:flex">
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
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/55 p-5 backdrop-blur-[2px]">
          <div className="max-w-lg rounded-2xl border border-white/15 bg-black/88 p-6 text-center shadow-2xl sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#ff5e7a]">
              Interactive lab
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
              VICE<span className="text-[#ff5e7a]">BAY</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Pick a route. Hit every gate in order. Boost drains a meter; curbs cut speed.
            </p>

            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              {(Object.keys(ROUTES) as RouteId[]).map((id) => {
                const r = ROUTES[id];
                const active = routeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRouteId(id)}
                    className={`rounded-xl border px-3 py-3 text-left transition ${
                      active
                        ? 'border-white/30 bg-white/10'
                        : 'border-white/10 bg-black/40 hover:border-white/20'
                    }`}
                  >
                    <div
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
                      style={{ color: r.color }}
                    >
                      {r.label}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-zinc-400">{r.blurb}</div>
                    {(bests[id].score > 0 || bests[id].lapMs > 0) && (
                      <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                        Best {bests[id].score}
                        {bests[id].lapMs > 0 ? ` · ${formatTime(bests[id].lapMs)}` : ''}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {(routeBest.score > 0 || routeBest.lapMs > 0) && (
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                Selected best {routeBest.score}
                {routeBest.lapMs > 0 ? ` · lap ${formatTime(routeBest.lapMs)}` : ''}
              </p>
            )}

            <button
              type="button"
              onClick={start}
              className="mt-5 w-full rounded-full bg-[#ff5e7a] px-6 py-3.5 font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Play {ROUTES[routeId].label}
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

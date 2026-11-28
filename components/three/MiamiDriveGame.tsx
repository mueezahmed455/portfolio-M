'use client';

import React, { useMemo, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DOMAIN_META, type WorkbenchDomain } from '@/content/profile';

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );
}

export type QualityMode = 'cinematic' | 'balanced' | 'performance';

export const driveInput = {
  forward: false,
  back: false,
  left: false,
  right: false,
  boost: false,
};

export const gameState = {
  speedKmh: 0,
  district: 'OCEAN DRIVE',
  score: 0,
  checkpoint: 0,
  lap: 1,
  drift: false,
  muted: true,
};

function useDriveKeys() {
  useMemo(() => {
    if (typeof window === 'undefined') return;
    const down = (e: KeyboardEvent) => {
      if (e.repeat) return;
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          driveInput.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          driveInput.back = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          driveInput.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          driveInput.right = true;
          break;
        case 'Space':
        case 'ShiftLeft':
        case 'ShiftRight':
          driveInput.boost = true;
          break;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    };
    const up = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          driveInput.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          driveInput.back = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          driveInput.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          driveInput.right = false;
          break;
        case 'Space':
        case 'ShiftLeft':
        case 'ShiftRight':
          driveInput.boost = false;
          break;
      }
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);
}

function makeWindowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0d1017';
  g.fillRect(0, 0, 64, 128);
  const palette = ['#ffd166', '#ff5e7a', '#7df9ff', '#d8ef79', '#c4b5fd'];
  for (let y = 4; y < 124; y += 8) {
    for (let x = 4; x < 60; x += 8) {
      const lit = Math.random();
      if (lit < 0.42) {
        g.fillStyle = palette[Math.floor(Math.random() * palette.length)];
        g.globalAlpha = 0.55 + Math.random() * 0.45;
        g.fillRect(x, y, 5, 4);
        g.globalAlpha = 1;
      } else {
        g.fillStyle = '#161b26';
        g.fillRect(x, y, 5, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  return tex;
}

function SunsetDome() {
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color('#070417') },
      uMid: { value: new THREE.Color('#4a1160') },
      uLow: { value: new THREE.Color('#ff5e7a') },
      uSunDir: { value: new THREE.Vector3(-0.25, 0.14, -1).normalize() },
      uTime: { value: 0 },
    }),
    []
  );
  const ref = useRef<THREE.ShaderMaterial>(null);
  useFrame((s) => {
    if (ref.current) ref.current.uniforms.uTime.value = s.clock.elapsedTime;
  });
  return (
    <mesh scale={[140, 140, 140]} renderOrder={-10}>
      <sphereGeometry args={[1, 32, 20]} />
      <shaderMaterial
        ref={ref}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        fog={false}
        vertexShader={`varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
        fragmentShader={`
          uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uLow; uniform vec3 uSunDir; uniform float uTime;
          varying vec3 vDir;
          void main(){
            float h = clamp(vDir.y, -0.25, 1.0);
            vec3 col = mix(uLow, uMid, smoothstep(-0.08, 0.3, h));
            col = mix(col, uTop, smoothstep(0.24, 0.8, h));
            float sun = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
            col += vec3(1.0, 0.5, 0.3) * pow(sun, 10.0) * 0.55;
            col += vec3(1.0, 0.66, 0.38) * pow(sun, 32.0) * 1.1;
            col += vec3(1.0, 0.9, 0.7) * pow(sun, 350.0) * 2.2;
            // animated cloud bands
            float band = sin(vDir.x*22.0 + uTime*0.12 + sin(vDir.y*30.0)*1.4) * 0.5 + 0.5;
            col += vec3(0.16,0.05,0.12) * band * smoothstep(0.35, 0.05, abs(h-0.18)) * 0.5;
            // stars up top
            float star = step(0.9985, fract(sin(dot(floor(vDir.xz/max(0.02,vDir.y)*180.0), vec2(12.9898,78.233)))*43758.5453));
            col += vec3(0.8) * star * smoothstep(0.4, 0.7, h) * (0.5+0.5*sin(uTime*2.0+vDir.x*40.0));
            gl_FragColor = vec4(col, 1.0);
          }`}
      />
    </mesh>
  );
}

function Ocean() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((s) => {
    if (mat.current) mat.current.uniforms.uTime.value = s.clock.elapsedTime;
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-48, -0.15, 0]}>
      <planeGeometry args={[56, 200, 1, 1]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        fog={false}
        vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
        fragmentShader={`
          uniform float uTime; varying vec2 vUv;
          void main(){
            vec3 deep = vec3(0.02,0.09,0.2);
            vec3 glow = vec3(0.45,0.1,0.28);
            float wave = sin(vUv.y*90.0 + uTime*1.4)*0.5+0.5;
            float lane = smoothstep(0.35,0.0,abs(vUv.x-0.72)) * (0.35+0.3*wave);
            vec3 col = mix(deep, glow, lane);
            col += vec3(1.0,0.6,0.4)*pow(0.5+0.5*sin(vUv.y*220.0+uTime*2.0),8.0)*0.12;
            gl_FragColor = vec4(col,1.0);
          }`}
      />
    </mesh>
  );
}

function Ground() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-15, -0.12, 0]} receiveShadow>
        <planeGeometry args={[12, 200]} />
        <meshStandardMaterial color="#cfa878" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[24, -0.1, 0]} receiveShadow>
        <planeGeometry args={[76, 200]} />
        <meshStandardMaterial color="#0b0f16" roughness={0.95} />
      </mesh>
      {/* wet boulevard — low roughness for sunset streaks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6, -0.05, 0]} receiveShadow>
        <planeGeometry args={[10, 200]} />
        <meshStandardMaterial color="#141821" roughness={0.35} metalness={0.55} />
      </mesh>
      {[-48, -16, 16, 48].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[24, -0.04, z]} receiveShadow>
          <planeGeometry args={[76, 5]} />
          <meshStandardMaterial color="#171c27" roughness={0.5} metalness={0.3} />
        </mesh>
      ))}
      {/* neon curb strips */}
      {[-11.4, -0.6].map((x) => (
        <mesh key={x} position={[x, 0.02, 0]}>
          <boxGeometry args={[0.18, 0.04, 200]} />
          <meshBasicMaterial color="#ff5e7a" />
        </mesh>
      ))}
    </>
  );
}

function StreetLamps({ count = 26 }: { count?: number }) {
  const poles = useRef<THREE.InstancedMesh>(null);
  const bulbs = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => {
    if (poles.current && !poles.current.userData.ready) {
      for (let i = 0; i < count; i++) {
        const z = -78 + i * 6.2;
        dummy.position.set(-0.9, 2.4, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        poles.current.setMatrixAt(i, dummy.matrix);
        dummy.position.set(-0.9, 4.8, z);
        dummy.updateMatrix();
        bulbs.current?.setMatrixAt(i, dummy.matrix);
      }
      poles.current.instanceMatrix.needsUpdate = true;
      if (bulbs.current) bulbs.current.instanceMatrix.needsUpdate = true;
      poles.current.userData.ready = true;
    }
  });
  return (
    <>
      <instancedMesh ref={poles} args={[undefined, undefined, count]}>
        <cylinderGeometry args={[0.07, 0.09, 4.8, 6]} />
        <meshStandardMaterial color="#1c2230" roughness={0.6} metalness={0.6} />
      </instancedMesh>
      <instancedMesh ref={bulbs} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.22, 8, 8]} />
        <meshBasicMaterial color="#ffd9a0" />
      </instancedMesh>
    </>
  );
}

function CityBlocks({ accent, shadows }: { accent: string; shadows: boolean }) {
  const bodies = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => {
    let s = 20271;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    const arr: { x: number; z: number; w: number; h: number; d: number }[] = [];
    for (let gx = 0; gx < 4; gx++) {
      for (let gz = 0; gz < 12; gz++) {
        if (rand() < 0.12) continue;
        arr.push({
          x: 7 + gx * 14 + (rand() - 0.5) * 3,
          z: -84 + gz * 14 + (rand() - 0.5) * 4,
          w: 7 + rand() * 4,
          h: 7 + rand() * 24,
          d: 7 + rand() * 4,
        });
      }
    }
    return arr;
  }, []);
  const winTex = useMemo(() => (typeof document === 'undefined' ? null : makeWindowTexture()), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => {
    if (bodies.current && !bodies.current.userData.ready) {
      data.forEach((b, i) => {
        dummy.position.set(b.x, b.h / 2 - 0.1, b.z);
        dummy.scale.set(b.w, b.h, b.d);
        dummy.updateMatrix();
        bodies.current!.setMatrixAt(i, dummy.matrix);
      });
      bodies.current.instanceMatrix.needsUpdate = true;
      bodies.current.userData.ready = true;
    }
  });
  return (
    <>
      <instancedMesh
        ref={bodies}
        args={[undefined, undefined, data.length]}
        castShadow={shadows}
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#ffffff"
          map={winTex ?? undefined}
          emissiveMap={winTex ?? undefined}
          emissive={new THREE.Color(accent)}
          emissiveIntensity={0.85}
          roughness={0.8}
          metalness={0.25}
        />
      </instancedMesh>
      {data.slice(0, 14).map((b, i) => (
        <mesh key={i} position={[b.x, b.h + 0.4, b.z]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#ff2d55' : accent} />
        </mesh>
      ))}
    </>
  );
}

function Palms({ shadows }: { shadows: boolean }) {
  const trunks = useRef<THREE.InstancedMesh>(null);
  const crowns = useRef<THREE.InstancedMesh>(null);
  const spots = useMemo(() => {
    const pts: { x: number; z: number; s: number }[] = [];
    for (let i = 0; i < 48; i++) {
      const side = i % 2 === 0 ? -12.2 : 0.1;
      pts.push({ x: side + Math.sin(i * 12.9898) * 0.7, z: -90 + i * 3.8, s: 0.85 + ((i * 37) % 10) / 24 });
    }
    return pts;
  }, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((s) => {
    if (trunks.current && !trunks.current.userData.ready) {
      spots.forEach((p, i) => {
        dummy.position.set(p.x, 1.6 * p.s, p.z);
        dummy.scale.set(p.s, p.s, p.s);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        trunks.current!.setMatrixAt(i, dummy.matrix);
      });
      trunks.current.instanceMatrix.needsUpdate = true;
      trunks.current.userData.ready = true;
    }
    if (crowns.current && !crowns.current.userData.ready) {
      spots.forEach((p, i) => {
        dummy.position.set(p.x, 3.6 * p.s, p.z);
        dummy.scale.set(p.s, p.s * 0.85, p.s);
        dummy.updateMatrix();
        crowns.current!.setMatrixAt(i, dummy.matrix);
      });
      crowns.current.instanceMatrix.needsUpdate = true;
      crowns.current.userData.ready = true;
    }
    if (crowns.current) crowns.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.3) * 0.02;
  });
  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, spots.length]} castShadow={shadows}>
        <cylinderGeometry args={[0.12, 0.22, 3.4, 6]} />
        <meshStandardMaterial color="#5b4632" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={crowns} args={[undefined, undefined, spots.length]} castShadow={shadows}>
        <coneGeometry args={[1.35, 1.6, 7]} />
        <meshStandardMaterial color="#1d6a45" roughness={0.85} emissive="#0c3524" emissiveIntensity={0.5} />
      </instancedMesh>
    </>
  );
}

const DISTRICTS = [
  { name: 'BACKEND BAY', x: 8, z: -52 },
  { name: 'RUST ROW', x: 30, z: -18 },
  { name: 'KERNEL KEYS', x: 12, z: 18 },
  { name: 'SHIPYARD', x: 34, z: 52 },
];

const BUILDING_BOXES = (() => {
  let s = 20271;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const boxes: { minX: number; maxX: number; minZ: number; maxZ: number }[] = [];
  for (let gx = 0; gx < 4; gx++) {
    for (let gz = 0; gz < 12; gz++) {
      if (rand() < 0.12) continue;
      const x = 7 + gx * 14 + (rand() - 0.5) * 3;
      const z = -84 + gz * 14 + (rand() - 0.5) * 4;
      const w = 7 + rand() * 4;
      const d = 7 + rand() * 4;
      boxes.push({ minX: x - w / 2 - 1.4, maxX: x + w / 2 + 1.4, minZ: z - d / 2 - 1.4, maxZ: z + d / 2 + 1.4 });
    }
  }
  return boxes;
})();

function Traffic({ shadows }: { shadows: boolean }) {
  const group = useRef<THREE.Group>(null);
  const cars = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        lane: i % 2 === 0 ? -8.3 : -3.7,
        z: -80 + i * 28,
        speed: 7 + (i % 3) * 2.5,
        hue: ['#ff5e7a', '#7df9ff', '#ffd166', '#c4b5fd', '#d8ef79', '#ff9f1c'][i],
      })),
    []
  );
  useFrame((_, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    group.current.children.forEach((car, i) => {
      const cfg = cars[i];
      cfg.z += cfg.speed * dt * (cfg.lane < -6 ? 1 : -1);
      if (cfg.z > 90) cfg.z = -90;
      if (cfg.z < -90) cfg.z = 90;
      car.position.set(cfg.lane, 0, cfg.z);
    });
  });
  return (
    <group ref={group}>
      {cars.map((c, i) => (
        <group key={i} position={[c.lane, 0, c.z]} rotation={[0, c.lane < -6 ? 0 : Math.PI, 0]}>
          <mesh position={[0, 0.5, 0]} castShadow={shadows}>
            <boxGeometry args={[1.7, 0.5, 3.8]} />
            <meshStandardMaterial color="#10141d" metalness={0.7} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.85, -0.1]}>
            <boxGeometry args={[1.4, 0.42, 1.8]} />
            <meshStandardMaterial color="#1a2233" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <boxGeometry args={[1.75, 0.07, 3.85]} />
            <meshBasicMaterial color={c.hue} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DriftSmoke({ carRef }: { carRef: React.RefObject<THREE.Group | null> }) {
  const ref = useRef<THREE.Points>(null);
  const N = 90;
  const data = useMemo(() => {
    const pos = new Float32Array(N * 3);
    const vel: { x: number; y: number; z: number; life: number }[] = [];
    for (let i = 0; i < N; i++) {
      pos[i * 3 + 1] = -10;
      vel.push({ x: 0, y: 0, z: 0, life: 0 });
    }
    return { pos, vel, head: 0 };
  }, []);
  useFrame((_, delta) => {
    if (!ref.current || !carRef.current) return;
    const dt = Math.min(delta, 0.05);
    const p = carRef.current.position;
    const drifting = gameState.drift && Math.abs(gameState.speedKmh) > 30;
    const boosting = driveInput.boost && driveInput.forward;
    if (drifting || boosting) {
      for (let k = 0; k < 2; k++) {
        const i = data.head;
        data.head = (data.head + 1) % N;
        data.pos[i * 3] = p.x + (Math.random() - 0.5) * 1.6;
        data.pos[i * 3 + 1] = 0.35;
        data.pos[i * 3 + 2] = p.z + (Math.random() - 0.5) * 1.6 - 1.4;
        data.vel[i] = { x: (Math.random() - 0.5) * 1.4, y: 1 + Math.random() * 1.4, z: (Math.random() - 0.5) * 1.4, life: 1 };
      }
    }
    for (let i = 0; i < N; i++) {
      if (data.vel[i].life <= 0) continue;
      data.vel[i].life -= dt * 1.1;
      data.pos[i * 3] += data.vel[i].x * dt;
      data.pos[i * 3 + 1] += data.vel[i].y * dt;
      data.pos[i * 3 + 2] += data.vel[i].z * dt;
      if (data.vel[i].life <= 0) data.pos[i * 3 + 1] = -10;
    }
    const attr = ref.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    attr.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffb3c1" size={0.55} transparent opacity={0.4} depthWrite={false} />
    </points>
  );
}

function StreetCar({
  accent,
  shadows,
  onMove,
}: {
  accent: string;
  shadows: boolean;
  onMove: (speed: number, district: string) => void;
}) {
  const car = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const headlight = useRef<THREE.SpotLight>(null);
  const st = useRef({ x: -6, z: 34, heading: Math.PI, speed: 0, vel: 0 });
  const camPos = useMemo(() => new THREE.Vector3(-6, 3.6, 26), []);
  const lookAt = useMemo(() => new THREE.Vector3(), []);
  useDriveKeys();

  useFrame((frame, delta) => {
    const s = st.current;
    const dt = Math.min(delta, 0.05);
    const boosting = driveInput.boost && driveInput.forward;
    const maxSpeed = boosting ? 30 : 16;
    const accel = driveInput.forward ? (boosting ? 24 : 15) : 0;
    const brake = driveInput.back ? 24 : 0;
    s.speed += (accel - brake - s.speed * 0.85) * dt;
    if (!driveInput.forward && !driveInput.back) s.speed *= 1 - 0.7 * dt;
    s.speed = THREE.MathUtils.clamp(s.speed, -7, maxSpeed);

    const steerInput = (driveInput.left ? 1 : 0) - (driveInput.right ? 1 : 0);
    const driftingNow = Math.abs(s.speed) > 10 && steerInput !== 0;
    const grip = driftingNow ? 0.55 : 1;
    if (Math.abs(s.speed) > 0.2) {
      s.heading += steerInput * dt * (1.9 + Math.min(Math.abs(s.speed) / 11, 1.1)) * grip;
    }
    gameState.drift = driftingNow;

    s.x += Math.sin(s.heading) * s.speed * dt;
    s.z += Math.cos(s.heading) * s.speed * dt;

    // building collision — soft pushback
    for (const b of BUILDING_BOXES) {
      if (s.x > b.minX && s.x < b.maxX && s.z > b.minZ && s.z < b.maxZ) {
        const dxl = s.x - b.minX;
        const dxr = b.maxX - s.x;
        const dzl = s.z - b.minZ;
        const dzr = b.maxZ - s.z;
        const m = Math.min(dxl, dxr, dzl, dzr);
        if (m === dxl) s.x = b.minX;
        else if (m === dxr) s.x = b.maxX;
        else if (m === dzl) s.z = b.minZ;
        else s.z = b.maxZ;
        s.speed *= 0.55;
      }
    }
    s.x = THREE.MathUtils.clamp(s.x, -12.5, 58);
    s.z = THREE.MathUtils.clamp(s.z, -92, 92);

    if (car.current) {
      car.current.position.set(s.x, 0, s.z);
      car.current.rotation.y = s.heading;
      const targetRoll = -steerInput * 0.07 * Math.min(Math.abs(s.speed) / 9, 1);
      car.current.rotation.z = THREE.MathUtils.lerp(car.current.rotation.z, targetRoll, 0.18);
      car.current.rotation.x = THREE.MathUtils.lerp(car.current.rotation.x, boosting ? -0.03 : 0, 0.1);
    }
    if (wheels.current) {
      wheels.current.children.forEach((w, i) => {
        w.rotation.x += (s.speed / 0.34) * dt;
        if (i < 2) w.rotation.y = steerInput * 0.4;
      });
    }
    if (glowMat.current) glowMat.current.opacity = 0.4 + Math.min(Math.abs(s.speed) / 22, 1) * 0.4;

    // chase cam with FOV kick + shake
    const camDist = 8.4 + Math.min(Math.abs(s.speed) / 30, 1) * 1.6;
    const camH = 3.5 + Math.min(Math.abs(s.speed) / 30, 1) * 0.5;
    const tx = s.x - Math.sin(s.heading) * camDist;
    const tz = s.z - Math.cos(s.heading) * camDist;
    camPos.set(
      tx + (Math.random() - 0.5) * (boosting ? 0.08 : 0),
      camH,
      tz + (Math.random() - 0.5) * (boosting ? 0.08 : 0)
    );
    frame.camera.position.lerp(camPos, 1 - Math.pow(0.0008, dt));
    lookAt.set(s.x + Math.sin(s.heading) * 5, 1.15, s.z + Math.cos(s.heading) * 5);
    frame.camera.lookAt(lookAt);
    const cam = frame.camera as THREE.PerspectiveCamera;
    const targetFov = boosting ? 72 : 62;
    if (Math.abs((cam.fov ?? 62) - targetFov) > 0.2) {
      cam.fov = THREE.MathUtils.lerp(cam.fov ?? 62, targetFov, 0.08);
      cam.updateProjectionMatrix();
    }

    // checkpoint rings in order
    let district = 'OCEAN DRIVE';
    let best = 1e9;
    DISTRICTS.forEach((d, idx) => {
      const dist = Math.hypot(d.x - s.x, d.z - s.z);
      if (dist < best) {
        best = dist;
        district = d.name;
      }
      if (idx === gameState.checkpoint % DISTRICTS.length && dist < 3.4) {
        gameState.checkpoint += 1;
        gameState.score += boosting ? 250 : 100;
        if (gameState.checkpoint % DISTRICTS.length === 0) gameState.lap += 1;
      }
    });
    const kmh = Math.abs(s.speed) * 3.6;
    gameState.speedKmh = kmh;
    gameState.district = best < 26 ? district : 'OCEAN DRIVE';
    playerPos.x = s.x;
    playerPos.z = s.z;
    onMove(kmh, gameState.district);
  });

  return (
    <>
      <group ref={car} position={[-6, 0, 34]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <planeGeometry args={[3.6, 5.4]} />
          <meshBasicMaterial ref={glowMat} color={accent} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow={shadows}>
          <boxGeometry args={[1.9, 0.55, 4.2]} />
          <meshStandardMaterial color="#0d1119" metalness={0.9} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.95, -0.2]} castShadow={shadows}>
          <boxGeometry args={[1.6, 0.5, 2.1]} />
          <meshStandardMaterial color="#1b2740" metalness={0.95} roughness={0.12} />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[1.95, 0.08, 4.25]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        {/* spoiler */}
        <mesh position={[0, 1.05, -2.0]}>
          <boxGeometry args={[1.8, 0.08, 0.4]} />
          <meshStandardMaterial color="#0d1119" metalness={0.8} roughness={0.4} />
        </mesh>
        <mesh position={[-0.6, 0.55, 2.12]}>
          <boxGeometry args={[0.42, 0.16, 0.08]} />
          <meshBasicMaterial color="#fff6c9" />
        </mesh>
        <mesh position={[0.6, 0.55, 2.12]}>
          <boxGeometry args={[0.42, 0.16, 0.08]} />
          <meshBasicMaterial color="#fff6c9" />
        </mesh>
        <mesh position={[0, 0.62, -2.12]}>
          <boxGeometry args={[1.7, 0.14, 0.08]} />
          <meshBasicMaterial color="#ff2d55" />
        </mesh>
        <group ref={wheels}>
          {[
            [-0.95, 1.35],
            [0.95, 1.35],
            [-0.95, -1.35],
            [0.95, -1.35],
          ].map(([x, z], i) => (
            <group key={i} position={[x, 0.34, z]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.34, 0.34, 0.28, 16]} />
                <meshStandardMaterial color="#07080b" roughness={0.65} metalness={0.45} />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.16, 0.16, 0.3, 8]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
          ))}
        </group>
        <spotLight
          ref={headlight}
          position={[0, 1.2, 2]}
          angle={0.55}
          penumbra={0.6}
          intensity={60}
          distance={30}
          color="#ffe9b8"
          target-position={[0, 0, 14] as unknown as THREE.Vector3}
        />
      </group>
      <CarEffects carRef={car} accent={accent} />
    </>
  );
}

function CarEffects({ carRef, accent }: { carRef: React.RefObject<THREE.Group | null>; accent: string }) {
  void accent;
  return <DriftSmoke carRef={carRef} />;
}

const ringScaleTarget = new THREE.Vector3();
function CheckpointRings({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!group.current) return;
    const t = s.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const active = i === gameState.checkpoint % DISTRICTS.length;
      child.position.y = 1.5 + Math.sin(t * 2 + i * 1.7) * 0.25;
      child.rotation.y += active ? 0.035 : 0.008;
      const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      m.opacity = active ? 0.95 : 0.35;
      const target = active ? 1.15 : 0.85;
      child.scale.lerp(ringScaleTarget.set(target, target, target), 0.06);
    });
  });
  return (
    <group ref={group}>
      {DISTRICTS.map((d) => (
        <mesh key={d.name} position={[d.x, 1.5, d.z]}>
          <torusGeometry args={[1.35, 0.1, 10, 36]} />
          <meshBasicMaterial color={accent} transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function EngineAudio() {
  const refs = useRef<{ ctx: AudioContext | null; osc: OscillatorNode | null; gain: GainNode | null; noise: AudioBufferSourceNode | null }>({
    ctx: null,
    osc: null,
    gain: null,
    noise: null,
  });
  useFrame(() => {
    const r = refs.current;
    if (gameState.muted || typeof window === 'undefined') {
      if (r.gain) r.gain.gain.value = 0;
      return;
    }
    try {
      if (!r.ctx) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        r.ctx = new Ctx();
        r.osc = r.ctx.createOscillator();
        r.osc.type = 'sawtooth';
        r.gain = r.ctx.createGain();
        r.gain.gain.value = 0.0;
        const filter = r.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 900;
        r.osc.connect(filter);
        filter.connect(r.gain);
        r.gain.connect(r.ctx.destination);
        r.osc.start();
      }
      if (r.ctx.state === 'suspended') void r.ctx.resume();
      const f = 55 + Math.min(gameState.speedKmh, 110) * 2.4 + (driveInput.boost ? 40 : 0);
      if (r.osc) r.osc.frequency.value = f;
      if (r.gain) r.gain.gain.value = 0.035;
    } catch {
      // audio unavailable — stay silent
    }
  });
  return null;
}

function Minimap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  React.useEffect(() => {
    const id = window.setInterval(() => {
      const c = canvasRef.current;
      if (!c) return;
      const g = c.getContext('2d');
      if (!g) return;
      g.clearRect(0, 0, 120, 120);
      g.fillStyle = 'rgba(0,0,0,0.55)';
      g.fillRect(0, 0, 120, 120);
      // ocean
      g.fillStyle = 'rgba(255,94,122,0.25)';
      g.fillRect(0, 0, 22, 120);
      // districts
      g.fillStyle = '#fff';
      DISTRICTS.forEach((d) => {
        const x = ((d.x + 12.5) / 70.5) * 120;
        const z = ((d.z + 92) / 184) * 120;
        g.beginPath();
        g.arc(x, z, 3, 0, Math.PI * 2);
        g.fill();
      });
      // player — read from gameState via DOM bridge
      const px = ((playerPos.x + 12.5) / 70.5) * 120;
      const pz = ((playerPos.z + 92) / 184) * 120;
      g.fillStyle = '#d8ef79';
      g.beginPath();
      g.arc(px, pz, 4, 0, Math.PI * 2);
      g.fill();
    }, 200);
    return () => window.clearInterval(id);
  }, []);
  return (
    <canvas
      ref={canvasRef}
      width={120}
      height={120}
      className="pointer-events-none rounded-lg border border-white/15 opacity-90"
      aria-label="Vice Bay minimap"
    />
  );
}

const playerPos = { x: -6, z: 34 };

export function MiamiDriveHUD({
  speed,
  district,
  accent,
  quality,
  onQuality,
  fps,
}: {
  speed: number;
  district: string;
  accent: string;
  quality: QualityMode;
  onQuality: (q: QualityMode) => void;
  fps: number;
}) {
  const press = (key: 'forward' | 'back' | 'left' | 'right' | 'boost', v: boolean) => {
    driveInput[key] = v;
  };
  const [muted, setMuted] = React.useState(gameState.muted);
  const next = DISTRICTS[gameState.checkpoint % DISTRICTS.length]?.name ?? district;
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4">
      {/* cinematic bars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 to-transparent" />

      <div className="relative flex items-start justify-between gap-2">
        <div className="pointer-events-auto rounded-xl border border-white/10 bg-black/60 px-4 py-3 shadow-2xl backdrop-blur-xl">
          <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-400">
            Vice Bay // AAA free drive
          </div>
          <div className="mt-1 font-display text-xl font-semibold tracking-tight text-white">{district}</div>
          <div className="mt-1 flex items-center gap-3 font-mono text-[10px] text-zinc-400">
            <span style={{ color: accent }} className="text-sm font-bold">
              {Math.round(speed)} km/h
            </span>
            <span>
              SCORE <span className="text-white">{gameState.score}</span>
            </span>
            <span>
              LAP <span className="text-white">{gameState.lap}</span>
            </span>
          </div>
          <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
            Next → <span style={{ color: accent }}>{next}</span> · WASD / arrows · SHIFT boost
          </div>
          {gameState.drift && (
            <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff5e7a]">
              DRIFT
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <Minimap />
          <div className="pointer-events-auto flex items-center gap-1 rounded-lg border border-white/10 bg-black/60 p-1 backdrop-blur-xl">
            {(['cinematic', 'balanced', 'performance'] as QualityMode[]).map((q) => (
              <button
                key={q}
                onClick={() => onQuality(q)}
                className={`rounded px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
                  quality === q ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {q.slice(0, 3)}
              </button>
            ))}
            <span className="px-1 font-mono text-[9px] text-zinc-500">{fps}fps</span>
            <button
              onClick={() => {
                gameState.muted = !gameState.muted;
                setMuted(gameState.muted);
              }}
              className="rounded px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300 hover:text-white"
            >
              {muted ? '🔇' : '🔊'}
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-auto relative mx-auto flex items-end gap-2 sm:hidden">
        {(
          [
            ['◀', 'left'],
            ['▶', 'right'],
            ['▲', 'forward'],
            ['▼', 'back'],
            ['⚡', 'boost'],
          ] as const
        ).map(([label, key]) => (
          <button
            key={key}
            aria-label={key}
            className="h-12 w-12 rounded-full border border-white/15 bg-black/60 font-mono text-lg text-white backdrop-blur-xl active:bg-white/20"
            onTouchStart={(e) => {
              e.preventDefault();
              press(key, true);
            }}
            onTouchEnd={() => press(key, false)}
            onMouseDown={() => press(key, true)}
            onMouseUp={() => press(key, false)}
            onMouseLeave={() => press(key, false)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

const QUALITY: Record<QualityMode, { dpr: [number, number]; shadows: boolean; fogNear: number; fogFar: number }> = {
  cinematic: { dpr: [1, 2], shadows: true, fogNear: 40, fogFar: 140 },
  balanced: { dpr: [1, 1.5], shadows: false, fogNear: 34, fogFar: 120 },
  performance: { dpr: [1, 1], shadows: false, fogNear: 26, fogFar: 95 },
};

function HudBridge({
  accent,
  quality,
  onQuality,
}: {
  accent: string;
  quality: QualityMode;
  onQuality: (q: QualityMode) => void;
}) {
  const [, tick] = React.useState(0);
  const fpsRef = useRef(60);
  React.useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const loop = () => {
      frames += 1;
      const now = performance.now();
      if (now - last >= 1000) {
        fpsRef.current = Math.round((frames * 1000) / (now - last));
        frames = 0;
        last = now;
        tick((n) => (n + 1) % 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const id = window.setInterval(() => tick((n) => (n + 1) % 1000), 500);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);
  return (
    <MiamiDriveHUD
      speed={gameState.speedKmh}
      district={gameState.district}
      accent={accent}
      quality={quality}
      onQuality={onQuality}
      fps={fpsRef.current}
    />
  );
}

export default function MiamiDriveGame({ activeDomain }: { activeDomain: WorkbenchDomain }) {
  const reduced = useReducedMotion();
  const accent = DOMAIN_META[activeDomain].accentHex;
  const [quality, setQuality] = React.useState<QualityMode>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'balanced' : 'cinematic'
  );
  const [, force] = React.useState(0);
  const q = QUALITY[quality];

  React.useEffect(() => {
    const id = window.setInterval(() => force((n) => (n + 1) % 1000), 300);
    const vis = () => {
      if (document.hidden) {
        driveInput.forward = driveInput.back = driveInput.left = driveInput.right = driveInput.boost = false;
      }
    };
    document.addEventListener('visibilitychange', vis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', vis);
    };
  }, []);

  if (reduced) {
    return (
      <div className="grid h-full w-full place-items-center bg-gradient-to-b from-[#070417] via-[#4a1160] to-[#ff5e7a] p-8 text-center">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">Vice Bay // static poster</div>
          <div className="mt-2 font-display text-3xl text-white">Sunset drive paused for reduced motion.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={q.dpr}
        shadows={q.shadows ? 'basic' : false}
        camera={{ position: [-6, 3.6, 26], fov: 62 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor('#070417');
          if (q.shadows) {
            gl.shadowMap.enabled = true;
            gl.shadowMap.type = THREE.BasicShadowMap;
          }
        }}
      >
        <fog attach="fog" args={['#33123f', q.fogNear, q.fogFar]} />
        <hemisphereLight args={['#9a86ff', '#1a0b1e', 0.85]} />
        <directionalLight
          position={[-22, 18, -34]}
          intensity={1.6}
          color="#ffb36b"
          castShadow={q.shadows}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-60}
          shadow-camera-right={60}
          shadow-camera-top={60}
          shadow-camera-bottom={-60}
        />
        <pointLight position={[-6, 7, 20]} intensity={40} distance={46} color={accent} />
        <SunsetDome />
        <Ocean />
        <Ground />
        <StreetLamps />
        <CityBlocks accent={accent} shadows={q.shadows} />
        <Palms shadows={q.shadows} />
        <Traffic shadows={q.shadows} />
        <CheckpointRings accent={accent} />
        <StreetCar
          accent={accent}
          shadows={q.shadows}
          onMove={() => {}}
        />
        <EngineAudio />
      </Canvas>
      <HudBridge accent={accent} quality={quality} onQuality={setQuality} />
      {/* speed-line vignette when boosting */}
      <BoostVignette />
    </div>
  );
}

function BoostVignette() {
  const [, tick] = React.useState(0);
  React.useEffect(() => {
    const id = window.setInterval(() => tick((n) => (n + 1) % 100), 150);
    return () => window.clearInterval(id);
  }, []);
  const active = driveInput.boost && driveInput.forward && gameState.speedKmh > 45;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      style={{
        opacity: active ? 1 : 0,
        background: 'radial-gradient(ellipse at center, transparent 52%, rgba(255,46,85,0.28) 100%)',
      }}
    />
  );
}

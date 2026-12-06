'use client';

import React, { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer, Bloom, Vignette, Noise, SMAA, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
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
export type CameraMode = 'chase' | 'hood';

export const driveInput = {
  forward: false,
  back: false,
  left: false,
  right: false,
  boost: false,
};

export const cameraShake = { v: 0 };

export const gameState = {
  speedKmh: 0,
  district: 'OCEAN DRIVE',
  score: 0,
  checkpoint: 0,
  lap: 1,
  drift: false,
  muted: true,
  started: false,
  camera: 'chase' as CameraMode,
  resetRequested: false,
  toast: '',
  toastAt: 0,
  toastId: 0,
};

export const lastInputAt = { t: 0 };

let gameVersion = 0;
const gameSubs = new Set<() => void>();
export function subscribeGame(cb: () => void) {
  gameSubs.add(cb);
  return () => {
    gameSubs.delete(cb);
  };
}
export function getGameVersion() {
  return gameVersion;
}
function bumpGame() {
  gameVersion += 1;
  gameSubs.forEach((cb) => cb());
}
function touchInput() {
  lastInputAt.t = performance.now();
  if (typeof window !== 'undefined' && !gameState.started) {
    gameState.started = true;
    gameState.muted = false;
    bumpGame();
  }
}

function useDriveKeys() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastInputAt.t = performance.now();
    const isTyping = (t: EventTarget | null) => {
      const el = t as HTMLElement | null;
      if (!el) return false;
      if (el.isContentEditable) return true;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return true;
      return !!el.closest?.('[role="dialog"], input, textarea, select');
    };
    const down = (e: KeyboardEvent) => {
      if (isTyping(e.target)) return;
      if (e.code === 'KeyR') {
        touchInput();
        gameState.resetRequested = true;
        bumpGame();
        return;
      }
      if (e.code === 'KeyC') {
        touchInput();
        gameState.camera = gameState.camera === 'chase' ? 'hood' : 'chase';
        bumpGame();
        return;
      }
      if (e.code === 'KeyM') {
        gameState.muted = !gameState.muted;
        bumpGame();
        return;
      }
      if (e.repeat) return;
      touchInput();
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
      if (isTyping(e.target)) return;
      touchInput();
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
    const clear = () => {
      driveInput.forward = driveInput.back = driveInput.left = driveInput.right = driveInput.boost = false;
    };
    const onBlur = () => clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', onBlur);
    };
  }, []);
}

/* ---------------- procedural textures (no external assets) ---------------- */

function makeWindowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0b0f16';
  g.fillRect(0, 0, 64, 128);
  const palette = ['#ffd166', '#ff5e7a', '#7df9ff', '#d8ef79', '#c4b5fd', '#ff9f1c'];
  for (let y = 4; y < 124; y += 8) {
    for (let x = 4; x < 60; x += 8) {
      if (Math.random() < 0.45) {
        g.fillStyle = palette[Math.floor(Math.random() * palette.length)];
        g.globalAlpha = 0.5 + Math.random() * 0.5;
        g.fillRect(x, y, 5, 4);
        g.globalAlpha = 1;
      } else {
        g.fillStyle = '#131926';
        g.fillRect(x, y, 5, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  return tex;
}

function makeSignTexture(text: string, color: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#05060a';
  g.fillRect(0, 0, 512, 128);
  g.strokeStyle = color;
  g.lineWidth = 6;
  g.strokeRect(8, 8, 496, 112);
  g.font = 'bold 56px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = color;
  g.shadowBlur = 26;
  g.fillStyle = color;
  g.fillText(text, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeRoadTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#151a24';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const v = 18 + Math.random() * 26;
    g.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 1.6, 1.6);
  }
  g.fillStyle = '#e8e8ea';
  g.fillRect(124, 18, 8, 60);
  g.fillRect(124, 150, 8, 60);
  g.fillStyle = '#ff5e7a';
  g.fillRect(6, 0, 4, 256);
  g.fillRect(246, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 28);
  tex.anisotropy = 8;
  return tex;
}

function makeGlowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------------- atmosphere ---------------- */

function Env() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.06).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.75;
    return () => {
      scene.environment = null;
      envTex.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function SunsetDome() {
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color('#060313') },
      uMid: { value: new THREE.Color('#521a68') },
      uLow: { value: new THREE.Color('#ff5e7a') },
      uSunDir: { value: new THREE.Vector3(-0.28, 0.13, -1).normalize() },
      uTime: { value: 0 },
    }),
    []
  );
  const ref = useRef<THREE.ShaderMaterial>(null);
  useFrame((s) => {
    if (ref.current) ref.current.uniforms.uTime.value = s.clock.elapsedTime;
  });
  return (
    <mesh scale={[160, 160, 160]} renderOrder={-10}>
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
            col += vec3(1.0, 0.48, 0.28) * pow(sun, 9.0) * 0.55;
            col += vec3(1.0, 0.65, 0.36) * pow(sun, 30.0) * 1.2;
            col += vec3(1.0, 0.92, 0.72) * pow(sun, 380.0) * 2.4;
            float band = sin(vDir.x*20.0 + uTime*0.1 + sin(vDir.y*28.0)*1.5) * 0.5 + 0.5;
            col += vec3(0.17,0.05,0.13) * band * smoothstep(0.36, 0.04, abs(h-0.17)) * 0.55;
            vec2 sp = vDir.xz / max(0.03, vDir.y);
            float star = step(0.9986, fract(sin(dot(floor(sp*170.0), vec2(12.9898,78.233)))*43758.5453));
            col += vec3(0.85) * star * smoothstep(0.42, 0.72, h) * (0.5+0.5*sin(uTime*2.0+vDir.x*44.0));
            gl_FragColor = vec4(col, 1.0);
          }`}
      />
    </mesh>
  );
}

function LiquidRibbons() {
  const group = useRef<THREE.Group>(null);
  const ribbons = useMemo(() => {
    const mk = (w: number, h: number, curve: number) => {
      const geo = new THREE.PlaneGeometry(w, h, 48, 1);
      const pos = geo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        pos.setZ(i, Math.sin((x / w) * Math.PI) * curve);
      }
      geo.computeVertexNormals();
      return geo;
    };
    return [
      { geo: mk(150, 7, 10), color: '#ffd9a8', opacity: 0.10, pos: [-10, 30, -120] as const, drift: 0.24 },
      { geo: mk(170, 9, -13), color: '#ff8a7a', opacity: 0.09, pos: [6, 36, -128] as const, drift: -0.18 },
      { geo: mk(130, 6, 8), color: '#d8ef79', opacity: 0.06, pos: [-24, 24, -112] as const, drift: 0.3 },
      { geo: mk(190, 11, 15), color: '#7d7bff', opacity: 0.08, pos: [10, 44, -138] as const, drift: -0.12 },
      { geo: mk(140, 5, -9), color: '#ff5e7a', opacity: 0.07, pos: [0, 27, -118] as const, drift: 0.2 },
    ];
  }, []);
  React.useEffect(() => () => { ribbons.forEach((r) => r.geo.dispose()); }, [ribbons]);
  useFrame((st, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    const t = st.clock.elapsedTime;
    group.current.children.forEach((m, i) => {
      m.position.x += ribbons[i].drift * dt;
      if (m.position.x > 30) m.position.x = -30;
      if (m.position.x < -30) m.position.x = 30;
      m.rotation.z = Math.sin(t * 0.08 + i * 1.4) * 0.03;
    });
  });
  return (
    <group ref={group}>
      {ribbons.map((r, i) => (
        <mesh key={i} geometry={r.geo} position={[r.pos[0], r.pos[1], r.pos[2]]}>
          <meshBasicMaterial color={r.color} transparent opacity={r.opacity} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} fog={false} />
        </mesh>
      ))}
    </group>
  );
}

function AtmosphericDust({ count = 180 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { pos, seed } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -30 + Math.random() * 70;
      pos[i * 3 + 1] = 0.5 + Math.random() * 22;
      pos[i * 3 + 2] = -100 + Math.random() * 200;
      seed[i] = Math.random() * 100;
    }
    return { pos, seed };
  }, [count]);
  useFrame((st) => {
    if (!ref.current) return;
    const t = st.clock.elapsedTime;
    const a = ref.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      a.setX(i, pos[i * 3] + Math.sin(t * 0.22 + seed[i]) * 1.6);
      a.setY(i, pos[i * 3 + 1] + Math.sin(t * 0.16 + seed[i] * 1.7) * 0.9);
    }
    a.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffd9b0" size={0.22} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

function Clouds() {
  const tex = useMemo(() => (typeof document === 'undefined' ? null : makeGlowTexture()), []);
  const group = useRef<THREE.Group>(null);
  const clouds = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        x: -60 + ((i * 53) % 120),
        y: 26 + ((i * 29) % 18),
        z: -110 + ((i * 37) % 60),
        s: 22 + ((i * 17) % 16),
        v: 0.25 + ((i * 13) % 10) / 22,
      })),
    []
  );
  useFrame((s, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    group.current.children.forEach((c, i) => {
      c.position.x += clouds[i].v * dt;
      if (c.position.x > 70) c.position.x = -70;
      const m = (c as THREE.Sprite).material as THREE.SpriteMaterial;
      m.opacity = 0.16 + Math.sin(s.clock.elapsedTime * 0.3 + i * 2.1) * 0.04;
    });
  });
  if (!tex) return null;
  return (
    <group ref={group}>
      {clouds.map((c, i) => (
        <sprite key={i} position={[c.x, c.y, c.z]} scale={[c.s, c.s * 0.36, 1]}>
          <spriteMaterial map={tex} color="#ff9db4" transparent opacity={0.16} depthWrite={false} fog={false} />
        </sprite>
      ))}
    </group>
  );
}

function Ocean() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((s) => {
    if (mat.current) mat.current.uniforms.uTime.value = s.clock.elapsedTime;
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-50, -0.15, 0]}>
      <planeGeometry args={[60, 220, 1, 1]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        fog={false}
        vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
        fragmentShader={`
          uniform float uTime; varying vec2 vUv;
          void main(){
            vec3 deep = vec3(0.015,0.07,0.17);
            vec3 glow = vec3(0.5,0.12,0.3);
            float wave = sin(vUv.y*110.0 + uTime*1.5)*0.5+0.5;
            float lane = smoothstep(0.42,0.0,abs(vUv.x-0.74)) * (0.32+0.32*wave);
            vec3 col = mix(deep, glow, lane);
            col += vec3(1.0,0.55,0.35)*pow(0.5+0.5*sin(vUv.y*260.0+uTime*2.2),10.0)*0.14;
            col += vec3(0.06,0.1,0.16)*(0.5+0.5*sin(vUv.x*200.0+uTime));
            gl_FragColor = vec4(col,1.0);
          }`}
      />
    </mesh>
  );
}

/* ---------------- city ---------------- */

function Ground() {
  const roadTex = useMemo(() => (typeof document === 'undefined' ? null : makeRoadTexture()), []);
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-16, -0.12, 0]} receiveShadow>
        <planeGeometry args={[14, 220]} />
        <meshStandardMaterial color="#cfa878" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8, -0.13, 0]} receiveShadow>
        <planeGeometry args={[12, 220]} />
        <meshStandardMaterial color="#8a6f52" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[26, -0.1, 0]} receiveShadow>
        <planeGeometry args={[80, 220]} />
        <meshStandardMaterial color="#0b0f16" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6, -0.05, 0]} receiveShadow>
        <planeGeometry args={[10, 220]} />
        {roadTex ? (
          <meshStandardMaterial map={roadTex} roughness={0.38} metalness={0.55} envMapIntensity={0.9} />
        ) : (
          <meshStandardMaterial color="#141821" roughness={0.38} metalness={0.55} envMapIntensity={0.9} />
        )}
      </mesh>
      {[-48, -16, 16, 48].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[26, -0.04, z]} receiveShadow>
          <planeGeometry args={[80, 5]} />
          <meshStandardMaterial color="#171c27" roughness={0.5} metalness={0.3} />
        </mesh>
      ))}
      {/* crosswalks */}
      {[-48, -16, 16, 48].map((z) =>
        [-8.5, -3.5].map((x) => (
          <mesh key={`${z}-${x}`} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.0, z + 3.4]}>
            <planeGeometry args={[1.6, 0.5]} />
            <meshBasicMaterial color="#e8e8ea" transparent opacity={0.5} />
          </mesh>
        ))
      )}
      {/* neon curb strips */}
      {[-11.6, -0.4].map((x) => (
        <mesh key={x} position={[x, 0.03, 0]}>
          <boxGeometry args={[0.16, 0.05, 220]} />
          <meshBasicMaterial color="#ff5e7a" />
        </mesh>
      ))}
    </>
  );
}

function StreetLamps({ count = 30 }: { count?: number }) {
  const poles = useRef<THREE.InstancedMesh>(null);
  const bulbs = useRef<THREE.InstancedMesh>(null);
  const glowTex = useMemo(() => (typeof document === 'undefined' ? null : makeGlowTexture()), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const spots = useMemo(() => Array.from({ length: count }, (_, i) => ({ z: -88 + i * 6.1 })), [count]);
  useFrame(() => {
    if (poles.current && !poles.current.userData.ready) {
      for (let i = 0; i < count; i++) {
        dummy.position.set(-0.9, 2.4, spots[i].z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        poles.current.setMatrixAt(i, dummy.matrix);
        dummy.position.set(-0.9, 4.8, spots[i].z);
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
        <cylinderGeometry args={[0.07, 0.1, 4.8, 6]} />
        <meshStandardMaterial color="#1c2230" roughness={0.55} metalness={0.65} />
      </instancedMesh>
      <instancedMesh ref={bulbs} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.22, 8, 8]} />
        <meshBasicMaterial color="#ffd9a0" />
      </instancedMesh>
      {glowTex &&
        spots
          .filter((_, i) => i % 2 === 0)
          .map((s, i) => (
            <sprite key={i} position={[-0.9, 4.8, s.z]} scale={[3.4, 3.4, 1]}>
              <spriteMaterial map={glowTex} color="#ffbe78" transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
          ))}
      {spots
        .filter((_, i) => i % 2 === 0)
        .map((s, i) => (
          <mesh key={`pool-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[-4.5, 0.02, s.z]}>
            <planeGeometry args={[9, 5]} />
            <meshBasicMaterial color="#ff9d5c" transparent opacity={0.07} depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
        ))}
      {/* fake volumetric cones */}
      {spots
        .filter((_, i) => i % 3 === 0)
        .map((s, i) => (
          <mesh key={`cone-${i}`} position={[-0.9, 2.4, s.z]}>
            <coneGeometry args={[1.7, 4.6, 12, 1, true]} />
            <meshBasicMaterial color="#ffbe78" transparent opacity={0.05} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
          </mesh>
        ))}
    </>
  );
}

const SIGNS = [
  { text: 'VICE BAY', color: '#ff5e7a', x: 2.4, y: 14, z: -52 },
  { text: 'RUST ROW', color: '#7df9ff', x: 16.5, y: 18, z: -18 },
  { text: 'KERNEL HOTEL', color: '#d8ef79', x: 2.4, y: 22, z: 18 },
  { text: 'BACKEND BAR', color: '#c4b5fd', x: 20.5, y: 12, z: 52 },
  { text: 'SHIPYARD 24H', color: '#ffd166', x: 30, y: 16, z: 52 },
];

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
          x: 9 + gx * 14 + (rand() - 0.5) * 3,
          z: -86 + gz * 14 + (rand() - 0.5) * 4,
          w: 7 + rand() * 4,
          h: 8 + rand() * 26,
          d: 7 + rand() * 4,
        });
      }
    }
    return arr;
  }, []);
  const winTex = useMemo(() => (typeof document === 'undefined' ? null : makeWindowTexture()), []);
  const signTexs = useMemo(
    () => (typeof document === 'undefined' ? [] : SIGNS.map((s) => makeSignTexture(s.text, s.color))),
    []
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const beaconA = useRef<THREE.Mesh>(null);
  const beaconB = useRef<THREE.Mesh>(null);
  useFrame((st) => {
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
    const t = st.clock.elapsedTime;
    if (beaconA.current) (beaconA.current.material as THREE.MeshBasicMaterial).opacity = 0.4 + Math.abs(Math.sin(t * 2.2)) * 0.6;
    if (beaconB.current) (beaconB.current.material as THREE.MeshBasicMaterial).opacity = 0.4 + Math.abs(Math.sin(t * 2.2 + Math.PI)) * 0.6;
  });
  const tall = [...data].sort((a, b) => b.h - a.h).slice(0, 2);
  return (
    <>
      <instancedMesh ref={bodies} args={[undefined, undefined, data.length]} castShadow={shadows} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#ffffff"
          map={winTex ?? undefined}
          emissiveMap={winTex ?? undefined}
          emissive={new THREE.Color(accent)}
          emissiveIntensity={0.9}
          roughness={0.75}
          metalness={0.3}
        />
      </instancedMesh>
      {/* rooftop AC units */}
      {data.slice(0, 24).map((b, i) => (
        <mesh key={i} position={[b.x + ((i * 7) % 5) - 2, b.h + 0.35, b.z + ((i * 3) % 4) - 1.5]} castShadow={shadows}>
          <boxGeometry args={[1.1, 0.7, 0.9]} />
          <meshStandardMaterial color="#232b3a" roughness={0.8} metalness={0.4} />
        </mesh>
      ))}
      {/* blinking aviation beacons on two tallest */}
      {tall[0] && (
        <mesh ref={beaconA} position={[tall[0].x, tall[0].h + 0.6, tall[0].z]}>
          <sphereGeometry args={[0.28, 10, 10]} />
          <meshBasicMaterial color="#ff2d55" transparent opacity={1} />
        </mesh>
      )}
      {tall[1] && (
        <mesh ref={beaconB} position={[tall[1].x, tall[1].h + 0.6, tall[1].z]}>
          <sphereGeometry args={[0.28, 10, 10]} />
          <meshBasicMaterial color="#ff2d55" transparent opacity={1} />
        </mesh>
      )}
      {/* neon signs along the boulevard */}
      {signTexs.map((tex, i) => (
        <mesh key={i} position={[SIGNS[i].x, SIGNS[i].y, SIGNS[i].z]} rotation={[0, Math.PI / 2.3, 0]}>
          <planeGeometry args={[7.5, 1.9]} />
          <meshBasicMaterial map={tex} transparent={false} />
        </mesh>
      ))}
    </>
  );
}

function Palms({ shadows }: { shadows: boolean }) {
  const trunks = useRef<THREE.InstancedMesh>(null);
  const fronds = useRef<THREE.InstancedMesh>(null);
  const nuts = useRef<THREE.InstancedMesh>(null);
  const spots = useMemo(() => {
    const pts: { x: number; z: number; s: number }[] = [];
    for (let i = 0; i < 48; i++) {
      const side = i % 2 === 0 ? -13.2 : 0.9;
      pts.push({ x: side + Math.sin(i * 12.9898) * 0.8, z: -92 + i * 3.9, s: 0.9 + ((i * 37) % 10) / 22 });
    }
    return pts;
  }, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const FRONDS_PER = 6;
  useFrame((s) => {
    if (trunks.current && !trunks.current.userData.ready) {
      spots.forEach((p, i) => {
        dummy.position.set(p.x, 1.7 * p.s, p.z);
        dummy.scale.set(p.s, p.s, p.s);
        dummy.rotation.set(0, 0, 0.04 * Math.sin(i));
        dummy.updateMatrix();
        trunks.current!.setMatrixAt(i, dummy.matrix);
      });
      trunks.current.instanceMatrix.needsUpdate = true;
      trunks.current.userData.ready = true;
    }
    if (fronds.current && !fronds.current.userData.ready) {
      let k = 0;
      spots.forEach((p) => {
        for (let f = 0; f < FRONDS_PER; f++) {
          const yaw = (f / FRONDS_PER) * Math.PI * 2;
          dummy.position.set(p.x + Math.cos(yaw) * 0.9 * p.s, 3.55 * p.s, p.z + Math.sin(yaw) * 0.9 * p.s);
          dummy.rotation.set(0.5, yaw, 0);
          dummy.scale.set(p.s * 0.55, p.s * 1.5, p.s * 0.28);
          dummy.updateMatrix();
          fronds.current!.setMatrixAt(k++, dummy.matrix);
        }
      });
      fronds.current.instanceMatrix.needsUpdate = true;
      fronds.current.userData.ready = true;
    }
    if (nuts.current && !nuts.current.userData.ready) {
      spots.forEach((p, i) => {
        dummy.position.set(p.x + 0.25 * p.s, 3.3 * p.s, p.z);
        dummy.scale.setScalar(p.s);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        nuts.current!.setMatrixAt(i, dummy.matrix);
      });
      nuts.current.instanceMatrix.needsUpdate = true;
      nuts.current.userData.ready = true;
    }
    if (fronds.current) fronds.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.35) * 0.015;
  });
  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, spots.length]} castShadow={shadows}>
        <cylinderGeometry args={[0.13, 0.24, 3.5, 7]} />
        <meshStandardMaterial color="#6b4f36" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={fronds} args={[undefined, undefined, spots.length * FRONDS_PER]} castShadow={shadows}>
        <coneGeometry args={[0.55, 2.4, 5]} />
        <meshStandardMaterial color="#1f7a4d" roughness={0.85} emissive="#0c3524" emissiveIntensity={0.55} />
      </instancedMesh>
      <instancedMesh ref={nuts} args={[undefined, undefined, spots.length]}>
        <sphereGeometry args={[0.16, 6, 6]} />
        <meshStandardMaterial color="#7a5c33" roughness={1} />
      </instancedMesh>
    </>
  );
}

function BeachProps({ shadows }: { shadows: boolean }) {
  const umbrellas = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        x: -21 + ((i * 29) % 9),
        z: -70 + i * 13,
        color: ['#ff5e7a', '#7df9ff', '#ffd166', '#d8ef79'][i % 4],
      })),
    []
  );
  return (
    <group>
      {umbrellas.map((u, i) => (
        <group key={i} position={[u.x, 0, u.z]}>
          <mesh position={[0, 1.1, 0]} castShadow={shadows}>
            <cylinderGeometry args={[0.05, 0.05, 2.2, 6]} />
            <meshStandardMaterial color="#e8e8ea" roughness={0.7} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <coneGeometry args={[1.4, 0.8, 8]} />
            <meshStandardMaterial color={u.color} roughness={0.8} emissive={u.color} emissiveIntensity={0.25} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const DISTRICTS = [
  { name: 'BACKEND BAY', x: -6, z: -60 },
  { name: 'RUST ROW', x: -6, z: -20 },
  { name: 'KERNEL KEYS', x: -6, z: 20 },
  { name: 'SHIPYARD', x: -6, z: 60 },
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
      const x = 9 + gx * 14 + (rand() - 0.5) * 3;
      const z = -86 + gz * 14 + (rand() - 0.5) * 4;
      const w = 7 + rand() * 4;
      const d = 7 + rand() * 4;
      boxes.push({ minX: x - w / 2 - 1.6, maxX: x + w / 2 + 1.6, minZ: z - d / 2 - 1.6, maxZ: z + d / 2 + 1.6 });
    }
  }
  return boxes;
})();

/* ---------------- golden gate bridge (procedural, lit for night) ---------------- */

function GoldenGateBridge3D() {
  const glowTex = useMemo(() => (typeof document === 'undefined' ? null : makeGlowTexture()), []);
  const cables = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const z = -110 + t * 220;
      const sag = Math.abs(t - 0.5) * 2;
      const y = 13.5 - sag * 7.5 + Math.pow(Math.abs(t - 0.5) * 2, 2) * 6.5;
      pts.push(new THREE.Vector3(-46, y, z));
    }
    return new THREE.CatmullRomCurve3(pts).getPoints(80);
  }, []);
  const lineGeo = useMemo(() => new THREE.BufferGeometry().setFromPoints(cables), [cables]);
  const lamps = useMemo(() => Array.from({ length: 24 }, (_, i) => -104 + i * 9), []);
  return (
    <group>
      {/* deck across the bay */}
      <mesh position={[-46, 4.2, 0]}>
        <boxGeometry args={[3.2, 0.7, 224]} />
        <meshStandardMaterial color="#7a2b16" roughness={0.6} metalness={0.35} emissive="#ff5a26" emissiveIntensity={0.32} />
      </mesh>
      {/* towers */}
      {[-55, 55].map((z) => (
        <group key={z} position={[-46, 0, z]}>
          <mesh position={[-1.1, 11, 0]}>
            <boxGeometry args={[0.9, 22, 0.9]} />
            <meshStandardMaterial color="#8a2f16" roughness={0.55} metalness={0.4} emissive="#ff5a26" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[1.1, 11, 0]}>
            <boxGeometry args={[0.9, 22, 0.9]} />
            <meshStandardMaterial color="#8a2f16" roughness={0.55} metalness={0.4} emissive="#ff5a26" emissiveIntensity={0.5} />
          </mesh>
          {[16.5, 12.5].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <boxGeometry args={[3.1, 0.9, 0.9]} />
              <meshStandardMaterial color="#8a2f16" roughness={0.55} metalness={0.4} emissive="#ff5a26" emissiveIntensity={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 22.6, 0]}>
            <sphereGeometry args={[0.35, 10, 10]} />
            <meshBasicMaterial color="#ffb36b" />
          </mesh>
          {glowTex && (
            <sprite position={[0, 22.6, 0]} scale={[7, 7, 1]}>
              <spriteMaterial map={glowTex} color="#ff8a4d" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
          )}
        </group>
      ))}
      {/* main cable */}
      <line>
        <primitive object={lineGeo} attach="geometry" />
        <lineBasicMaterial attach="material" color="#ffb36b" transparent opacity={0.9} />
      </line>
      {/* suspender + deck lamps */}
      {lamps.map((z) => (
        <mesh key={z} position={[-46, 5.1, z]}>
          <sphereGeometry args={[0.14, 8, 8]} />
          <meshBasicMaterial color="#ffd9a0" />
        </mesh>
      ))}
      {glowTex &&
        lamps.filter((_, i) => i % 3 === 0).map((z) => (
          <sprite key={z} position={[-46, 5.4, z]} scale={[4.5, 4.5, 1]}>
            <spriteMaterial map={glowTex} color="#ff9d5c" transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
          </sprite>
        ))}
    </group>
  );
}

/* ---------------- traffic ---------------- */

export const trafficState: { x: number; z: number }[] = [];

function Traffic({ shadows, count = 6 }: { shadows: boolean; count?: number }) {
  const group = useRef<THREE.Group>(null);
  const glowTex = useMemo(() => (typeof document === 'undefined' ? null : makeGlowTexture()), []);
  const cars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        lane: i % 2 === 0 ? -8.4 : -3.6,
        z: -80 + i * 28,
        speed: 7 + (i % 3) * 2.5,
        color: ['#5b2333', '#1e3a5f', '#4a4a12', '#2d3a4a', '#3a1e4a', '#5f2d12'][i % 6],
        trim: ['#ff5e7a', '#7df9ff', '#ffd166', '#c4b5fd', '#d8ef79', '#ff9f1c'][i % 6],
      })),
    [count]
  );
  useFrame((_, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    group.current.children.forEach((car, i) => {
      const cfg = cars[i];
      cfg.z += cfg.speed * dt * (cfg.lane < -6 ? 1 : -1);
      if (cfg.z > 95) cfg.z = -95;
      if (cfg.z < -95) cfg.z = 95;
      car.position.set(cfg.lane, 0, cfg.z);
      trafficState[i] = { x: cfg.lane, z: cfg.z };
    });
  });
  return (
    <group ref={group}>
      {cars.map((c, i) => (
        <group key={i} position={[c.lane, 0, c.z]} rotation={[0, c.lane < -6 ? 0 : Math.PI, 0]}>
          <mesh position={[0, 0.52, 0]} castShadow={shadows}>
            <boxGeometry args={[1.75, 0.55, 3.9]} />
            <meshStandardMaterial color={c.color} metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.88, -0.15]}>
            <boxGeometry args={[1.45, 0.45, 1.9]} />
            <meshStandardMaterial color="#101825" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.36, 0]}>
            <boxGeometry args={[1.8, 0.07, 3.95]} />
            <meshBasicMaterial color={c.trim} />
          </mesh>
          <mesh position={[-0.55, 0.5, 1.97]}>
            <boxGeometry args={[0.35, 0.14, 0.06]} />
            <meshBasicMaterial color="#fff6c9" />
          </mesh>
          <mesh position={[0.55, 0.5, 1.97]}>
            <boxGeometry args={[0.35, 0.14, 0.06]} />
            <meshBasicMaterial color="#fff6c9" />
          </mesh>
          <mesh position={[0, 0.55, -1.97]}>
            <boxGeometry args={[1.5, 0.13, 0.06]} />
            <meshBasicMaterial color="#ff2d55" />
          </mesh>
          {glowTex && (
            <sprite position={[0, 0.5, 2.4]} scale={[3.2, 1.4, 1]}>
              <spriteMaterial map={glowTex} color="#ffe9b8" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
          )}
        </group>
      ))}
    </group>
  );
}

/* ---------------- hero car ---------------- */

function DriftSmoke({ carRef }: { carRef: React.RefObject<THREE.Group | null> }) {
  const ref = useRef<THREE.Points>(null);
  const N = 110;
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
    const active = (gameState.drift || (driveInput.boost && driveInput.forward)) && Math.abs(gameState.speedKmh) > 28;
    if (active) {
      for (let k = 0; k < 3; k++) {
        const i = data.head;
        data.head = (data.head + 1) % N;
        data.pos[i * 3] = p.x + (Math.random() - 0.5) * 1.7;
        data.pos[i * 3 + 1] = 0.35;
        data.pos[i * 3 + 2] = p.z + (Math.random() - 0.5) * 1.7 - 1.2;
        data.vel[i] = { x: (Math.random() - 0.5) * 1.6, y: 1 + Math.random() * 1.6, z: (Math.random() - 0.5) * 1.6, life: 1 };
      }
    }
    for (let i = 0; i < N; i++) {
      if (data.vel[i].life <= 0) continue;
      data.vel[i].life -= dt * 1.05;
      data.pos[i * 3] += data.vel[i].x * dt;
      data.pos[i * 3 + 1] += data.vel[i].y * dt;
      data.pos[i * 3 + 2] += data.vel[i].z * dt;
      if (data.vel[i].life <= 0) data.pos[i * 3 + 1] = -10;
    }
    (ref.current.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffb3c1" size={0.6} transparent opacity={0.38} depthWrite={false} />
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
  onMove: () => void;
}) {
  const car = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const flameL = useRef<THREE.Mesh>(null);
  const flameR = useRef<THREE.Mesh>(null);
  const beamMat = useRef<THREE.MeshBasicMaterial>(null);
  const st = useRef({ x: -6, z: 34, heading: Math.PI, speed: 0 });
  const camPos = useMemo(() => new THREE.Vector3(-6, 3.6, 26), []);
  const lookAt = useMemo(() => new THREE.Vector3(), []);
  useDriveKeys();

  useFrame((frame, delta) => {
    const s = st.current;
    const dt = Math.min(delta, 0.05);

    if (!gameState.started) {
      // attract mode: slow cinematic orbit around parked car
      const t = frame.clock.elapsedTime * 0.22;
      const r = 11;
      camPos.set(s.x + Math.sin(t) * r, 3.4 + Math.sin(t * 0.6) * 0.7, s.z + Math.cos(t) * r);
      frame.camera.position.lerp(camPos, 0.03);
      lookAt.set(s.x, 1.2, s.z);
      frame.camera.lookAt(lookAt);
      if (car.current) {
        car.current.position.set(s.x, 0, s.z);
        car.current.rotation.y = s.heading;
      }
      return;
    }

    if (gameState.resetRequested) {
      gameState.resetRequested = false;
      s.x = -6;
      s.z = 30;
      s.heading = Math.PI;
      s.speed = 0;
    }

    const boosting = driveInput.boost && driveInput.forward;
    const maxSpeed = boosting ? 44 : 26;
    const accel = driveInput.forward ? (boosting ? 36 : 24) : 0;
    const brake = driveInput.back ? 32 : 0;
    s.speed += (accel - brake - s.speed * 0.55) * dt;
    if (!driveInput.forward && !driveInput.back) s.speed *= 1 - 0.45 * dt;
    s.speed = THREE.MathUtils.clamp(s.speed, -10, maxSpeed);

    const steerInput = (driveInput.left ? 1 : 0) - (driveInput.right ? 1 : 0);
    const driftingNow = Math.abs(s.speed) > 12 && steerInput !== 0;
    const grip = driftingNow ? 0.62 : 1;
    if (Math.abs(s.speed) > 0.15) {
      const spdF = Math.min(Math.abs(s.speed) / 14, 1.35);
      s.heading += steerInput * dt * (2.5 + spdF) * grip;
    }
    gameState.drift = driftingNow;

    s.x += Math.sin(s.heading) * s.speed * dt;
    s.z += Math.cos(s.heading) * s.speed * dt;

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
        if (Math.abs(s.speed) > 8) {
          gameState.score = Math.max(0, gameState.score - 25);
          gameState.toast = 'WALL HIT -25';
          gameState.toastAt = Date.now();
          gameState.toastId += 1;
          bumpGame();
        }
        s.speed *= 0.5;
        cameraShake.v = Math.min(cameraShake.v + 0.7, 1.2);
      }
    }
    for (let i = 0; i < trafficState.length; i++) {
      const t = trafficState[i];
      if (!t) continue;
      const dx = Math.abs(s.x - t.x);
      const dz = Math.abs(s.z - t.z);
      if (dx < 1.9 && dz < 3.4 && Math.abs(s.speed) > 4) {
        gameState.score = Math.max(0, gameState.score - 10);
        gameState.toast = 'TRAFFIC HIT -10';
        gameState.toastAt = Date.now();
        gameState.toastId += 1;
        bumpGame();
        s.speed *= 0.45;
        cameraShake.v = Math.min(cameraShake.v + 0.5, 1.0);
        s.x += (s.x < t.x ? -1 : 1) * 0.6;
      }
    }
    s.x = THREE.MathUtils.clamp(s.x, -13, 60);
    s.z = THREE.MathUtils.clamp(s.z, -95, 95);

    if (car.current) {
      car.current.position.set(s.x, 0, s.z);
      car.current.rotation.y = s.heading;
      const targetRoll = -steerInput * 0.075 * Math.min(Math.abs(s.speed) / 9, 1);
      car.current.rotation.z = THREE.MathUtils.lerp(car.current.rotation.z, targetRoll, 0.18);
      car.current.rotation.x = THREE.MathUtils.lerp(car.current.rotation.x, boosting ? -0.035 : 0, 0.1);
    }
    if (wheels.current) {
      wheels.current.children.forEach((w, i) => {
        w.rotation.x += (s.speed / 0.34) * dt;
        if (i < 2) w.rotation.y = steerInput * 0.42;
      });
    }
    if (glowMat.current) glowMat.current.opacity = 0.42 + Math.min(Math.abs(s.speed) / 22, 1) * 0.4;
    const flameOn = boosting && Math.abs(s.speed) > 6;
    if (flameL.current) {
      flameL.current.visible = flameOn;
      flameL.current.scale.set(1, 1, 0.7 + Math.random() * 0.9);
    }
    if (flameR.current) {
      flameR.current.visible = flameOn;
      flameR.current.scale.set(1, 1, 0.7 + Math.random() * 0.9);
    }
    if (beamMat.current) beamMat.current.opacity = 0.1 + Math.min(Math.abs(s.speed) / 26, 1) * 0.1;

    // cameras
    const idle = performance.now() - lastInputAt.t > 7000 && Math.abs(s.speed) < 1.5;
    if (gameState.camera === 'hood') {
      camPos.set(s.x + Math.sin(s.heading) * 0.4, 1.35, s.z + Math.cos(s.heading) * 0.4);
      frame.camera.position.lerp(camPos, 1 - Math.pow(0.0001, dt));
      lookAt.set(s.x + Math.sin(s.heading) * 30, 1.1, s.z + Math.cos(s.heading) * 30);
      frame.camera.lookAt(lookAt);
    } else if (idle) {
      const t = frame.clock.elapsedTime * 0.3;
      camPos.set(s.x + Math.sin(t) * 9, 2.8, s.z + Math.cos(t) * 9);
      frame.camera.position.lerp(camPos, 1 - Math.pow(0.005, dt));
      lookAt.set(s.x, 1.1, s.z);
      frame.camera.lookAt(lookAt);
    } else {
      cameraShake.v *= 1 - Math.min(dt * 3.2, 0.9);
      const camDist = 8.6 + Math.min(Math.abs(s.speed) / 30, 1) * 1.8;
      const camH = 3.5 + Math.min(Math.abs(s.speed) / 30, 1) * 0.55;
      const lateral = -steerInput * Math.min(Math.abs(s.speed) / 14, 1) * 1.1;
      const tx = s.x - Math.sin(s.heading) * camDist + Math.cos(s.heading) * lateral;
      const tz = s.z - Math.cos(s.heading) * camDist - Math.sin(s.heading) * lateral;
      const shake = cameraShake.v * 0.35 + (boosting ? 0.045 : 0);
      camPos.set(
        tx + (Math.random() - 0.5) * shake,
        camH + (Math.random() - 0.5) * shake,
        tz + (Math.random() - 0.5) * shake
      );
      frame.camera.position.lerp(camPos, 1 - Math.pow(0.0008, dt));
      lookAt.set(s.x + Math.sin(s.heading) * 5.5, 1.15, s.z + Math.cos(s.heading) * 5.5);
      frame.camera.lookAt(lookAt);
    }
    const cam = frame.camera as THREE.PerspectiveCamera;
    const targetFov = gameState.camera === 'hood' ? 70 : boosting ? 73 : 62;
    if (Math.abs((cam.fov ?? 62) - targetFov) > 0.15) {
      cam.fov = THREE.MathUtils.lerp(cam.fov ?? 62, targetFov, 0.08);
      cam.updateProjectionMatrix();
    }

    let district = 'OCEAN DRIVE';
    let best = 1e9;
    DISTRICTS.forEach((d, idx) => {
      const dist = Math.hypot(d.x - s.x, d.z - s.z);
      if (dist < best) {
        best = dist;
        district = d.name;
      }
      if (idx === gameState.checkpoint % DISTRICTS.length && dist < 5.2) {
        gameState.checkpoint += 1;
        const pts = boosting ? 250 : 100;
        gameState.score += pts;
        gameState.toast = `CHECKPOINT +${pts} — ${d.name}`;
        gameState.toastAt = Date.now();
        gameState.toastId += 1;
        bumpGame();
        if (gameState.checkpoint % DISTRICTS.length === 0) gameState.lap += 1;
      }
    });
    const kmh = Math.abs(s.speed) * 3.6;
    gameState.speedKmh = kmh;
    gameState.district = best < 26 ? district : 'OCEAN DRIVE';
    playerPos.x = s.x;
    playerPos.z = s.z;
    onMove();
  });

  return (
    <>
      <group ref={car} position={[-6, 0, 34]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
          <planeGeometry args={[3.8, 5.6]} />
          <meshBasicMaterial ref={glowMat} color={accent} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        {/* lower body */}
        <mesh position={[0, 0.5, 0.1]} castShadow={shadows}>
          <boxGeometry args={[1.95, 0.5, 4.35]} />
          <meshPhysicalMaterial color="#0c0f16" metalness={0.9} roughness={0.22} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.6} />
        </mesh>
        {/* nose wedge */}
        <mesh position={[0, 0.42, 2.15]} castShadow={shadows}>
          <boxGeometry args={[1.8, 0.34, 0.7]} />
          <meshPhysicalMaterial color="#0c0f16" metalness={0.9} roughness={0.22} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.6} />
        </mesh>
        {/* glass canopy */}
        <mesh position={[0, 0.92, -0.25]}>
          <boxGeometry args={[1.5, 0.46, 2.0]} />
          <meshPhysicalMaterial color="#1c3a5e" metalness={1} roughness={0.05} transparent opacity={0.9} clearcoat={1} envMapIntensity={2.0} />
        </mesh>
        {/* side skirts */}
        {[-1.02, 1.02].map((x) => (
          <mesh key={x} position={[x, 0.32, 0]}>
            <boxGeometry args={[0.1, 0.18, 3.4]} />
            <meshBasicMaterial color={accent} />
          </mesh>
        ))}
        {/* neon front blade */}
        <mesh position={[0, 0.38, 2.5]}>
          <boxGeometry args={[1.85, 0.07, 0.08]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        {/* spoiler */}
        {[-0.7, 0.7].map((x) => (
          <mesh key={x} position={[x, 0.95, -2.0]}>
            <boxGeometry args={[0.09, 0.4, 0.3]} />
            <meshStandardMaterial color="#0c0f16" metalness={0.8} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0, 1.16, -2.0]} castShadow={shadows}>
          <boxGeometry args={[1.9, 0.09, 0.5]} />
          <meshStandardMaterial color="#0c0f16" metalness={0.85} roughness={0.3} envMapIntensity={1.1} />
        </mesh>
        {/* mirrors */}
        {[-1.05, 1.05].map((x) => (
          <mesh key={x} position={[x, 0.85, 0.6]}>
            <boxGeometry args={[0.22, 0.12, 0.18]} />
            <meshStandardMaterial color="#0c0f16" metalness={0.8} roughness={0.4} />
          </mesh>
        ))}
        {/* headlights */}
        <mesh position={[-0.62, 0.5, 2.5]}>
          <boxGeometry args={[0.44, 0.15, 0.07]} />
          <meshBasicMaterial color="#fff6c9" />
        </mesh>
        <mesh position={[0.62, 0.5, 2.5]}>
          <boxGeometry args={[0.44, 0.15, 0.07]} />
          <meshBasicMaterial color="#fff6c9" />
        </mesh>
        {/* headlight beams */}
        <mesh position={[0, 0.45, 6.5]} rotation={[Math.PI / 2.25, 0, 0]}>
          <coneGeometry args={[2.2, 9, 12, 1, true]} />
          <meshBasicMaterial ref={beamMat} color="#ffedb0" transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
        </mesh>
        {/* full-width taillight bar */}
        <mesh position={[0, 0.58, -2.19]}>
          <boxGeometry args={[1.75, 0.13, 0.07]} />
          <meshBasicMaterial color="#ff2d55" />
        </mesh>
        {/* exhausts + boost flames */}
        {[-0.35, 0.35].map((x, i) => (
          <group key={x} position={[x, 0.32, -2.2]}>
            <mesh>
              <cylinderGeometry args={[0.09, 0.11, 0.25, 10]} />
              <meshStandardMaterial color="#2a2f3a" metalness={0.9} roughness={0.3} />
            </mesh>
            <mesh ref={i === 0 ? flameL : flameR} position={[0, 0, -0.45]} rotation={[Math.PI / 2, 0, 0]} visible={false}>
              <coneGeometry args={[0.13, 0.9, 8]} />
              <meshBasicMaterial color="#7df9ff" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
          </group>
        ))}
        {/* wheels: tire + neon rim + spokes */}
        <group ref={wheels}>
          {[
            [-0.98, 1.4],
            [0.98, 1.4],
            [-0.98, -1.4],
            [0.98, -1.4],
          ].map(([x, z], i) => (
            <group key={i} position={[x, 0.36, z]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.36, 0.36, 0.3, 18]} />
                <meshStandardMaterial color="#07080b" roughness={0.6} metalness={0.45} />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.19, 0.19, 0.32, 5]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
          ))}
        </group>
        <pointLight position={[0, 1.4, 3.2]} intensity={30} distance={26} color="#ffe9b8" />
        <spotLight position={[0, 1.1, 2.2]} angle={0.55} penumbra={0.7} intensity={120} distance={34} color="#ffedd0" />
        <pointLight position={[0, 0.7, -2.4]} intensity={10} distance={9} color="#ff2d55" />
      </group>
      <DriftSmoke carRef={car} />
    </>
  );
}

const ringScaleTarget = new THREE.Vector3();
function NextRingBeacon({ accent }: { accent: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const glowTex = useMemo(() => (typeof document === 'undefined' ? null : makeGlowTexture()), []);
  useFrame((st) => {
    const d = DISTRICTS[gameState.checkpoint % DISTRICTS.length];
    if (ref.current) {
      ref.current.position.set(d.x, 8, d.z);
      const m = ref.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.10 + Math.abs(Math.sin(st.clock.elapsedTime * 2.4)) * 0.08;
    }
  });
  return (
    <group>
      <mesh ref={ref} position={[-6, 8, -60]}>
        <cylinderGeometry args={[1.9, 2.6, 26, 20, 1, true]} />
        <meshBasicMaterial color={accent} transparent opacity={0.14} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} fog={false} />
      </mesh>
      {glowTex && <sprite position={[-6, 1.8, -60]} scale={[0, 0, 1]}><spriteMaterial map={glowTex} color={accent} transparent opacity={0} depthWrite={false} /></sprite>}
    </group>
  );
}

function CheckpointRings({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!group.current) return;
    const t = s.clock.elapsedTime;
    group.current.children.forEach((district, i) => {
      const active = i === gameState.checkpoint % DISTRICTS.length;
      district.rotation.y += active ? 0.04 : 0.008;
      const target = active ? 1.2 : 0.85;
      district.scale.lerp(ringScaleTarget.set(target, target, target), 0.06);
      district.children.forEach((node) => {
        const mesh = node as THREE.Mesh;
        const material = mesh.material as THREE.MeshBasicMaterial | undefined;
        if (material) material.opacity = active ? 0.95 : 0.3;
        if (mesh.geometry?.type === 'TorusGeometry') {
          mesh.position.y = 1.6 + Math.sin(t * 2 + i * 1.7) * 0.28;
        }
      });
    });
  });
  return (
    <group ref={group}>
      {DISTRICTS.map((d) => (
        <group key={d.name} position={[d.x, 0, d.z]}>
          <mesh position={[0, 1.6, 0]}>
            <torusGeometry args={[1.5, 0.11, 10, 40]} />
            <meshBasicMaterial color={accent} transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
            <ringGeometry args={[1.1, 1.7, 40]} />
            <meshBasicMaterial color={accent} transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------------- audio: procedural engine + skid + chime ---------------- */

function EngineAudio() {
  const refs = useRef<{
    ctx: AudioContext | null;
    osc: OscillatorNode | null;
    sub: OscillatorNode | null;
    gain: GainNode | null;
    skidGain: GainNode | null;
    lastCheckpoint: number;
  }>({ ctx: null, osc: null, sub: null, gain: null, skidGain: null, lastCheckpoint: 0 });
  useFrame(() => {
    const r = refs.current;
    if (gameState.muted || typeof window === 'undefined' || !gameState.started || document.hidden) {
      if (r.gain) r.gain.gain.value = 0;
      if (r.skidGain) r.skidGain.gain.value = 0;
      return;
    }
    try {
      if (!r.ctx) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        r.ctx = new Ctx();
        const filter = r.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 750;
        r.gain = r.ctx.createGain();
        r.gain.gain.value = 0;
        r.osc = r.ctx.createOscillator();
        r.osc.type = 'sawtooth';
        r.sub = r.ctx.createOscillator();
        r.sub.type = 'square';
        const subGain = r.ctx.createGain();
        subGain.gain.value = 0.4;
        r.osc.connect(filter);
        r.sub.connect(subGain);
        subGain.connect(filter);
        filter.connect(r.gain);
        r.gain.connect(r.ctx.destination);
        r.osc.start();
        r.sub.start();
        // skid noise loop
        const len = r.ctx.sampleRate;
        const buf = r.ctx.createBuffer(1, len, r.ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
        const noise = r.ctx.createBufferSource();
        noise.buffer = buf;
        noise.loop = true;
        const bp = r.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 900;
        bp.Q.value = 1.2;
        r.skidGain = r.ctx.createGain();
        r.skidGain.gain.value = 0;
        noise.connect(bp);
        bp.connect(r.skidGain);
        r.skidGain.connect(r.ctx.destination);
        noise.start();
        r.lastCheckpoint = gameState.checkpoint;
      }
      if (r.ctx.state === 'suspended') void r.ctx.resume();
      const f = 50 + Math.min(gameState.speedKmh, 110) * 2.6 + (driveInput.boost ? 46 : 0);
      if (r.osc) r.osc.frequency.value = f;
      if (r.sub) r.sub.frequency.value = f * 0.5;
      if (r.gain) r.gain.gain.value = 0.032;
      if (r.skidGain) r.skidGain.gain.value = gameState.drift ? 0.05 : 0;
      if (gameState.checkpoint !== r.lastCheckpoint) {
        r.lastCheckpoint = gameState.checkpoint;
        const t0 = r.ctx.currentTime;
        [880, 1318].forEach((freq, i) => {
          const o = r.ctx!.createOscillator();
          const g = r.ctx!.createGain();
          o.type = 'triangle';
          o.frequency.value = freq;
          g.gain.setValueAtTime(0.0001, t0 + i * 0.09);
          g.gain.exponentialRampToValueAtTime(0.12, t0 + i * 0.09 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.09 + 0.22);
          o.connect(g);
          g.connect(r.ctx!.destination);
          o.start(t0 + i * 0.09);
          o.stop(t0 + i * 0.09 + 0.25);
        });
      }
    } catch {
      // audio unavailable — stay silent
    }
  });
  return null;
}

/* ---------------- HUD ---------------- */

function Minimap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const id = window.setInterval(() => {
      const c = canvasRef.current;
      if (!c) return;
      const g = c.getContext('2d');
      if (!g) return;
      g.clearRect(0, 0, 120, 120);
      g.fillStyle = 'rgba(2,2,8,0.72)';
      g.fillRect(0, 0, 120, 120);
      g.fillStyle = 'rgba(255,94,122,0.28)';
      g.fillRect(0, 0, 20, 120);
      g.fillStyle = 'rgba(232,232,234,0.5)';
      g.fillRect(28, 0, 5, 120);
      DISTRICTS.forEach((d, i) => {
        const x = ((d.x + 14) / 76) * 120;
        const z = ((d.z + 96) / 192) * 120;
        const next = i === gameState.checkpoint % DISTRICTS.length;
        g.fillStyle = next ? '#d8ef79' : '#fff';
        g.beginPath();
        g.arc(x, z, next ? 4 : 2.5, 0, Math.PI * 2);
        g.fill();
      });
      const px = ((playerPos.x + 14) / 76) * 120;
      const pz = ((playerPos.z + 96) / 192) * 120;
      g.fillStyle = '#ff5e7a';
      g.beginPath();
      g.arc(px, pz, 4, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.7)';
      g.lineWidth = 1;
      g.beginPath();
      g.arc(px, pz, 6, 0, Math.PI * 2);
      g.stroke();
    }, 200);
    return () => window.clearInterval(id);
  }, []);
  return (
    <canvas
      ref={canvasRef}
      width={120}
      height={120}
      className="pointer-events-none rounded-lg border border-white/15 opacity-95"
      aria-label="Vice Bay minimap"
    />
  );
}

const playerPos = { x: -6, z: 34 };

function Speedo({ speed, accent }: { speed: number; accent: string }) {
  const max = 110;
  const frac = Math.min(speed / max, 1);
  const C = 2 * Math.PI * 26;
  return (
    <div className="relative h-20 w-20">
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
        <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r="26"
          fill="none"
          stroke={accent}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - frac)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-lg font-bold leading-none text-white">{Math.round(speed)}</span>
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-zinc-400">km/h</span>
      </div>
    </div>
  );
}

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
    touchInput();
    driveInput[key] = v;
  };
  const [muted, setMuted] = React.useState(gameState.muted);
  const [cam, setCam] = React.useState<CameraMode>(gameState.camera);
  const next = DISTRICTS[gameState.checkpoint % DISTRICTS.length]?.name ?? district;
  const showToast = Date.now() - gameState.toastAt < 2000 && gameState.toast !== '';
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 to-transparent" />

      <div className="relative flex items-start justify-between gap-2">
        <div className="pointer-events-auto rounded-xl border border-white/10 bg-black/60 px-4 py-3 shadow-2xl backdrop-blur-xl">
          <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-400">
            Vice Bay // free drive
          </div>
          <div className="mt-1 font-display text-xl font-semibold tracking-tight text-white">{district}</div>
          <div className="mt-1 flex items-center gap-3 font-mono text-[10px] text-zinc-400">
            <span>
              SCORE <span className="text-white">{gameState.score}</span>
            </span>
            <span>
              LAP <span className="text-white">{gameState.lap}</span>
            </span>
            <span>
              RING <span style={{ color: accent }}>{(gameState.checkpoint % DISTRICTS.length) + 1}/4</span>
            </span>
          </div>
          <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
            Next → <span style={{ color: accent }}>{next}</span> · WASD · SHIFT boost · R reset · C cam
          </div>
          <div className="mt-1 font-mono text-[11px] font-bold sm:hidden" style={{ color: accent }}>
            {Math.round(speed)} km/h
          </div>
          {gameState.drift && (
            <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#ff5e7a]">
              DRIFT
            </div>
          )}
        </div>
        <div className="flex items-start gap-2">
          <div className="pointer-events-auto hidden sm:block">
            <Speedo speed={speed} accent={accent} />
          </div>
          <div className="flex flex-col items-end gap-2">
            <Minimap />
            <div className="pointer-events-auto flex items-center gap-1 rounded-lg border border-white/10 bg-black/60 p-1 backdrop-blur-xl">
              {(['cinematic', 'balanced', 'performance'] as QualityMode[]).map((q) => (
                <button
                  key={q}
                  onClick={(e) => { onQuality(q); e.currentTarget.blur(); }}
                  className={`rounded px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
                    quality === q ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {q.slice(0, 3)}
                </button>
              ))}
              <span className="px-1 font-mono text-[9px] text-zinc-500">{fps}fps</span>
              <button
                onClick={(e) => {
                  gameState.muted = !gameState.muted;
                  setMuted(gameState.muted);
                  bumpGame();
                  e.currentTarget.blur();
                }}
                className="rounded px-2 py-1 font-mono text-[9px] text-zinc-300 hover:text-white"
                aria-label="toggle sound"
              >
                {muted ? 'Muted' : 'Sound'}
              </button>
              <button
                onClick={(e) => {
                  const nextCam: CameraMode = gameState.camera === 'chase' ? 'hood' : 'chase';
                  gameState.camera = nextCam;
                  setCam(nextCam);
                  bumpGame();
                  e.currentTarget.blur();
                }}
                className="rounded px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300 hover:text-white"
                aria-label="toggle camera"
              >
                {cam === 'chase' ? 'Chase' : 'Hood'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="pointer-events-none absolute left-1/2 top-20 -translate-x-1/2">
          <div
            className="rounded-full border px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black shadow-2xl"
            style={{ backgroundColor: accent }}
          >
            {gameState.toast}
          </div>
        </div>
      )}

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
            onContextMenu={(e) => e.preventDefault()}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function StartOverlay() {
  useSyncExternalStore(subscribeGame, getGameVersion);
  const btnRef = React.useRef<HTMLButtonElement>(null);
  const start = React.useCallback(() => {
    if (gameState.started) return;
    gameState.started = true;
    gameState.muted = false;
    lastInputAt.t = performance.now();
    bumpGame();
  }, []);

  React.useEffect(() => {
    if (gameState.started) return;
    btnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.code === 'Enter' || e.code === 'NumpadEnter') {
        e.preventDefault();
        start();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [start]);

  if (gameState.started) return null;
  return (
    <div
      className="absolute inset-0 z-30 flex items-center justify-center bg-black/45 p-6 backdrop-blur-[2px] pointer-events-auto"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) start();
      }}
    >
      <div className="max-w-md rounded-2xl border border-white/15 bg-black/75 p-8 text-center shadow-2xl backdrop-blur-xl">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#ff5e7a]">Vice Bay // sunset strip</div>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
          VICE<span className="text-[#ff5e7a]">BAY</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          Original synthwave free-drive. Thread the glowing rings in order — BACKEND BAY → RUST ROW → KERNEL KEYS →
          SHIPYARD — to stack score and laps.
        </p>
        <button
          ref={btnRef}
          type="button"
          onClick={start}
          className="mt-5 w-full rounded-full bg-[#ff5e7a] px-6 py-3.5 font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-black transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
        >
          Start engine
        </button>
        <div className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
          Enter or click to start · WASD / arrows · SHIFT boost · R reset · C camera · M mute
        </div>
      </div>
    </div>
  );
}

function PostChain({
  quality,
  q,
}: {
  quality: QualityMode;
  q: (typeof QUALITY)[QualityMode];
}) {
  const gl = useThree((state) => state.gl);
  // Half-float colour buffers need EXT_color_buffer_float. Without it the composer
  // can present a black frame, so fall back to LDR instead of failing silently.
  const halfFloat = React.useMemo(() => {
    const ctx = gl.getContext() as WebGL2RenderingContext | WebGLRenderingContext;
    if (!ctx) return false;
    const ext = (ctx.getExtension('EXT_color_buffer_half_float') ||
      ctx.getExtension('EXT_color_buffer_float')) as unknown;
    return !!ext;
  }, [gl]);

  return (
    <EffectComposer
      key={`${quality}-${halfFloat ? 'hdr' : 'ldr'}`}
      multisampling={q.shadows ? 4 : 0}
      frameBufferType={halfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType}
    >
      {q.shadows ? null : <SMAA />}
      <Bloom intensity={q.bloom * 1.1} luminanceThreshold={0.72} luminanceSmoothing={0.32} mipmapBlur radius={0.72} />
      {quality !== 'performance' && <Noise opacity={0.05} />}
      <Vignette darkness={0.62} offset={0.22} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}

const QUALITY: Record<QualityMode, { dpr: [number, number]; shadows: boolean; fogNear: number; fogFar: number; bloom: number }> = {
  cinematic: { dpr: [1, 1.75], shadows: true, fogNear: 46, fogFar: 165, bloom: 1.05 },
  balanced: { dpr: [1, 1.5], shadows: false, fogNear: 36, fogFar: 130, bloom: 0.85 },
  performance: { dpr: [1, 1], shadows: false, fogNear: 28, fogFar: 100, bloom: 0.6 },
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
  const [, setHud] = React.useState(0);
  useSyncExternalStore(subscribeGame, getGameVersion);
  const fpsRef = useRef(60);
  const autoDropped = useRef(false);
  useEffect(() => {
    const id = window.setInterval(() => setHud((n) => (n + 1) % 1000), 120);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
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
    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);
  useEffect(() => {
    if (!autoDropped.current && quality === 'cinematic' && fpsRef.current > 0 && fpsRef.current < 36) {
      autoDropped.current = true;
      onQuality('balanced');
    }
  });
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
  const q = QUALITY[quality];
  const [webglReady, setWebglReady] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const [hidden, setHidden] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  // Idle-gate WebGL: first paint / LCP never waits on shader compile
  React.useEffect(() => {
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        setWebglReady(true);
      }
    };
    if (document.readyState === 'complete') {
      if ('requestIdleCallback' in window) {
        (window as unknown as { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback(go, { timeout: 1200 });
      }
      const fallback = window.setTimeout(go, 500);
      return () => window.clearTimeout(fallback);
    }
    const onLoad = () => window.setTimeout(go, 600);
    window.addEventListener('load', onLoad, { once: true });
    const fallback = window.setTimeout(go, 4500);
    return () => {
      window.removeEventListener('load', onLoad);
      window.clearTimeout(fallback);
    };
  }, []);

  React.useEffect(() => {
    const clearInput = () => {
      driveInput.forward = driveInput.back = driveInput.left = driveInput.right = driveInput.boost = false;
    };
    const vis = () => {
      setHidden(document.hidden);
      if (document.hidden) clearInput();
    };
    setHidden(document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, []);

  // Observe the real root element (not a document lookup), after the node exists.
  // rootMargin keeps the loop alive through small scroll jitter; a visible element
  // can never leave the scene stuck on 'never'.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setInView(true);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          driveInput.forward = driveInput.back = driveInput.left = driveInput.right = driveInput.boost = false;
        }
      },
      { threshold: 0, rootMargin: '240px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [webglReady]);

  if (reduced) {
    return (
      <div className="grid h-full w-full place-items-center bg-gradient-to-b from-[#060313] via-[#521a68] to-[#ff5e7a] p-8 text-center">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">Vice Bay // static poster</div>
          <div className="mt-2 font-display text-3xl text-white">Sunset drive paused for reduced motion.</div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      id="vice-bay-canvas"
      tabIndex={-1}
      onPointerDown={() => rootRef.current?.focus({ preventScroll: true })}
      className="relative h-full w-full outline-none"
    >
      {!webglReady ? (
        <div className="grid h-full w-full place-items-center bg-gradient-to-b from-[#060313] via-[#521a68] to-[#ff5e7a]">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/85">Warming up Vice Bay…</div>
        </div>
      ) : (
      <Canvas
        frameloop={!hidden && inView ? 'always' : 'never'}
        dpr={q.dpr}
        shadows={q.shadows ? true : false}
        camera={{ position: [-6, 3.6, 26], fov: 62, near: 0.1, far: 400 }}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor('#060313');
          gl.toneMapping = THREE.NoToneMapping;
          if (q.shadows) {
            gl.shadowMap.enabled = true;
            gl.shadowMap.type = THREE.PCFSoftShadowMap;
          }
        }}
      >
        <fog attach="fog" args={['#2c1038', q.fogNear, q.fogFar]} />
        <hemisphereLight args={['#9a86ff', '#1a0b1e', 1.0]} />
        <directionalLight
          position={[-24, 22, -36]}
          intensity={2.4}
          color="#ffb36b"
          castShadow={q.shadows}
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-60}
          shadow-camera-right={60}
          shadow-camera-top={60}
          shadow-camera-bottom={-60}
        />
        <pointLight position={[-6, 7, 20]} intensity={60} distance={55} color={accent} />
        <directionalLight position={[30, 14, 40]} intensity={0.7} color="#7df9ff" />
        <Env />
        <SunsetDome />
        <LiquidRibbons />
        <AtmosphericDust count={q.shadows ? 180 : 80} />
        <Clouds />
        <Ocean />
        <GoldenGateBridge3D />
        <NextRingBeacon accent={accent} />
        <Ground />
        <StreetLamps />
        <CityBlocks accent={accent} shadows={q.shadows} />
        <Palms shadows={q.shadows} />
        <BeachProps shadows={q.shadows} />
        <Traffic shadows={q.shadows} count={quality === 'cinematic' ? 6 : quality === 'balanced' ? 4 : 3} />
        <CheckpointRings accent={accent} />
        <StreetCar accent={accent} shadows={q.shadows} onMove={() => {}} />
        <EngineAudio />
        <PostChain quality={quality} q={q} />
      </Canvas>
      )}
      <HudBridge accent={accent} quality={quality} onQuality={setQuality} />
      <StartOverlay />
      <BoostVignette />
    </div>
  );
}

function BoostVignette() {
  const [, tick] = React.useState(0);
  React.useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) tick((n) => (n + 1) % 100);
    }, 150);
    return () => window.clearInterval(id);
  }, []);
  const active = driveInput.boost && driveInput.forward && gameState.speedKmh > 45;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      style={{
        opacity: active ? 1 : 0,
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(255,46,85,0.32) 100%)',
      }}
    />
  );
}

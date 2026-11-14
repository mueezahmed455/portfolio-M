'use client';

import { useMemo, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DOMAIN_META, type WorkbenchDomain } from '@/content/profile';

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function generateFibonacciSphere(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }

  return positions;
}

function ResearchCore({
  accentHex,
  reducedMotion,
}: {
  accentHex: string;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pointPositions = useMemo(() => generateFibonacciSphere(220, 1.45), []);

  useFrame((state, delta) => {
    if (!groupRef.current || !innerRef.current || !ringRef.current) return;
    if (reducedMotion) return;

    groupRef.current.rotation.y += delta * 0.12;
    innerRef.current.rotation.x -= delta * 0.16;
    ringRef.current.rotation.z += delta * 0.18;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.22,
      0.04
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.12,
      0.04
    );
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>

      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.92, 0]} />
        <meshBasicMaterial
          color={accentHex}
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.15, 0.008, 8, 96]} />
        <meshBasicMaterial color={accentHex} transparent opacity={0.55} />
      </mesh>

      <mesh rotation={[Math.PI / 3.2, -0.35, 0.2]}>
        <torusGeometry args={[1.62, 0.006, 8, 96]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.16} />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pointPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#e4e4e7"
          size={0.025}
          transparent
          opacity={0.62}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function SystemTopologyCanvas({
  activeDomain,
}: {
  activeDomain: WorkbenchDomain;
}) {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const accentHex = DOMAIN_META[activeDomain].accentHex;

  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        fallback={
          <div className="grid h-full w-full place-items-center font-mono text-[10px] tracking-[0.12em] text-zinc-600">
            WEBGL UNAVAILABLE
          </div>
        }
      >
        <ResearchCore accentHex={accentHex} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

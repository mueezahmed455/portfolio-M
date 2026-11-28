'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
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

const coreVert = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vNoise;
  // cheap 3d noise
  vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  void main(){
    float n = snoise(position * 1.1 + uTime * 0.35);
    vNoise = n;
    vec3 displaced = position + normal * n * 0.22;
    vNormal = normalMatrix * normal;
    vPos = (modelViewMatrix * vec4(displaced, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const coreFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vNoise;
  void main(){
    vec3 viewDir = normalize(-vPos);
    vec3 n = normalize(vNormal);
    float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.2);
    float pulse = 0.5 + 0.5 * sin(uTime * 1.4 + vNoise * 3.0);
    vec3 base = mix(vec3(0.03,0.035,0.05), uColor, 0.12 + fresnel * 0.9);
    base += uColor * fresnel * (0.55 + pulse * 0.35);
    // scanline shimmer
    float scan = 0.06 * sin(vPos.y * 28.0 + uTime * 2.0);
    base += uColor * scan;
    // wireframe-ish ridges from noise
    float ridge = smoothstep(0.25, 0.9, abs(vNoise));
    base += uColor * ridge * 0.12;
    float alpha = 0.28 + fresnel * 0.72;
    gl_FragColor = vec4(base, alpha);
  }
`;

function ParticleShell({ count = 1400, radius = 2.6 }: { count?: number; radius?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // biased shell distribution
      const r = radius * (0.55 + Math.pow(Math.random(), 0.7) * 0.9);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.85;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      seeds[i] = Math.random();
    }
    return { positions, seeds };
  }, [count, radius]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0009;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.08;
    const mat = ref.current.material as THREE.PointsMaterial;
    mat.opacity = 0.55 + Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#e8e8ea"
        size={0.018}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function AccentDust({ color, count = 220 }: { color: string; count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.random() * 2.2;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.4;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.035}
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function HeroCore({ accentHex, reducedMotion }: { accentHex: string; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(accentHex) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useMemo(() => {
    uniforms.uColor.value = new THREE.Color(accentHex);
  }, [accentHex, uniforms]);

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    if (reducedMotion || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y += delta * 0.14;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.28,
      0.05
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -state.pointer.x * 0.16,
      0.05
    );
    if (inner.current) {
      inner.current.rotation.x -= delta * 0.4;
      inner.current.rotation.y += delta * 0.3;
      const s = 1 + Math.sin(t * 1.8) * 0.04;
      inner.current.scale.setScalar(s);
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.35;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.22;
    if (ringC.current) ringC.current.rotation.z += delta * 0.12;
  });

  return (
    <group ref={group}>
      {/* glow backdrop sprite */}
      <mesh>
        <planeGeometry args={[7.5, 7.5]} />
        <meshBasicMaterial
          color={accentHex}
          transparent
          opacity={0.06}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* main morphing core */}
      <mesh>
        <icosahedronGeometry args={[1.35, 48]} />
        <shaderMaterial
          vertexShader={coreVert}
          fragmentShader={coreFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* wire cage */}
      <mesh>
        <icosahedronGeometry args={[1.62, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.09} />
      </mesh>

      {/* inner octa jewel */}
      <mesh ref={inner}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshBasicMaterial color={accentHex} wireframe transparent opacity={0.9} />
      </mesh>
      <mesh ref={inner} scale={0.55}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshBasicMaterial
          color={accentHex}
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.15, 0.3, 0]}>
        <torusGeometry args={[2.25, 0.006, 8, 160]} />
        <meshBasicMaterial color={accentHex} transparent opacity={0.65} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0.4]}>
        <torusGeometry args={[1.85, 0.004, 8, 140]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI / 2.8, 0.7, -0.3]}>
        <torusGeometry args={[2.65, 0.003, 8, 180]} />
        <meshBasicMaterial color={accentHex} transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <ParticleShell />
      <AccentDust color={accentHex} />
    </group>
  );
}

export default function SystemTopologyCanvas({ activeDomain }: { activeDomain: WorkbenchDomain }) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    const el = document.getElementById('system-topology-canvas');
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const accentHex = DOMAIN_META[activeDomain].accentHex;
  return (
    <div className="h-full w-full" id="system-topology-canvas">
      <Canvas
        frameloop={inView && !reducedMotion ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        fallback={
          <div className="grid h-full w-full place-items-center font-mono text-[10px] tracking-[0.12em] text-zinc-600">
            WEBGL UNAVAILABLE
          </div>
        }
      >
        <HeroCore accentHex={accentHex} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import type * as THREE from 'three';

function CyberCore({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  const particlePositions = useMemo(() => {
    const count = 110;
    const positions = new Float32Array(count * 3);
    // Deterministic Fibonacci sphere distribution
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 2.05;
      positions[i * 3] = Math.cos(theta) * radius * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * radius * r;
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x +=
        (pointerRef.current.y * 0.35 - groupRef.current.rotation.x) * 0.06;
      groupRef.current.rotation.z +=
        (-pointerRef.current.x * 0.25 - groupRef.current.rotation.z) * 0.06;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.35;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.42} />
        </mesh>

        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.92, 0]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.62} />
        </mesh>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.045}
            color="#f0abfc"
            transparent
            opacity={0.78}
            sizeAttenuation
          />
        </points>
      </group>
    </Float>
  );
}

export function HeroScene3D({ active }: { active: boolean }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  return (
    <div
      aria-hidden="true"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
      className="h-full w-full"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 42 }}
        frameloop={active ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <CyberCore pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}

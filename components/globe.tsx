'use client';

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Line, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Satellite } from '@/types';

const ORBIT_COLORS: Record<string, string> = {
  LEO: '#22d3ee',
  MEO: '#a78bfa',
  GEO: '#f59e0b',
  Polar: '#34d399',
  'Sun-Synchronous': '#f472b6',
};

function Earth({ rotation }: { rotation: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = (rotation * Math.PI) / 180;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color="#0a1628"
          emissive="#0c2340"
          emissiveIntensity={0.3}
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>
      {/* Atmosphere glow */}
      <mesh scale={1.05}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh scale={1.12}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

function WireframeEarth({ rotation }: { rotation: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = (rotation * Math.PI) / 180;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.001}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshBasicMaterial
        color="#22d3ee"
        wireframe
        transparent
        opacity={0.08}
      />
    </mesh>
  );
}

function OrbitPath({ radius, inclination, color }: { radius: number; inclination: number; color: string }) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const incRad = (inclination * Math.PI) / 180;
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      const x = radius * Math.cos(angle) * Math.cos(incRad);
      const y = radius * Math.sin(angle) * Math.cos(incRad);
      const z = radius * Math.sin(incRad);
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts;
  }, [radius, inclination]);

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1}
      transparent
      opacity={0.15}
    />
  );
}

function SatelliteMesh({
  satellite,
  onClick,
  isSelected,
}: {
  satellite: Satellite;
  onClick: () => void;
  isSelected: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = ORBIT_COLORS[satellite.orbit] || '#22d3ee';

  useFrame((state) => {
    if (meshRef.current) {
      const pulse = isSelected ? 1.3 + Math.sin(state.clock.elapsedTime * 5) * 0.2 : 1;
      meshRef.current.scale.setScalar(pulse);
    }
  });

  const healthColor =
    satellite.health === 'Offline'
      ? '#64748b'
      : satellite.health === 'Critical'
      ? '#ef4444'
      : satellite.health === 'Warning'
      ? '#f59e0b'
      : color;

  return (
    <group position={[satellite.position.x, satellite.position.y, satellite.position.z]}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshBasicMaterial color={healthColor} />
      </mesh>
      {/* Glow */}
      <mesh scale={2.5}>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshBasicMaterial color={healthColor} transparent opacity={0.15} />
      </mesh>
      {isSelected && (
        <Html distanceFactor={8}>
          <div className="px-2 py-1 rounded glass-strong text-[10px] font-mono whitespace-nowrap -translate-x-1/2 -translate-y-1/2 border border-cyan-500/30">
            <span className="text-cyan-400">{satellite.id}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

function CommunicationLinks({ satellites }: { satellites: Satellite[] }) {
  const lines = useMemo(() => {
    const result: { points: [THREE.Vector3, THREE.Vector3]; color: string }[] = [];
    const active = satellites.filter((s) => s.health !== 'Offline');
    for (let i = 0; i < active.length; i++) {
      for (let j = i + 1; j < active.length; j++) {
        const a = active[i];
        const b = active[j];
        const dx = a.position.x - b.position.x;
        const dy = a.position.y - b.position.y;
        const dz = a.position.z - b.position.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.25) {
          result.push({
            points: [
              new THREE.Vector3(a.position.x, a.position.y, a.position.z),
              new THREE.Vector3(b.position.x, b.position.y, b.position.z),
            ],
            color: '#22d3ee',
          });
        }
      }
    }
    return result.slice(0, 30);
  }, [satellites]);

  return (
    <>
      {lines.map((line, i) => (
        <Line
          key={i}
          points={line.points}
          color={line.color}
          lineWidth={0.5}
          transparent
          opacity={0.2}
        />
      ))}
    </>
  );
}

interface GlobeProps {
  satellites?: Satellite[];
  earthRotation?: number;
  onSatelliteClick?: (sat: Satellite) => void;
  selectedSatId?: string | null;
  showOrbits?: boolean;
  showLinks?: boolean;
  autoRotate?: boolean;
  height?: string;
}

function GlobeScene({
  satellites = [],
  earthRotation = 0,
  onSatelliteClick,
  selectedSatId,
  showOrbits = true,
  showLinks = true,
  autoRotate = true,
}: GlobeProps) {
  const { camera } = useThree();

  // Group satellites by orbit for orbit paths
  const orbitPaths = useMemo(() => {
    const paths: { radius: number; inclination: number; color: string }[] = [];
    const seen = new Set<string>();
    satellites.forEach((s) => {
      const key = `${s.orbitalRadius}-${s.inclination}`;
      if (!seen.has(key)) {
        seen.add(key);
        paths.push({
          radius: s.orbitalRadius,
          inclination: s.inclination,
          color: ORBIT_COLORS[s.orbit] || '#22d3ee',
        });
      }
    });
    return paths;
  }, [satellites]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 3, 5]} intensity={1.5} color="#22d3ee" />
      <pointLight position={[-5, -3, -5]} intensity={0.5} color="#a78bfa" />

      <Stars radius={50} depth={50} count={2000} factor={4} fade speed={1} />

      <Earth rotation={earthRotation} />
      <WireframeEarth rotation={earthRotation} />

      {showOrbits &&
        orbitPaths.map((path, i) => (
          <OrbitPath key={i} {...path} />
        ))}

      {showLinks && <CommunicationLinks satellites={satellites} />}

      {satellites.map((sat) => (
        <SatelliteMesh
          key={sat.id}
          satellite={sat}
          onClick={() => onSatelliteClick?.(sat)}
          isSelected={selectedSatId === sat.id}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={2}
        maxDistance={8}
        autoRotate={autoRotate}
        autoRotateSpeed={0.3}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export function Globe(props: GlobeProps) {
  const height = props.height || '500px';
  return (
    <div style={{ height, width: '100%' }} className="relative">
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <GlobeScene {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}

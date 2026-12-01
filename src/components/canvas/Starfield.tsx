"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarfieldProps {
  count?: number;
  scrollProgress: number;
}

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Starfield({ count = 3500 }: StarfieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate deterministic 3D points inside a deep cylindrical space
  const [positions, colors] = useMemo(() => {
    const rand = createSeededRandom(42);
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const colorChoices = [
      new THREE.Color("#38bdf8"), // Sky Blue
      new THREE.Color("#818cf8"), // Indigo
      new THREE.Color("#c084fc"), // Purple
      new THREE.Color("#ffffff"), // Pure White
      new THREE.Color("#34d399"), // Mint
    ];

    for (let i = 0; i < count; i++) {
      // Spread across X, Y (-40 to 40) and Z (20 to -160)
      pos[i * 3] = (rand() - 0.5) * 80;
      pos[i * 3 + 1] = (rand() - 0.5) * 60;
      pos[i * 3 + 2] = 20 - rand() * 180;

      const randomColor = colorChoices[Math.floor(rand() * colorChoices.length)];
      cols[i * 3] = randomColor.r;
      cols[i * 3 + 1] = randomColor.g;
      cols[i * 3 + 2] = randomColor.b;
    }
    return [pos, cols];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    // Gentle ambient rotation
    pointsRef.current.rotation.z += delta * 0.02;
    pointsRef.current.rotation.y += delta * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ValuesTriadProps {
  position?: [number, number, number];
}

export default function ValuesTriad({ position = [0, 0, -25] }: ValuesTriadProps) {
  const groupRef = useRef<THREE.Group>(null);
  const node1Ref = useRef<THREE.Mesh>(null);
  const node2Ref = useRef<THREE.Mesh>(null);
  const node3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.15;
    }

    if (node1Ref.current) {
      node1Ref.current.rotation.x = time * 0.4;
      node1Ref.current.rotation.z = time * 0.3;
      node1Ref.current.position.y = Math.sin(time * 1.5) * 0.3;
    }

    if (node2Ref.current) {
      node2Ref.current.rotation.y = time * 0.5;
      node2Ref.current.rotation.x = time * 0.2;
      node2Ref.current.position.y = Math.sin(time * 1.5 + 2) * 0.3;
    }

    if (node3Ref.current) {
      node3Ref.current.rotation.z = time * 0.4;
      node3Ref.current.rotation.y = time * 0.3;
      node3Ref.current.position.y = Math.sin(time * 1.5 + 4) * 0.3;
    }
  });

  const radius = 3.8;

  return (
    <group ref={groupRef} position={position}>
      {/* Node 1: Problem Solver (Cyan) */}
      <group position={[radius, 0, 0]}>
        <mesh ref={node1Ref}>
          <octahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#0891b2"
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.8}
            wireframe={false}
          />
        </mesh>
        <pointLight color="#06b6d4" intensity={2} distance={8} decay={2} />
      </group>

      {/* Node 2: Continuous Learner (Indigo/Purple) */}
      <group position={[-radius * 0.5, 0, radius * 0.866]}>
        <mesh ref={node2Ref}>
          <octahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            color="#818cf8"
            emissive="#6366f1"
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        <pointLight color="#818cf8" intensity={2} distance={8} decay={2} />
      </group>

      {/* Node 3: Collaborative Leader (Emerald/Mint) */}
      <group position={[-radius * 0.5, 0, -radius * 0.866]}>
        <mesh ref={node3Ref}>
          <octahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#059669"
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        <pointLight color="#10b981" intensity={2} distance={8} decay={2} />
      </group>

      {/* Connecting Wireframe Orbit Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.05, radius + 0.05, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function EventHorizonGate({ position = [0, 0, -135] }: { position?: [number, number, number] }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.4;
    }
    if (coreRef.current) {
      const scale = 1 + Math.sin(time * 3) * 0.05;
      coreRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={position}>
      {/* Outer Singularity Portal Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[4.5, 0.12, 16, 100]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={2.5}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Counter-rotating Inner Ring */}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[5.2, 0.04, 16, 100]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
      </mesh>

      {/* Dark Void Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshBasicMaterial color="#020617" />
      </mesh>

      {/* Strong Backlight / Rim Light */}
      <pointLight color="#38bdf8" intensity={4} distance={20} decay={2} />
      <pointLight color="#a855f7" intensity={3} distance={15} decay={2} position={[0, 0, -2]} />
    </group>
  );
}

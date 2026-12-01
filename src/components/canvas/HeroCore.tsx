"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HeroCoreActor } from "@/core/space/actors/HeroCoreActor";

interface HeroCoreProps {
  position?: [number, number, number];
}

/**
 * HeroCore (View Layer)
 * Renders the 3D meshes while delegating kinematic math to the HeroCoreActor (OOP Model).
 */
export default function HeroCore({ position = [0, 0, 0] }: HeroCoreProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  // Instantiating the OOP Actor Model
  const actor = useMemo(() => new HeroCoreActor(2.0, 0.08, 0.2, 0.3), []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    actor.update(time, delta);
    const kinematics = actor.computeKinematics(time);

    if (outerRef.current) {
      outerRef.current.rotation.x = kinematics.outerRotation.x;
      outerRef.current.rotation.y = kinematics.outerRotation.y;
    }

    if (innerRef.current) {
      const s = kinematics.innerScale;
      innerRef.current.scale.set(s, s, s);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = kinematics.ring1Rotation.x;
      ring1Ref.current.rotation.z = kinematics.ring1Rotation.z;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = kinematics.ring2Rotation.y;
      ring2Ref.current.rotation.z = kinematics.ring2Rotation.z;
    }
  });

  return (
    <group position={position}>
      {/* Central Inner Pulsing Core */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={1.8}
          roughness={0.15}
          metalness={0.8}
        />
      </mesh>

      {/* Outer Wireframe Icosahedron */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.0, 1]} />
        <meshStandardMaterial
          color="#818cf8"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Orbiting Orbital Ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.8, 0.03, 16, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
      </mesh>

      {/* Orbiting Orbital Ring 2 */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.2, 0.02, 16, 64]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.5} />
      </mesh>

      {/* Core Point Light */}
      <pointLight color="#38bdf8" intensity={3} distance={15} decay={2} />
    </group>
  );
}

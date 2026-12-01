"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function TechConstellation({ position = [0, 0, -50] }: { position?: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Mesh>(null);

  // Define constellation nodes (Backend, Cloud, DB, AI, Interactive)
  const nodes = useMemo(() => [
    { pos: [-3.2, 1.8, 0], color: "#38bdf8", label: "Backend" },
    { pos: [3.0, 2.0, -1], color: "#818cf8", label: "Cloud" },
    { pos: [2.5, -2.2, 1], color: "#34d399", label: "Database" },
    { pos: [-2.8, -1.9, -1], color: "#f472b6", label: "AI & Vision" },
    { pos: [0, 0.2, 2], color: "#fbbf24", label: "Architecture Core" },
  ], []);

  // Compute lines between nodes
  const linePoints = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const core = new THREE.Vector3(...nodes[4].pos);
    for (let i = 0; i < 4; i++) {
      points.push(core);
      points.push(new THREE.Vector3(...nodes[i].pos));
    }
    // Also connect outer polygon
    points.push(new THREE.Vector3(...nodes[0].pos));
    points.push(new THREE.Vector3(...nodes[1].pos));
    points.push(new THREE.Vector3(...nodes[1].pos));
    points.push(new THREE.Vector3(...nodes[2].pos));
    points.push(new THREE.Vector3(...nodes[2].pos));
    points.push(new THREE.Vector3(...nodes[3].pos));
    points.push(new THREE.Vector3(...nodes[3].pos));
    points.push(new THREE.Vector3(...nodes[0].pos));

    const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
    return lineGeometry;
  }, [nodes]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.2;
      groupRef.current.rotation.x = Math.cos(time * 0.25) * 0.15;
    }

    if (packetRef.current) {
      // Animate packet along a loop
      const progress = (time * 0.8) % 1;
      const start = new THREE.Vector3(...nodes[0].pos);
      const end = new THREE.Vector3(...nodes[1].pos);
      packetRef.current.position.lerpVectors(start, end, progress);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Network Lines */}
      <lineSegments geometry={linePoints}>
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.35} />
      </lineSegments>

      {/* Network Nodes */}
      {nodes.map((node, idx) => (
        <group key={idx} position={node.pos as [number, number, number]}>
          <mesh>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={1.5}
              roughness={0.2}
            />
          </mesh>
          <pointLight color={node.color} intensity={1.5} distance={6} decay={2} />
        </group>
      ))}

      {/* Travelling Data Packet */}
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

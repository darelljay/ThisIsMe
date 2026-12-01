"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PROJECTS, ProjectItem } from "@/data/portfolioData";
import { ProjectCardActor } from "@/core/space/actors/ProjectCardActor";

interface ProjectCards3DProps {
  onSelectProject: (project: ProjectItem) => void;
}

function FloatingCard({
  project,
  position,
  index,
  onSelect,
}: {
  project: ProjectItem;
  position: [number, number, number];
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Instantiating the OOP ProjectCardActor
  const actor = useMemo(
    () => new ProjectCardActor(position[1], index, position[0] > 0),
    [position, index]
  );

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    actor.setHover(hovered);
    actor.update(time, delta);
    const k = actor.computeKinematics(time);

    // Apply calculated kinematics to Three.js transforms
    meshRef.current.position.y = k.positionY;
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      k.targetRotY,
      0.1
    );
    meshRef.current.scale.lerp(
      new THREE.Vector3(k.targetScale, k.targetScale, k.targetScale),
      0.1
    );
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(project);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* 3D Glassmorphic Plate */}
      <mesh>
        <boxGeometry args={[4.2, 2.6, 0.15]} />
        <meshPhysicalMaterial
          color={hovered ? "#1e293b" : "#0f172a"}
          roughness={0.2}
          metalness={0.7}
          transmission={0.6}
          thickness={0.8}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Glowing Border Frame */}
      <mesh position={[0, 0, 0.08]}>
        <ringGeometry args={[2.05, 2.15, 4]} />
        <meshBasicMaterial
          color={hovered ? project.color : "#38bdf8"}
          wireframe
          transparent
          opacity={hovered ? 0.9 : 0.4}
        />
      </mesh>

      {/* Decorative Core Light Marker */}
      <mesh position={[0, 1.0, 0.12]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial color={project.color} />
      </mesh>

      {/* Surrounding Ambient Point Light */}
      <pointLight
        color={project.color}
        intensity={hovered ? 2.5 : 1.0}
        distance={6}
        decay={2}
      />
    </group>
  );
}

export default function ProjectCards3D({ onSelectProject }: ProjectCards3DProps) {
  const zStart = -75;
  const zStep = 9;

  return (
    <group>
      {PROJECTS.map((proj, idx) => {
        const xPos = idx % 2 === 0 ? -3.4 : 3.4;
        const yPos = (idx % 3) - 1;
        const zPos = zStart - idx * zStep;

        return (
          <FloatingCard
            key={proj.id}
            project={proj}
            position={[xPos, yPos, zPos]}
            index={idx}
            onSelect={onSelectProject}
          />
        );
      })}
    </group>
  );
}

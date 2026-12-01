"use client";

import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import Starfield from "./Starfield";
import HeroCore from "./HeroCore";
import ValuesTriad from "./ValuesTriad";
import TechConstellation from "./TechConstellation";
import ProjectCards3D from "./ProjectCards3D";
import EventHorizonGate from "./EventHorizonGate";
import { ProjectItem } from "@/data/portfolioData";
import { CameraDirector } from "@/core/space/camera/CameraDirector";

interface CosmicCanvasProps {
  scrollProgress: number;
  onSelectProject: (project: ProjectItem) => void;
}

function CameraRig({ scrollProgress }: { scrollProgress: number }) {
  const mouse = useRef({ x: 0, y: 0 });

  // Instantiating the OOP Camera Director
  const director = useMemo(() => new CameraDirector(5, 135, 3), []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    // Delegate kinematics calculation to CameraDirector
    const pose = director.step(
      state.camera.position,
      scrollProgress,
      mouse.current.x,
      mouse.current.y,
      delta
    );

    state.camera.position.set(
      pose.position.x,
      pose.position.y,
      pose.position.z
    );

    state.camera.lookAt(
      pose.lookAt.x,
      pose.lookAt.y,
      pose.lookAt.z
    );
  });

  return null;
}

export default function CosmicCanvas({ scrollProgress, onSelectProject }: CosmicCanvasProps) {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-auto z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#030712"]} />
        <fogExp2 attach="fog" args={["#030712", 0.016]} />

        {/* Global Space Lighting */}
        <ambientLight color="#1e293b" intensity={0.9} />
        <directionalLight position={[10, 20, 15]} color="#bae6fd" intensity={1.2} />
        <directionalLight position={[-10, -10, -20]} color="#c084fc" intensity={0.6} />

        {/* Camera Rig & Controls */}
        <CameraRig scrollProgress={scrollProgress} />

        {/* 3D Scene Stages */}
        <Starfield scrollProgress={scrollProgress} />
        <HeroCore position={[0, 0, 0]} />
        <ValuesTriad position={[0, 0, -25]} />
        <TechConstellation position={[0, 0, -50]} />
        <ProjectCards3D onSelectProject={onSelectProject} />
        <EventHorizonGate position={[0, 0, -135]} />
      </Canvas>
    </div>
  );
}

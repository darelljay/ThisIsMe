"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ProjectItem } from "@/data/portfolioData";
import Navbar from "@/components/ui/Navbar";
import TimelineNav from "@/components/ui/TimelineNav";
import TelemetryHUD from "@/components/ui/TelemetryHUD";
import ContentOverlay from "@/components/ui/ContentOverlay";
import ProjectModal from "@/components/ui/ProjectModal";

// Dynamically import CosmicCanvas with SSR disabled for WebGL
const CosmicCanvas = dynamic(() => import("@/components/canvas/CosmicCanvas"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-[#030712] flex items-center justify-center font-mono text-xs text-sky-400">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-sky-400 border-t-transparent animate-spin" />
        <span>INITIALIZING HYPERSPACE...</span>
      </div>
    </div>
  ),
});

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Scroll listener to calculate normalized scroll progress (0 to 1)
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler for Timeline waypoints
  const handleNavigateTo = (targetProgress: number) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = targetProgress * maxScroll;
    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  return (
    <main className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 3D WebGL Space Canvas */}
      <CosmicCanvas
        scrollProgress={scrollProgress}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      {/* 2D Fixed HUD Elements */}
      <Navbar />
      <TimelineNav scrollProgress={scrollProgress} onNavigateTo={handleNavigateTo} />
      <TelemetryHUD scrollProgress={scrollProgress} />

      {/* Scrollable Story Content Overlay */}
      <ContentOverlay />

      {/* Project Breakdown Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

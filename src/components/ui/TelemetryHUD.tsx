"use client";

import { ChevronDown } from "lucide-react";

interface TelemetryHUDProps {
  scrollProgress: number;
}

export default function TelemetryHUD({ scrollProgress }: TelemetryHUDProps) {
  const percentage = Math.round(scrollProgress * 100);
  const currentDepth = (scrollProgress * 135).toFixed(1);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 px-4 sm:px-6 py-3.5 flex items-end justify-between pointer-events-none text-xs font-mono bg-gradient-to-t from-[#030712]/90 via-[#030712]/50 to-transparent">
      {/* Left Telemetry Data */}
      <div className="flex flex-col gap-1 text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-300 font-semibold">SYS // ONLINE</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">FPS: 60</span>
        </div>
        <div className="text-[11px] text-slate-500">
          WARP DEPTH: <span className="text-sky-400">-{currentDepth}m</span> / 135m
        </div>
      </div>

      {/* Center Scroll Prompt */}
      {scrollProgress < 0.05 && (
        <div className="hidden md:flex flex-col items-center gap-1.5 text-slate-400 animate-bounce">
          <span className="text-[11px] tracking-widest uppercase text-sky-400">Scroll to Explore Space</span>
          <ChevronDown className="w-4 h-4 text-sky-400" />
        </div>
      )}

      {/* Right Progress Meter */}
      <div className="flex flex-col items-end gap-1.5">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="text-slate-500 text-[11px]">TRAJECTORY:</span>
          <span className="text-sky-400 font-bold">{percentage}%</span>
        </div>
        <div className="w-28 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-400 transition-all duration-150"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </footer>
  );
}

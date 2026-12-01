"use client";

import { Monitor, Sparkles } from "lucide-react";

interface MockupFrameProps {
  title: string;
  placeholderText: string;
  color?: string;
  stepNumber: number;
}

export default function MockupFrame({
  title,
  placeholderText,
  color = "#38bdf8",
  stepNumber,
}: MockupFrameProps) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden glass-panel border border-slate-700/80 group hover:border-sky-400/50 transition-all duration-300 shadow-xl shadow-black/40">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          <span className="text-[11px] font-mono text-slate-400 ml-2 tracking-wide flex items-center gap-1.5">
            <Monitor className="w-3 h-3 text-slate-400" />
            FEATURE_UI_PREVIEW_0{stepNumber}.VIEW
          </span>
        </div>
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded uppercase"
          style={{
            backgroundColor: `${color}15`,
            color: color,
            border: `1px solid ${color}40`,
          }}
        >
          LIVE MOCKUP
        </span>
      </div>

      {/* Screen Canvas Area / Image Placeholder */}
      <div className="relative aspect-video sm:aspect-[16/10] bg-gradient-to-br from-slate-950 via-slate-900/90 to-slate-950 p-6 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `radial-gradient(${color} 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />

        {/* Ambient Corner Glow */}
        <div
          className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: color }}
        />

        {/* Center UI Blueprint graphic */}
        <div className="relative z-10 flex flex-col items-center max-w-sm px-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-lg border"
            style={{
              backgroundColor: `${color}15`,
              borderColor: `${color}40`,
              color: color,
            }}
          >
            <Sparkles className="w-7 h-7" />
          </div>

          <h4 className="text-sm sm:text-base font-bold text-slate-100 mb-1">{title}</h4>
          <p className="text-xs font-mono text-slate-400 mb-3">{placeholderText}</p>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-[11px] font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>IMAGE / VIDEO ASSET CONTAINER</span>
          </div>
        </div>

        {/* Bottom Status Ticker */}
        <div className="absolute bottom-2 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-800/60 pt-2">
          <span>RES: 1920x1080 (SCALED)</span>
          <span className="text-sky-400">STATUS: VERIFIED</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Server, Database, Cpu, Layers } from "lucide-react";

interface ArchitectureDiagramProps {
  color?: string;
  description: string;
}

export default function ArchitectureDiagram({
  description,
}: ArchitectureDiagramProps) {
  return (
    <div className="relative w-full rounded-2xl glass-panel-glow border border-sky-500/30 overflow-hidden p-6 sm:p-8">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-white tracking-wide">
              SYSTEM ARCHITECTURE & PIPELINE FLOW
            </h4>
            <p className="text-xs font-mono text-slate-400">
              End-to-End Service Topology & Communication Protocol
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-sky-300">
          DIAGRAM / ASSET READY
        </span>
      </div>

      {/* Visual Pipeline Flow Mockup */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Tier 1: Client Layer */}
        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-2">
            <Cpu className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono text-slate-400 uppercase">Tier 01</span>
          <h5 className="text-sm font-bold text-white mb-1">Client Interface</h5>
          <p className="text-[11px] text-slate-400">
            Web & Camera Stream / Touchless UI
          </p>
        </div>

        {/* Tier 2: API Gateway */}
        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-2">
            <Server className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono text-slate-400 uppercase">Tier 02</span>
          <h5 className="text-sm font-bold text-white mb-1">API & Middleware</h5>
          <p className="text-[11px] text-slate-400">
            REST / WebSocket Gateway & Auth
          </p>
        </div>

        {/* Tier 3: Processing & AI */}
        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-2">
            <Cpu className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono text-slate-400 uppercase">Tier 03</span>
          <h5 className="text-sm font-bold text-white mb-1">Core Logic / AI</h5>
          <p className="text-[11px] text-slate-400">
            Inference Pipeline & Workers
          </p>
        </div>

        {/* Tier 4: Storage & Cloud */}
        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-2">
            <Database className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono text-slate-400 uppercase">Tier 04</span>
          <h5 className="text-sm font-bold text-white mb-1">Data & Cloud</h5>
          <p className="text-[11px] text-slate-400">
            RDBMS / NoSQL & AWS Hosting
          </p>
        </div>
      </div>

      {/* Architecture Description Box */}
      <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
        <span className="font-mono text-sky-400 font-semibold mr-2">[PIPELINE SUMMARY]</span>
        {description}
      </div>

      {/* Placeholder Image Replacement Guide Notice */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>* 추후 직접 제작한 시스템 아키텍처 다이어그램(PNG/SVG) 이미지로 자유롭게 교체 가능합니다.</span>
        <span className="text-sky-400 font-semibold">CONTAINER READY</span>
      </div>
    </div>
  );
}

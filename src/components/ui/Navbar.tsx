"use client";

import { useState } from "react";
import { Terminal, Volume2, VolumeX, Mail } from "lucide-react";
import GithubIcon from "./GithubIcon";
import { PROFILE } from "@/data/portfolioData";

export default function Navbar() {
  const [soundOn, setSoundOn] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 py-4 flex items-center justify-between pointer-events-none bg-gradient-to-b from-[#030712]/90 via-[#030712]/50 to-transparent">
      {/* Brand Identity */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
          <Terminal className="w-5 h-5" />
        </div>
        <div>
          <span className="text-sm font-bold tracking-wider text-slate-100 flex items-center gap-2">
            {PROFILE.name.toUpperCase()}
            <span className="px-1.5 py-0.5 text-[10px] uppercase font-mono tracking-normal bg-sky-500/10 text-sky-400 border border-sky-500/30 rounded">
              HUFS CE
            </span>
          </span>
          <p className="text-[11px] font-mono text-slate-400 tracking-tight">
            Backend & Cloud Engineer
          </p>
        </div>
      </div>

      {/* Navigation Tools & Actions */}
      <div className="flex items-center gap-3 pointer-events-auto">
        {/* Sound Toggle Indicator */}
        <button
          onClick={() => setSoundOn(!soundOn)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-700/60 hover:border-sky-500/40 text-xs font-mono text-slate-300 transition-all backdrop-blur-md"
          title="Ambient Space Audio"
        >
          {soundOn ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span className="hidden sm:inline text-sky-300">AUDIO: ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">AUDIO: MUTED</span>
            </>
          )}
        </button>

        {/* GitHub Link */}
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-slate-900/60 border border-slate-700/60 hover:border-sky-500/50 hover:text-sky-400 text-slate-300 transition-all backdrop-blur-md"
          title="GitHub Profile"
        >
          <GithubIcon className="w-4 h-4" />
        </a>

        {/* Email Quick Action */}
        <a
          href={`mailto:${PROFILE.email}`}
          className="p-2 rounded-full bg-slate-900/60 border border-slate-700/60 hover:border-sky-500/50 hover:text-sky-400 text-slate-300 transition-all backdrop-blur-md"
          title="Send Email"
        >
          <Mail className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
}

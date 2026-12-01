"use client";

interface TimelineNavProps {
  scrollProgress: number;
  onNavigateTo: (progress: number) => void;
}

const STAGES = [
  { id: "hero", label: "01 // IGNITION", progress: 0.0, name: "Hero" },
  { id: "about", label: "02 // TRIAD", progress: 0.22, name: "Values" },
  { id: "tech", label: "03 // TECH", progress: 0.45, name: "Stack" },
  { id: "projects", label: "04 // MILESTONES", progress: 0.72, name: "Projects" },
  { id: "contact", label: "05 // HORIZON", progress: 1.0, name: "Contact" },
];

export default function TimelineNav({ scrollProgress, onNavigateTo }: TimelineNavProps) {
  // Determine current active stage
  const getActiveIndex = () => {
    if (scrollProgress < 0.15) return 0;
    if (scrollProgress < 0.35) return 1;
    if (scrollProgress < 0.58) return 2;
    if (scrollProgress < 0.88) return 3;
    return 4;
  };

  const activeIdx = getActiveIndex();

  return (
    <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-5 pointer-events-auto">
      {STAGES.map((stage, idx) => {
        const isActive = activeIdx === idx;
        return (
          <button
            key={stage.id}
            onClick={() => onNavigateTo(stage.progress)}
            className="group flex items-center gap-3 text-right focus:outline-none"
          >
            <span
              className={`text-[11px] font-mono tracking-widest transition-all duration-300 ${
                isActive
                  ? "text-sky-400 font-bold translate-x-0 opacity-100"
                  : "text-slate-500 opacity-60 group-hover:text-slate-300 group-hover:opacity-100 translate-x-1"
              }`}
            >
              {stage.label}
            </span>

            {/* Indicator Dot */}
            <div className="relative flex items-center justify-center w-4 h-4">
              {isActive && (
                <div className="absolute inset-0 rounded-full bg-sky-400/20 animate-ping" />
              )}
              <div
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-sky-400 scale-125 shadow-[0_0_10px_#38bdf8]"
                    : "bg-slate-700 group-hover:bg-slate-400"
                }`}
              />
            </div>
          </button>
        );
      })}

      {/* Vertical Track Line */}
      <div className="absolute right-[7px] top-2 bottom-2 w-[1px] bg-slate-800 -z-10" />
    </aside>
  );
}

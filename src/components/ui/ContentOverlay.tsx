"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PROFILE,
  CORE_VALUES,
  TECH_CATEGORIES,
  PROJECTS,
} from "@/data/portfolioData";
import {
  Search,
  BookOpen,
  Users,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import GithubIcon from "./GithubIcon";

export default function ContentOverlay() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = (name: string) => {
    switch (name) {
      case "Search":
        return <Search className="w-5 h-5 text-cyan-400" />;
      case "BookOpen":
        return <BookOpen className="w-5 h-5 text-indigo-400" />;
      case "Users":
        return <Users className="w-5 h-5 text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:pr-44 xl:pr-6 pt-20 pb-28 pointer-events-none select-none">
      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 1: HERO // IGNITION
      ───────────────────────────────────────────────────────────── */}
      <section id="hero" className="min-h-[85vh] flex flex-col justify-center items-start">
        <div className="glass-panel p-6 sm:p-10 rounded-2xl max-w-2xl border-sky-500/20 shadow-[0_0_50px_rgba(56,189,248,0.1)] pointer-events-auto select-text backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-mono mb-4">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            HUFS COMPUTER ENGINEERING
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-3">
            {PROFILE.name}
          </h1>
          <p className="text-lg sm:text-xl font-mono text-sky-400 font-semibold mb-5">
            &ldquo;{PROFILE.coreMessage}&rdquo;
          </p>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
            {PROFILE.subMessage}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <div className="px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300">
              <span className="text-slate-500 mr-2">LANGUAGES:</span>
              {PROFILE.languages.join(" · ")}
            </div>
            <div className="px-3.5 py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300">
              <span className="text-slate-500 mr-2">FOCUS:</span>
              Backend & Cloud Systems
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 2: PHILOSOPHY // CORE TRIAD
      ───────────────────────────────────────────────────────────── */}
      <section id="about" className="min-h-screen flex flex-col justify-center items-start py-20">
        <div className="mb-8 pointer-events-auto">
          <span className="text-xs font-mono text-sky-400 tracking-widest uppercase">
            02 // CORE PHILOSOPHY
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            엔지니어링을 지탱하는 3가지 가치
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 w-full pointer-events-auto">
          {CORE_VALUES.map((val) => (
            <div
              key={val.id}
              className="glass-panel p-6 rounded-2xl hover:border-sky-400/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {getIcon(val.iconName)}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{val.title}</h3>
                <p className="text-xs font-mono text-sky-400 mb-3">{val.subtitle}</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {val.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {val.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/80 text-slate-400 border border-slate-800"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 3: TECH // CONSTELLATION GRAPH
      ───────────────────────────────────────────────────────────── */}
      <section id="tech" className="min-h-screen flex flex-col justify-center items-start py-20">
        <div className="mb-8 pointer-events-auto">
          <span className="text-xs font-mono text-sky-400 tracking-widest uppercase">
            03 // TECH CONSTELLATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            기술 스택 및 역량 스펙트럼
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 w-full pointer-events-auto">
          {TECH_CATEGORIES.map((cat) => (
            <div
              key={cat.category}
              className="glass-panel p-6 rounded-2xl border-slate-800/80 hover:border-sky-500/30 transition-all"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-sky-400 mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
                <span>{cat.category}</span>
                <span className="text-slate-600 text-xs">ONLINE</span>
              </h3>
              <div className="space-y-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-slate-200">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950/60 text-sky-400 border border-sky-800/40">
                        {skill.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-snug">{skill.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 4: PROJECTS // DEEP SPACE MILESTONES
      ───────────────────────────────────────────────────────────── */}
      <section id="projects" className="min-h-screen flex flex-col justify-center items-start py-20">
        <div className="mb-8 pointer-events-auto">
          <span className="text-xs font-mono text-sky-400 tracking-widest uppercase">
            04 // MILESTONES IN ORBIT
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            진행 및 완료 프로젝트 탐색
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 font-mono">
            * 카드를 클릭하면 6개 섹션으로 구성된 풀 케이스 스터디 상세 페이지로 이동합니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full pointer-events-auto">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="glass-panel p-5 rounded-2xl border-slate-800/90 hover:border-sky-400/50 cursor-pointer transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-lg block"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-[10px] font-mono uppercase px-2 py-0.5 rounded font-medium"
                    style={{
                      backgroundColor: `${project.color}15`,
                      color: project.color,
                      border: `1px solid ${project.color}40`,
                    }}
                  >
                    {project.tag}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {project.period}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-sky-400/90 mb-3">
                  {project.subtitle}
                </p>
                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                  {project.overview}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-sky-400 group-hover:translate-x-1 transition-transform">
                <span>View Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 5: CONTACT // EVENT HORIZON
      ───────────────────────────────────────────────────────────── */}
      <section id="contact" className="min-h-screen flex flex-col justify-center items-center py-20 text-center">
        <div className="glass-panel-glow p-8 sm:p-12 rounded-3xl max-w-2xl w-full pointer-events-auto border-sky-500/30">
          <span className="text-xs font-mono text-sky-400 tracking-widest uppercase mb-2 inline-block">
            05 // EVENT HORIZON
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
            다음 여정을 함께할 준비가 되셨나요?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-lg mx-auto">
            백엔드 엔지니어링, 클라우드 아키텍처, 인턴십 및 협업 기회에 대해 언제든지 열려 있습니다.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            {/* Copy Email Button */}
            <button
              onClick={handleCopyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/25"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-950" />
                  <span>이메일 주소 복사됨!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{PROFILE.email} 복사</span>
                </>
              )}
            </button>

            {/* GitHub Portal */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-mono text-sm transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub / darelljay</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          <div className="pt-6 border-t border-slate-800/80 text-xs font-mono text-slate-500">
            DESIGNED & CRAFTED BY BELANCE JASON DARELL · NEXT.JS & THREE.JS
          </div>
        </div>
      </section>
    </div>
  );
}

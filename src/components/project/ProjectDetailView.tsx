"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  Target,
  Trophy,
  UserCheck,
  Wrench,
} from "lucide-react";
import { ProjectItem } from "@/data/portfolioData";
import GithubIcon from "@/components/ui/GithubIcon";
import MockupFrame from "./MockupFrame";
import ArchitectureDiagram from "./ArchitectureDiagram";

interface ProjectDetailViewProps {
  project: ProjectItem;
}

export default function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans">
      {/* Background Ambient Cosmos Glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[140px] opacity-15 pointer-events-none -z-10"
        style={{ backgroundColor: project.color }}
      />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[160px] opacity-10 bg-indigo-600 pointer-events-none -z-10" />

      {/* Top Floating Mini Header */}
      <header className="sticky top-0 z-40 px-6 py-4 backdrop-blur-xl bg-[#030712]/80 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 hover:border-sky-400 text-xs font-mono text-slate-300 hover:text-white transition-all shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-sky-400" />
            <span>RETURN TO 3D JOURNEY</span>
          </Link>

          <div className="flex items-center gap-3">
            <span
              className="hidden sm:inline-block px-2.5 py-0.5 rounded text-[11px] font-mono uppercase"
              style={{
                backgroundColor: `${project.color}15`,
                color: project.color,
                border: `1px solid ${project.color}40`,
              }}
            >
              {project.tag}
            </span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-900 border border-slate-700 hover:border-sky-400 text-slate-300 hover:text-sky-400 transition-colors"
              title="GitHub Repository"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 py-12 sm:py-20 space-y-24 sm:space-y-32">
        {/* ─────────────────────────────────────────────────────────────
            SECTION 1: HERO SECTION (프로젝트 히어로)
        ───────────────────────────────────────────────────────────── */}
        <section className="relative flex flex-col items-start pt-4 sm:pt-8 animate-in fade-in duration-500">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className="px-3 py-1 rounded-md text-xs font-mono font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: `${project.color}20`,
                color: project.color,
                border: `1px solid ${project.color}50`,
              }}
            >
              {project.tag}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {project.period}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              COMPLETED & VERIFIED
            </span>
          </div>

          {/* Massive Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            {project.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl font-mono text-sky-400 font-medium mb-6">
            {project.subtitle}
          </p>

          {/* One-Line Summary Box */}
          <div className="w-full glass-panel-glow p-5 sm:p-6 rounded-2xl border-sky-500/30 mb-12">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-mono uppercase text-sky-400 font-bold block mb-1">
                  CORE EXECUTIVE SUMMARY
                </span>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-sans">
                  {project.oneLineSummary}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Key Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 rounded-2xl border-slate-800 hover:border-sky-500/40 transition-all duration-300 group hover:-translate-y-1"
              >
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  {metric.label}
                </span>
                <div
                  className="text-2xl sm:text-3xl font-extrabold font-mono mb-1 tracking-tight"
                  style={{ color: project.color }}
                >
                  {metric.value}
                </div>
                <p className="text-xs text-slate-400 leading-snug">{metric.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            SECTION 2: MY ROLE & CONTRIBUTION (내 역할 및 기여도)
        ───────────────────────────────────────────────────────────── */}
        <section className="space-y-6">
          <div className="border-b border-slate-800 pb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-sky-400 tracking-widest uppercase block mb-1">
                02 // RESPONSIBILITIES & IMPACT
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                내 역할 및 세부 기여도
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-sky-300">
              <UserCheck className="w-4 h-4 text-sky-400" />
              <span>POSITION: {project.roleTitle}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {project.contributions.map((contribution, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 rounded-2xl border-slate-800/90 hover:border-slate-700 transition-colors flex items-start gap-3.5"
              >
                <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-500 block mb-0.5">
                    CONTRIBUTION_0{idx + 1}
                  </span>
                  <p className="text-sm text-slate-200 leading-relaxed">{contribution}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            SECTION 3: PROJECT OVERVIEW (프로젝트 개요 & 시나리오)
        ───────────────────────────────────────────────────────────── */}
        <section className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-mono text-sky-400 tracking-widest uppercase block mb-1">
              03 // MOTIVATION & WORKFLOW
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              프로젝트 개요 및 기획 배경
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Problem & Motivation */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  기획 배경 및 해결하고자 한 문제
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {project.problemAndMotivation}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs font-mono text-amber-300/90">
                &ldquo;복잡한 기술을 사용자가 느끼지 못할 만큼 직관적이고 단순한 해결책으로 전환하는 것에 집중했습니다.&rdquo;
              </div>
            </div>

            {/* User Scenario */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  주요 유저 시나리오 (User Journey)
                </h3>
                <div className="space-y-2.5 text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                  {project.userScenario}
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-800/80 text-xs font-mono text-slate-400 flex items-center justify-between">
                <span>SCENARIO FLOW: END-TO-END</span>
                <span className="text-emerald-400">STATUS: OPTIMIZED</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            SECTION 4: KEY FEATURES & TROUBLESHOOTING (지그재그 교차 레이아웃)
        ───────────────────────────────────────────────────────────── */}
        <section className="space-y-12">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-mono text-sky-400 tracking-widest uppercase block mb-1">
              04 // CORE CAPABILITIES & PROBLEM SOLVING
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              핵심 기능 및 트러블슈팅 (Zig-Zag)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-mono">
              각 기능별 기술적 난제와 근본적인 해결 과정을 기록했습니다.
            </p>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {project.featuresDetailed.map((feat, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`grid lg:grid-cols-12 gap-8 sm:gap-12 items-center ${
                    !isEven ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Mockup Image Container */}
                  <div
                    className={`lg:col-span-6 ${
                      !isEven ? "lg:col-start-7" : ""
                    }`}
                  >
                    <MockupFrame
                      title={feat.title}
                      placeholderText={feat.imagePlaceholderText}
                      color={project.color}
                      stepNumber={idx + 1}
                    />
                  </div>

                  {/* Feature Text & Troubleshooting */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      !isEven ? "lg:col-start-1" : ""
                    }`}
                  >
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 mb-2">
                        <span className="w-2 h-2 rounded-full bg-sky-400" />
                        <span>{`FEATURE 0${idx + 1} // ARCHITECTURE`}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white tracking-tight mb-1">
                        {feat.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mb-3">
                        {feat.subtitle}
                      </p>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>

                    {/* Troubleshooting Highlight Box */}
                    <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-amber-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Wrench className="w-4 h-4 text-amber-400" />
                        <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-amber-400">
                          TROUBLESHOOTING & TECHNICAL FIX
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {feat.troubleshooting}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            SECTION 5: ARCHITECTURE & TECH STACK (아키텍처 및 기술 스택)
        ───────────────────────────────────────────────────────────── */}
        <section className="space-y-8">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-mono text-sky-400 tracking-widest uppercase block mb-1">
              05 // SYSTEM TOPOLOGY & TECH MATRIX
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              아키텍처 및 기술 스택
            </h2>
          </div>

          {/* Full-width System Architecture Diagram Container */}
          <ArchitectureDiagram
            color={project.color}
            description={project.architectureDesc}
          />

          {/* Categorized Tech Stack */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {project.techStackCategorized.map((cat, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 rounded-2xl border-slate-800 hover:border-slate-700 transition-colors"
              >
                <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-3 pb-2 border-b border-slate-800">
                  {cat.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-700/80 text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            SECTION 6: OUTCOMES & CTA LINKS (성과 및 링크)
        ───────────────────────────────────────────────────────────── */}
        <section className="space-y-8 pb-12">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-mono text-sky-400 tracking-widest uppercase block mb-1">
              06 // VERIFIED OUTCOMES & ACTIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              성과 및 프로젝트 링크
            </h2>
          </div>

          {/* Outcomes Cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            {project.outcomes.map((outcome, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 rounded-2xl border-emerald-500/20 bg-emerald-950/10 flex items-start gap-3"
              >
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase block mb-0.5">
                    VERIFIED RESULT_0{idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                    {outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Prominent CTA Action Buttons Container */}
          <div className="glass-panel-glow p-8 sm:p-10 rounded-3xl border-sky-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-sky-400 uppercase tracking-widest block mb-1">
                REPOSITORY & DEMO ACCESS
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                코드와 라이브 데모를 직접 확인해보세요
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 font-mono">
                PR 기록, 커밋 히스토리, 아키텍처 문서를 확인할 수 있습니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {/* GitHub Link */}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/25"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub 저장소 방문</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {/* Return to 3D Space */}
              <Link
                href="/#projects"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-sm font-mono transition-colors"
              >
                <span>우주 탐험으로 복귀</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

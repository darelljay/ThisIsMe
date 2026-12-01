"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ExternalLink, Code, Target, ArrowRight } from "lucide-react";
import GithubIcon from "./GithubIcon";
import { ProjectItem } from "@/data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel-glow rounded-2xl p-6 sm:p-8 text-slate-100 shadow-2xl border border-sky-500/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Action: Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Header */}
        <div className="mb-6 border-b border-slate-800/80 pb-5">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className="px-2.5 py-1 text-xs font-mono font-medium rounded-md uppercase tracking-wider"
              style={{ backgroundColor: `${project.color}20`, color: project.color, border: `1px solid ${project.color}50` }}
            >
              {project.tag}
            </span>
            <span className="text-xs font-mono text-slate-400">{project.period}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1">
            {project.title}
          </h2>
          <p className="text-sm font-medium text-sky-400 font-mono">{project.subtitle}</p>
        </div>

        {/* Structured Body */}
        <div className="space-y-6 text-sm">
          {/* Quick Highlight */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300 leading-relaxed font-sans">
            {project.oneLineSummary}
          </div>

          {/* 1. Overview */}
          <div>
            <h3 className="text-xs uppercase font-mono tracking-widest text-slate-400 mb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              Overview
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm">{project.overview}</p>
          </div>

          {/* 2. Problem & Motivation */}
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs uppercase font-mono tracking-widest text-amber-400 mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-amber-400" />
              Problem & Motivation
            </h3>
            <p className="text-slate-300 leading-relaxed">{project.problemAndMotivation}</p>
          </div>

          {/* 3. Tech Stack */}
          <div>
            <h3 className="text-xs uppercase font-mono tracking-widest text-slate-400 mb-2.5 flex items-center gap-2">
              <Code className="w-4 h-4 text-indigo-400" />
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800/80 border border-slate-700 text-sky-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links & Full Page Navigation */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href={`/projects/${project.id}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/25"
            >
              <span>전체 상세 페이지 보기 (Full Case Study)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-mono transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub View</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

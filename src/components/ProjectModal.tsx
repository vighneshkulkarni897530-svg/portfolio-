"use client";

import React, { useEffect } from "react";
import { Project } from "@/data/projects";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  Layers,
  Shield,
  Activity,
  Calendar,
  AlertCircle
} from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-[#0d121f] light:bg-white border border-white/15 light:border-slate-300 shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 light:bg-slate-100 text-slate-300 light:text-slate-600 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">
              {project.category}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                project.status === "Completed"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
              }`}
            >
              {project.status}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 inline mr-1" />
              {project.year}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white light:text-slate-900">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base font-medium text-blue-400">
            {project.subtitle}
          </p>
        </div>

        {/* Key Metrics row */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-3 my-6">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-900/80 light:bg-slate-50 border border-white/5 light:border-slate-200 text-center"
              >
                <div className="text-base sm:text-xl font-bold text-blue-400">
                  {m.value}
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Deep Dive Description */}
        <div className="space-y-6 text-sm text-slate-300 light:text-slate-700 leading-relaxed my-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 mb-2">
              Overview
            </h3>
            <p>{project.longDescription}</p>
          </div>

          {/* Problem Statement */}
          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-200 light:text-red-900 light:bg-red-50">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-400 light:text-red-700 mb-1 flex items-center space-x-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Problem Statement</span>
            </h4>
            <p className="text-xs sm:text-sm">{project.problemStatement}</p>
          </div>

          {/* Solution Architecture */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 mb-2.5 flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span>Architecture & Implementation</span>
            </h3>
            <ul className="space-y-2">
              {project.solutionArchitecture.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 mb-2.5 flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Key Features</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-2 p-2.5 rounded-lg bg-slate-900/50 light:bg-slate-50 border border-white/5 light:border-slate-200 text-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Badges */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 mb-2">
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-blue-900/30 text-blue-300 light:bg-blue-50 light:text-blue-700 border border-blue-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-white/10 light:border-slate-200">
          <div className="flex items-center space-x-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/30 transition-all hover:-translate-y-0.5"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 light:text-slate-800 bg-slate-800 light:bg-slate-100 hover:bg-slate-700 border border-white/10 light:border-slate-300 transition-all hover:-translate-y-0.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}


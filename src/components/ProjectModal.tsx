"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Project } from "@/data/projects";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-3xl rounded-3xl bg-[#0c1021] border border-purple-500/40 shadow-[0_0_50px_rgba(139,92,246,0.3)] p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#151a33] text-slate-300 hover:text-white hover:bg-purple-600/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30">
              {project.category}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                project.status === "Completed"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                  : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
              }`}
            >
              {project.status}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 inline mr-1 text-purple-400" />
              {project.year}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base font-semibold text-purple-400">
            {project.subtitle}
          </p>
        </div>

        {/* Full Project View Preview in Browser Chrome */}
        <div className="my-6 rounded-2xl overflow-hidden border border-purple-500/30 bg-[#090d20] shadow-2xl">
          <div className="h-8 px-4 bg-[#0d122b] border-b border-purple-500/20 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="px-3 py-0.5 rounded-md bg-[#070a18] border border-purple-500/20 flex items-center space-x-1.5 text-[11px] font-mono text-purple-300 max-w-sm truncate">
              <span className="text-emerald-400">🔒</span>
              <span className="truncate">{project.liveDemoUrl}</span>
            </div>
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-purple-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="relative w-full h-[360px] sm:h-[460px] overflow-hidden bg-[#070a1a]">
            {/* Fallback image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              className={`absolute inset-0 w-full h-full object-cover object-top pointer-events-none transition-opacity duration-300 ${
                project.supportsIframe ? "opacity-30" : "opacity-100"
              }`}
              loading="lazy"
            />

            {/* Live Interactive Web Viewport (when permitted) */}
            {project.supportsIframe ? (
              <iframe
                src={
                  project.id === "restaurant-portal"
                    ? `/api/preview?url=${encodeURIComponent(project.liveDemoUrl)}`
                    : project.liveDemoUrl
                }
                title={`${project.title} live interactive preview`}
                className="w-full h-full border-0 relative z-10 bg-[#090d20]"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            ) : (
              <div className="absolute bottom-4 right-4 z-10">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-purple-600/90 hover:bg-purple-600 text-white text-xs font-semibold flex items-center gap-2 shadow-lg backdrop-blur-md transition-all"
                >
                  <span>Open Live Project</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Narrative */}
        <div className="my-6 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">
            System Overview
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.longDescription}
          </p>
        </div>

        {/* Key Features List */}
        <div className="my-6 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">
            Key Architecture & Features
          </h4>
          <ul className="space-y-2">
            {project.keyFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Badges */}
        <div className="my-6 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-[#151a33] text-purple-300 border border-purple-500/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-6 border-t border-purple-500/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all hover:scale-105"
            >
              <svg className="w-3.5 h-3.5 fill-current text-white mr-1" viewBox="0 0 76 65">
                <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
              </svg>
              <span>View on Vercel</span>
              <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-semibold text-purple-300 bg-[#151a33] hover:bg-[#1e2548] border border-purple-500/30 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>Source Repository</span>
            </a>

            <Link
              href={`/projects/${project.slug || project.id}`}
              onClick={onClose}
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-purple-300 bg-[#151a33] hover:bg-[#1e2548] border border-purple-500/30 transition-all"
            >
              <span>Full Case Study</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

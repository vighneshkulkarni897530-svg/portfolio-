"use client";

import React, { useState } from "react";
import { projectsData, Project } from "@/data/projects";
import { ProjectModal } from "./ProjectModal";
import {
  Briefcase,
  ExternalLink,
  Github,
  Info,
  Layers,
  Sparkles,
  ShieldAlert,
  ShoppingCart,
  Wrench,
  TrendingUp,
  Box,
  Eye,
  Cpu,
  Landmark,
  Compass,
  UtensilsCrossed
} from "lucide-react";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    "All",
    "AI & Cybersecurity",
    "Full-Stack",
    "AI & FinTech",
    "3D & Geospatial"
  ];

  const filteredProjects = projectsData.filter((p) => {
    if (selectedCategory === "All") return true;
    return p.category === selectedCategory;
  });

  const getProjectIcon = (id: string) => {
    switch (id) {
      case "promptshield":
        return ShieldAlert;
      case "renthub":
        return ShoppingCart;
      case "wepsun-engineering":
        return Wrench;
      case "finnews-ai":
        return TrendingUp;
      case "digital-twin-ulpin":
        return Box;
      case "microprocessor-8086":
        return Cpu;
      case "voice-of-village":
        return Landmark;
      case "railway-train-schedule":
        return Compass;
      case "restaurant-portal":
        return UtensilsCrossed;
      default:
        return Layers;
    }
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Briefcase className="w-3.5 h-3.5 text-purple-400" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Selected Engineering Projects
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Real-world systems spanning LLM cybersecurity guardrails, enterprise AMC platforms, P2P marketplaces, and 3D digital twins.
          </p>
        </div>

        {/* Category Filters matching screenshot pill tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] scale-105"
                  : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const Icon = getProjectIcon(project.id);

            return (
              <div
                key={project.id}
                className="group relative rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-purple-400/70 p-5 shadow-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Preview Box: Live Web Look Embedded & Click to Open Live Web */}
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Click to open live ${project.title}`}
                    className="relative w-full h-52 rounded-xl bg-[#090d20] border border-purple-500/25 hover:border-purple-400/80 overflow-hidden mb-4 cursor-pointer group/thumb flex flex-col select-none shadow-lg transition-all"
                  >
                    {/* Mini Browser Bar Header */}
                    <div className="h-7 px-3 bg-[#0d122b]/95 border-b border-purple-500/20 flex items-center justify-between z-10 flex-shrink-0">
                      {/* Traffic lights */}
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500/80 inline-block" />
                        <span className="w-2 h-2 rounded-full bg-amber-500/80 inline-block" />
                        <span className="w-2 h-2 rounded-full bg-emerald-500/80 inline-block" />
                      </div>

                      {/* URL Badge */}
                      <div className="px-2.5 py-0.5 rounded-md bg-[#070a18] border border-purple-500/20 flex items-center space-x-1 text-[10px] font-mono text-purple-300 max-w-[170px] truncate">
                        <span className="text-[9px] text-emerald-400">🔒</span>
                        <span className="truncate">
                          {project.liveDemoUrl.replace("https://", "").replace(/\/$/, "")}
                        </span>
                      </div>

                      {/* Live Indicator & Open Icon */}
                      <div className="flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <ExternalLink className="w-3 h-3 text-purple-400 group-hover/thumb:text-cyan-300 transition-colors" />
                      </div>
                    </div>

                    {/* Live Web Viewport (Actual Web Look Visible) */}
                    <div className="relative flex-1 w-full overflow-hidden bg-[#070a1a]">
                      {/* High-res snapshot backdrop */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={`${project.title} live interface preview`}
                        className={`absolute inset-0 w-full h-full object-cover object-top pointer-events-none transition-opacity duration-300 ${
                          project.supportsIframe ? "opacity-40" : "opacity-100"
                        }`}
                        loading="lazy"
                      />

                      {/* Live Scaled Embedded Website Iframe */}
                      {project.supportsIframe && (
                        <iframe
                          src={
                            project.id === "wepsun-engineering" || project.id === "restaurant-portal"
                              ? `/api/preview?url=${encodeURIComponent(project.liveDemoUrl)}`
                              : project.liveDemoUrl
                          }
                          title={`${project.title} live web look`}
                          className="w-[1280px] h-[800px] border-0 pointer-events-none origin-top-left absolute top-0 left-0 bg-[#090d20]"
                          style={{
                            transform: "scale(0.31)",
                            width: "323%",
                            height: "323%"
                          }}
                          loading="lazy"
                          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        />
                      )}

                      {/* Status badge */}
                      <div className="absolute top-2 right-2 z-10 pointer-events-none">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-bold border shadow-md backdrop-blur-md ${
                            project.status === "Completed"
                              ? "bg-emerald-950/90 text-emerald-300 border-emerald-500/40"
                              : "bg-amber-950/90 text-amber-300 border-amber-500/40"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      {/* Hover Overlay: Click to Open Web */}
                      <div className="absolute inset-0 bg-[#070a1a]/65 backdrop-blur-[1px] opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <span className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white text-xs font-semibold flex items-center gap-2 shadow-2xl border border-purple-300/40 transform translate-y-1.5 group-hover/thumb:translate-y-0 transition-transform">
                          <span>Open Live Web</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </a>

                  {/* Title & Tagline */}
                  <h3
                    onClick={() => setActiveProject(project)}
                    className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors cursor-pointer line-clamp-1 mb-1"
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-purple-400 mb-2">
                    {project.subtitle}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#151a33] text-purple-300 border border-purple-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons matching the theme */}
                <div className="pt-3 border-t border-purple-500/15 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold text-slate-200 bg-[#151a33] hover:bg-purple-950/60 border border-purple-500/30 hover:border-purple-400 flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <Info className="w-3.5 h-3.5 text-purple-400" />
                    <span>Details</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl text-slate-200 bg-[#151a33] hover:bg-purple-950/60 border border-purple-500/30 hover:border-purple-400 flex items-center justify-center transition-all shadow-sm"
                    title="View GitHub"
                  >
                    <Github className="w-3.5 h-3.5 text-purple-400" />
                  </a>

                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl text-slate-200 bg-[#151a33] hover:bg-purple-950/60 border border-purple-500/30 hover:border-purple-400 flex items-center justify-center transition-all shadow-sm group/btn"
                    title="View Project on Vercel"
                  >
                    <svg className="w-3.5 h-3.5 fill-current text-purple-300 group-hover/btn:text-white transition-colors" viewBox="0 0 76 65">
                      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for full project details */}
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </div>
    </section>
  );
}

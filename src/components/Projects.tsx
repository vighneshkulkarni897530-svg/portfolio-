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
                  {/* Top Preview Canvas: Real Project View in Browser Chrome */}
                  <div
                    onClick={() => setActiveProject(project)}
                    className="relative w-full h-48 rounded-xl bg-[#090d20] border border-purple-500/20 overflow-hidden mb-4 cursor-pointer group/thumb flex flex-col select-none shadow-inner"
                  >
                    {/* Mini Browser Bar Header */}
                    <div className="h-7 px-3 bg-[#0d122b]/95 border-b border-purple-500/20 flex items-center justify-between z-10">
                      {/* Traffic lights */}
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500/80 inline-block" />
                        <span className="w-2 h-2 rounded-full bg-amber-500/80 inline-block" />
                        <span className="w-2 h-2 rounded-full bg-emerald-500/80 inline-block" />
                      </div>

                      {/* URL Badge */}
                      <div className="px-2.5 py-0.5 rounded-md bg-[#070a18] border border-purple-500/20 flex items-center space-x-1 text-[10px] font-mono text-purple-300 max-w-[180px] truncate">
                        <span className="text-[9px] text-emerald-400">🔒</span>
                        <span className="truncate">
                          {project.liveDemoUrl.replace("https://", "").replace(/\/$/, "")}
                        </span>
                      </div>

                      {/* Live Indicator */}
                      <div className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase">LIVE</span>
                      </div>
                    </div>

                    {/* Project View Image */}
                    <div className="relative flex-1 w-full overflow-hidden bg-[#070a1a]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={`${project.title} live interface preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/thumb:scale-[1.03]"
                        loading="lazy"
                      />

                      {/* Status badge */}
                      <div className="absolute top-2 right-2 z-10">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-bold border shadow-md backdrop-blur-md ${
                            project.status === "Completed"
                              ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/40"
                              : "bg-amber-950/80 text-amber-300 border-amber-500/40"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      {/* Quick view hover overlay */}
                      <div className="absolute inset-0 bg-[#070a1acc]/70 backdrop-blur-[2px] opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <span className="px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg border border-purple-400/50 transform translate-y-1 group-hover/thumb:translate-y-0 transition-transform">
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </span>
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-3 py-1.5 rounded-xl bg-[#151a33] text-purple-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg border border-purple-400/40 hover:bg-purple-900/50 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </div>
                  </div>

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

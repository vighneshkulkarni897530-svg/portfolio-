"use client";

import React, { useState } from "react";
import { skillCategories, SkillCategory, SkillItem } from "@/data/skills";
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Sparkles,
  Search,
  Layers,
  Terminal,
  ShieldCheck
} from "lucide-react";

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryIcons: Record<string, React.ElementType> = {
    programming: Terminal,
    frontend: Layout,
    backend: Server,
    database: Database,
    "ai-development": BrainCircuit,
  };

  const filteredCategories = skillCategories.filter((cat) => {
    if (selectedCategory !== "all" && cat.id !== selectedCategory) return false;
    return true;
  });

  const getFilteredSkills = (cat: SkillCategory) => {
    return cat.skills.filter((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.experience && s.experience.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      {/* Background ambient purple light */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Code2 className="w-3.5 h-3.5 text-purple-400" />
            <span>Technical Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Skills & Technical Toolkit
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Structured proficiencies across full-stack development, modern AI workflows, cybersecurity, and system architecture.
          </p>
        </div>

        {/* Filter and Search Bar matching theme */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] scale-105"
                  : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50"
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => {
              const Icon = categoryIcons[cat.id] || Code2;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] scale-105"
                      : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-purple-400" />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-2xl bg-[#0c1021] text-xs text-white placeholder-slate-400 border border-purple-500/20 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 shadow-inner"
            />
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Code2;
            const skills = getFilteredSkills(cat);

            if (skills.length === 0) return null;

            return (
              <div
                key={cat.id}
                className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-purple-400/60 p-6 shadow-xl hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 pb-4 mb-4 border-b border-purple-500/15">
                    <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-white">
                        {cat.title}
                      </h3>
                      <p className="text-[11px] text-purple-300/70">
                        {skills.length} verified competencies
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-3.5">
                    {skills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-200">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[10px] text-purple-400 font-semibold">
                            {skill.level}%
                          </span>
                        </div>
                        {/* Progress Bar with Purple Gradient */}
                        <div className="w-full h-1.5 rounded-full bg-[#151a33] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 shadow-[0_0_8px_rgba(168,85,247,0.6)] transition-all duration-700"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
  Check,
  Search
} from "lucide-react";

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryIcons: Record<string, React.ElementType> = {
    programming: Code2,
    frontend: Layout,
    backend: Server,
    database: Database,
    "ai-development": BrainCircuit,
  };

  const allSkills: { skill: SkillItem; categoryTitle: string }[] = skillCategories.flatMap(
    (cat) => cat.skills.map((s) => ({ skill: s, categoryTitle: cat.title }))
  );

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
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-slate-950/40 light:bg-slate-50/50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Skills & Technical Toolkit
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Structured skill proficiencies across full-stack development, modern AI workflows, and software foundations.
          </p>
          <p className="text-xs text-slate-500 light:text-slate-400 italic">
            * Proficiency percentages are self-assessed and easily editable in <code>src/data/skills.ts</code>.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-900/80 light:bg-slate-200/80 border border-white/10 light:border-slate-300 w-full sm:w-auto">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === "all"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900"
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => {
              const Icon = categoryIcons[cat.id] || Code2;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === cat.id
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.title.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. Python, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-900/80 light:bg-white border border-white/10 light:border-slate-300 text-slate-200 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="space-y-8">
          {filteredCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Code2;
            const skillsToDisplay = getFilteredSkills(category);

            if (skillsToDisplay.length === 0 && searchQuery) {
              return null;
            }

            return (
              <div
                key={category.id}
                className="rounded-3xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 sm:p-8 shadow-xl"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between border-b border-white/10 light:border-slate-200 pb-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white light:text-slate-900">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400 light:text-slate-500">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-500 px-2.5 py-1 rounded-full bg-slate-900 light:bg-slate-100 border border-white/5">
                    {skillsToDisplay.length} Skills
                  </span>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skillsToDisplay.map((skill) => (
                    <div
                      key={skill.name}
                      className="group p-4 rounded-2xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 hover:border-blue-500/30 transition-all hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-sm text-slate-200 light:text-slate-800 group-hover:text-blue-400 transition-colors">
                            {skill.name}
                          </span>
                          {skill.isHighlight && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                              Core
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono font-medium text-slate-400 group-hover:text-blue-400 transition-colors">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full h-1.5 rounded-full bg-slate-800 light:bg-slate-200 overflow-hidden mb-2">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>

                      {/* Brief note */}
                      {skill.experience && (
                        <p className="text-[11px] text-slate-400 light:text-slate-500 line-clamp-1">
                          {skill.experience}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


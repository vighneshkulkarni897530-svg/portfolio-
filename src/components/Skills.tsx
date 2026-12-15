"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories, SkillCategory } from "@/data/skills";
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Search,
  Terminal,
} from "lucide-react";

const CATEGORY_PALETTES = [
  {
    bar: "from-cyan-400 via-sky-500 to-blue-500",
    glow: "shadow-[0_0_10px_rgba(34,211,238,0.65)]",
    badge: "bg-cyan-500/15 border-cyan-400/40 text-cyan-300",
    text: "text-cyan-400",
  },
  {
    bar: "from-purple-500 via-fuchsia-500 to-pink-500",
    glow: "shadow-[0_0_10px_rgba(217,70,239,0.65)]",
    badge: "bg-purple-500/15 border-purple-400/40 text-purple-300",
    text: "text-fuchsia-400",
  },
  {
    bar: "from-emerald-400 via-teal-400 to-cyan-400",
    glow: "shadow-[0_0_10px_rgba(52,211,153,0.65)]",
    badge: "bg-emerald-500/15 border-emerald-400/40 text-emerald-300",
    text: "text-emerald-400",
  },
  {
    bar: "from-amber-400 via-orange-500 to-rose-500",
    glow: "shadow-[0_0_10px_rgba(251,191,36,0.65)]",
    badge: "bg-amber-500/15 border-amber-400/40 text-amber-300",
    text: "text-amber-400",
  },
  {
    bar: "from-indigo-400 via-violet-500 to-cyan-400",
    glow: "shadow-[0_0_10px_rgba(129,140,248,0.65)]",
    badge: "bg-indigo-500/15 border-indigo-400/40 text-indigo-300",
    text: "text-indigo-400",
  },
];

function normalizeCategories(raw?: any[]): SkillCategory[] {
  if (!Array.isArray(raw) || raw.length === 0) return skillCategories;

  return raw.map((cat) => ({
    id: cat.id || (cat.name || cat.title || "cat").toLowerCase().replace(/\s+/g, "-"),
    title: cat.title || cat.name || "Skills",
    description: cat.description || "",
    skills: Array.isArray(cat.skills)
      ? cat.skills.map((s: any) => ({
          name: s.name,
          level: s.level ?? s.proficiency ?? 85,
          experience: s.experience || "",
          isHighlight: s.isHighlight ?? s.featured ?? false,
        }))
      : [],
  }));
}

export function Skills({ categories: initialCategories }: { categories?: any[] }) {
  const categories = normalizeCategories(initialCategories);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryIcons: Record<string, React.ElementType> = {
    programming: Terminal,
    "programming-languages": Terminal,
    frontend: Layout,
    "frontend-development": Layout,
    backend: Server,
    "backend-&-systems": Server,
    database: Database,
    "databases-&-storage": Database,
    "ai-development": BrainCircuit,
    "ai-&-cybersecurity": BrainCircuit,
  };

  const filteredCategories = categories.filter((cat) => {
    if (selectedCategory !== "all" && cat.id !== selectedCategory) return false;
    return true;
  });

  const getFilteredSkills = (cat: SkillCategory) => {
    return cat.skills.filter(
      (s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.experience && s.experience.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      {/* Background ambient multicolor glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Code2 className="w-3.5 h-3.5 text-pink-400" />
            <span>Technical Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Skills &{" "}
            <span className="text-multicolor">Technical Toolkit</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Structured proficiencies across full-stack development, modern AI workflows, cybersecurity, and system architecture.
          </p>
        </motion.div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`relative px-4 py-2 rounded-2xl text-xs font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "text-white"
                  : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50"
              }`}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 shadow-[0_0_20px_rgba(139,92,246,0.4)] -z-10"
                />
              )}
              <span>All Categories</span>
            </button>
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.id] || Code2;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs font-semibold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 shadow-[0_0_20px_rgba(139,92,246,0.4)] -z-10"
                    />
                  )}
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-white" : "text-cyan-400"}`} />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-2xl bg-[#0c1021] text-xs text-white placeholder-slate-400 border border-purple-500/25 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 shadow-inner"
            />
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, catIdx) => {
              const Icon = categoryIcons[cat.id] || Code2;
              const skills = getFilteredSkills(cat);
              const palette = CATEGORY_PALETTES[catIdx % CATEGORY_PALETTES.length];

              if (skills.length === 0) return null;

              return (
                <motion.div
                  layout
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: catIdx * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-cyan-400/50 p-6 shadow-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.18)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-3 pb-4 mb-4 border-b border-purple-500/15">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shadow-sm ${palette.badge}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-white">{cat.title}</h3>
                        <p className={`text-[11px] font-mono ${palette.text}`}>
                          {skills.length} verified competencies
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      {skills.map((skill, sIdx) => (
                        <div key={skill.name} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-200">{skill.name}</span>
                            <span className={`font-mono text-[10px] font-bold ${palette.text}`}>
                              {skill.level}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#151a33] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: 0.1 + sIdx * 0.06, ease: "easeOut" }}
                              className={`h-full rounded-full bg-gradient-to-r ${palette.bar} ${palette.glow}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

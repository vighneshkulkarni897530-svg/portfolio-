"use client";

import React, { useState } from "react";
import { achievementsData } from "@/data/achievements";
import {
  Trophy,
  Award,
  Calendar,
  ExternalLink,
  Sparkles,
  Medal,
  Terminal,
  Flag,
  CheckCircle2
} from "lucide-react";

export function Achievements() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Hackathon", "Academic", "Coding"];

  const filtered = achievementsData.filter((item) => {
    if (filter === "All") return true;
    return item.category === filter;
  });

  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Milestones & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Honors, Hackathons & Key Milestones
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Recognitions earned through competitive hackathons, technical symposiums, and engineering project exhibitions.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                filter === cat
                  ? "bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] scale-105"
                  : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-purple-400/70 p-6 shadow-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-amber-400 shadow-sm">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-1 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-purple-400 mb-2">
                  {item.organization}
                </p>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-purple-500/15 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-purple-400" />
                  <span>{item.date}</span>
                </span>
                <span className="font-semibold text-emerald-400">Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

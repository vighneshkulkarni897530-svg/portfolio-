"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { achievementsData, AchievementItem } from "@/data/achievements";
import {
  Trophy,
  Calendar,
} from "lucide-react";

function normalizeAchievements(raw?: any[]): AchievementItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return achievementsData;
  return raw.map((item, idx) => {
    const match = achievementsData.find((a) => a.id === item.id || a.title === item.title);
    return {
      id: item.id || `ach-${idx}`,
      title: item.title,
      organization: item.organization,
      date: item.date,
      description: item.description,
      category: (item.category || match?.category || "Hackathon") as AchievementItem["category"],
      highlights: item.highlights || match?.highlights || [],
      badgeText: item.badgeText || item.badge || item.rank || match?.badgeText || "Verified",
      verificationNote: item.verificationNote || match?.verificationNote,
      certificatePdf: item.certificatePdf || match?.certificatePdf,
    };
  });
}

export function Achievements({ achievements: initialAchievements }: { achievements?: any[] }) {
  const items = normalizeAchievements(initialAchievements);
  const [filter, setFilter] = useState<string>("All");

  const categories = [
    "All",
    ...Array.from(new Set(items.map((i) => i.category))).filter(Boolean),
  ];

  const filtered = items.filter((item) => {
    if (filter === "All") return true;
    return item.category === filter;
  });

  const badgeColors = [
    "text-amber-400 border-amber-500/30 bg-amber-500/10",
    "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    "text-pink-400 border-pink-500/30 bg-pink-500/10",
    "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  ];

  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-amber-300 text-xs font-semibold shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Milestones & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Honors, Hackathons &{" "}
            <span className="text-multicolor-warm">Key Milestones</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Recognitions earned through competitive hackathons, technical symposiums, and engineering project exhibitions.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                filter === cat
                  ? "bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 text-white shadow-[0_0_20px_rgba(244,114,182,0.35)] scale-105"
                  : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-amber-400/60 p-6 shadow-xl hover:shadow-[0_0_30px_rgba(251,191,36,0.18)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-400 shadow-sm">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${badgeColors[idx % badgeColors.length]}`}>
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-multicolor-cool mb-2 inline-block">
                    {item.organization}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-500/15 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{item.date}</span>
                  </span>
                  <span className="font-semibold text-emerald-400">Verified</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

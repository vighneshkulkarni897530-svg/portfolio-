"use client";

import React from "react";
import { achievementsData } from "@/data/achievements";
import {
  Sparkles,
  Trophy,
  CheckCircle2,
  Calendar,
  Layers,
  Code,
  Users,
  Compass,
  FileText,
  ExternalLink
} from "lucide-react";

export function Achievements() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Hackathon":
        return Trophy;
      case "Innovation":
        return Sparkles;
      case "Competition":
        return Code;
      case "Workshop":
        return Compass;
      default:
        return Users;
    }
  };

  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-slate-950/40 light:bg-slate-50/50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>Milestones & Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Honors & Technical Achievements
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Demonstrated commitment through national-level hackathons, continuous problem solving, and technological innovation.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievementsData.map((item) => {
            const Icon = getCategoryIcon(item.category);
            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between rounded-3xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600/20 via-indigo-600/15 to-violet-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-400 border border-blue-500/25">
                        {item.badgeText}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 mt-1 flex items-center space-x-1">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {item.date}
                      </span>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <div className="space-y-1 mb-3">
                    <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                      {item.organization}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white light:text-slate-900 group-hover:text-blue-400 transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Highlights checklist */}
                  <div className="space-y-2 mb-6">
                    {item.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300 light:text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer with verification note & PDF link */}
                <div className="pt-4 border-t border-white/10 light:border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  {item.verificationNote && (
                    <span className="font-mono text-emerald-400">
                      {item.verificationNote}
                    </span>
                  )}
                  {item.certificatePdf && (
                    <a
                      href={item.certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/30 font-semibold transition-all"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View PDF</span>
                      <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

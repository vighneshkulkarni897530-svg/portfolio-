"use client";

import React from "react";
import { educationData } from "@/data/education";
import {
  GraduationCap,
  Calendar,
  MapPin,
  BookOpen,
  Award,
  CheckCircle2
} from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-slate-950/40 light:bg-slate-50/50">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Education & Academic Foundation
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Formal training in Computer Engineering, computer science theories, and real-world system development.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-blue-500/30 space-y-12">
          {educationData.map((item) => (
            <div key={item.id} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-[#090d16] light:bg-white border-2 border-blue-500 flex items-center justify-center group-hover:scale-125 transition-transform">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
              </div>

              {/* Education Card */}
              <div className="rounded-3xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10">
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        {item.fieldOfStudy}
                      </span>
                      {item.isCurrent && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          Currently Pursuing
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white light:text-slate-900 mt-1">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-semibold text-slate-300 light:text-slate-700 mt-0.5">
                      {item.institution}
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-start sm:items-end text-xs text-slate-400 space-y-1">
                    <span className="inline-flex items-center space-x-1.5 font-mono px-2.5 py-1 rounded-lg bg-slate-900 light:bg-slate-100 border border-white/5">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      <span>
                        {item.startYear} &ndash; {item.endYear}
                      </span>
                    </span>
                    <span className="inline-flex items-center space-x-1 text-slate-500 light:text-slate-400">
                      <MapPin className="w-3 h-3" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 light:text-slate-600 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Relevant Coursework */}
                <div className="mb-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 mb-2.5 flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                    <span>Key Coursework</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.relevantCoursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-white/5 light:border-slate-200"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 mb-2 flex items-center space-x-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>Academic Highlights</span>
                  </h4>
                  <div className="space-y-1.5">
                    {item.keyHighlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300 light:text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


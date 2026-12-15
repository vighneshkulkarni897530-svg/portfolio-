"use client";

import React from "react";
import { educationData } from "@/data/education";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Education & Academic Journey
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Formal foundations in computer engineering, algorithmic thinking, and modern software design.
          </p>
        </div>

        {/* Modern Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central glowing line */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-purple-500 via-indigo-500 to-transparent" />

          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node Badge with Glow */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0c1021] border-2 border-purple-500 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.5)] z-10">
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-12 sm:ml-0 w-full sm:w-1/2 ${
                      isEven ? "sm:pl-10" : "sm:pr-10"
                    }`}
                  >
                    <div className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-purple-400/60 p-6 shadow-xl hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {item.endYear ? `${item.startYear} - ${item.endYear}` : item.startYear}
                          </span>
                        </span>
                        {item.grade && (
                          <span className="text-xs font-bold text-emerald-400">
                            {item.grade}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-white mb-1">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-purple-400 mb-2">
                        {item.institution}
                      </p>

                      <div className="flex items-center space-x-1 text-xs text-slate-400 mb-4">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{item.location}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Coursework Tags */}
                      {item.relevantCoursework && item.relevantCoursework.length > 0 && (
                        <div className="pt-3 border-t border-purple-500/15">
                          <span className="text-[10px] font-mono text-purple-300/80 uppercase tracking-wider block mb-2">
                            Key Coursework:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {item.relevantCoursework.slice(0, 5).map((course) => (
                              <span
                                key={course}
                                className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#151a33] text-purple-300 border border-purple-500/20"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

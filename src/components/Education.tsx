"use client";

import React from "react";
import { motion } from "framer-motion";
import { educationData, EducationItem } from "@/data/education";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

function normalizeEducation(raw?: any[]): EducationItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return educationData;

  return raw.map((item, idx) => {
    // Support both DB model (period, score, coursework, highlights) and static model (startYear, endYear, grade, relevantCoursework)
    let startYear = item.startYear || "";
    let endYear = item.endYear || "";

    if (!startYear && item.period) {
      const parts = String(item.period).split("-").map((s: string) => s.trim());
      startYear = parts[0] || item.period;
      endYear = parts[1] || "";
    }

    return {
      id: item.id || `edu-${idx}`,
      degree: item.degree,
      fieldOfStudy: item.fieldOfStudy || "Computer Engineering",
      institution: item.institution,
      location: item.location,
      startYear,
      endYear,
      grade: item.grade || item.score || "",
      description:
        item.description ||
        (Array.isArray(item.highlights) && item.highlights[0]) ||
        "Focused engineering and academic coursework.",
      relevantCoursework: item.relevantCoursework || item.coursework || [],
      keyHighlights: item.keyHighlights || item.highlights || [],
      isCurrent: Boolean(item.isCurrent || item.score === "Pursuing"),
    };
  });
}

export function Education({ education: initialEducation }: { education?: any[] }) {
  const items = normalizeEducation(initialEducation);

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <GraduationCap className="w-3.5 h-3.5 text-pink-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Education &{" "}
            <span className="text-multicolor">Academic Journey</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Formal foundations in computer engineering, algorithmic thinking, and modern software design.
          </p>
        </motion.div>

        {/* Modern Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central glowing multicolor animated beam */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="origin-top absolute top-4 bottom-4 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500"
          />

          <div className="space-y-12">
            {items.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28, x: isEven ? 20 : -20 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node Badge with Animated Pulse */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0c1021] border-2 border-cyan-400 flex items-center justify-center text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.55)] z-10">
                    <span className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-30" />
                    <GraduationCap className="w-4 h-4 relative z-10" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-12 sm:ml-0 w-full sm:w-1/2 ${
                      isEven ? "sm:pl-10" : "sm:pr-10"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="rounded-2xl bg-[#0c1021] border border-purple-500/25 hover:border-cyan-400/60 p-6 shadow-xl hover:shadow-[0_0_28px_rgba(34,211,238,0.2)] transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                          <Calendar className="w-3 h-3 text-pink-400" />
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
                      <p className="text-sm font-medium text-multicolor-cool mb-2 inline-block">
                        {item.institution}
                      </p>

                      <div className="flex items-center space-x-1 text-xs text-slate-400 mb-4">
                        <MapPin className="w-3.5 h-3.5 text-pink-400" />
                        <span>{item.location}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Coursework Tags */}
                      {item.relevantCoursework && item.relevantCoursework.length > 0 && (
                        <div className="pt-3 border-t border-purple-500/15">
                          <span className="text-[10px] font-mono text-amber-300/90 uppercase tracking-wider block mb-2">
                            Key Coursework:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {item.relevantCoursework.slice(0, 5).map((course, cIdx) => {
                              const tagColors = [
                                "text-cyan-300 border-cyan-500/25",
                                "text-purple-300 border-purple-500/25",
                                "text-pink-300 border-pink-500/25",
                                "text-emerald-300 border-emerald-500/25",
                                "text-amber-300 border-amber-500/25",
                              ];
                              return (
                                <span
                                  key={course}
                                  className={`px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#151a33] border ${tagColors[cIdx % tagColors.length]}`}
                                >
                                  {course}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

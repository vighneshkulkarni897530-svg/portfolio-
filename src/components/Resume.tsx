"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import {
  FileText,
  Download,
  ExternalLink,
  Briefcase,
  GraduationCap,
} from "lucide-react";

export function Resume({
  profile: initialProfile,
  resume: initialResume,
}: {
  profile?: any;
  resume?: any;
}) {
  const resumeUrl = initialResume?.url || initialProfile?.resumeUrl || profileData.resumeUrl;
  const profile = {
    ...profileData,
    ...(initialProfile || {}),
    resumeUrl,
  };
  const [activeTab, setActiveTab] = useState<"summary" | "highlights">("summary");

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <FileText className="w-3.5 h-3.5 text-pink-400" />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Professional Resume &amp;{" "}
            <span className="text-multicolor">Credentials</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Review my verified academic qualifications, engineering projects, and technical skills directly or download the full document.
          </p>
        </motion.div>

        {/* Action Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#0c1021] border border-purple-500/30 mb-10 shadow-[0_0_30px_rgba(139,92,246,0.2)]"
        >
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">
                {profile.name} - Resume (PDF)
              </h3>
              <p className="text-xs text-slate-400">
                Latest updated resume for AI &amp; Full-Stack Developer roles
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-center">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-semibold text-slate-200 bg-[#151a33] hover:bg-purple-950/60 border border-cyan-400/30 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={profile.resumeUrl}
              download="Vighnesh_Kulkarni_Resume.pdf"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:from-cyan-400 hover:to-pink-400 shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>

        {/* Embedded Interactive Resume Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-[#0c1021] border border-purple-500/25 shadow-2xl overflow-hidden p-6 sm:p-10 space-y-8"
        >
          <div className="border-b border-purple-500/15 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-multicolor-cool inline-block">
                {profile.name}
              </h3>
              <p className="text-sm font-semibold text-purple-300 mt-0.5">
                {profile.headline}
              </p>
            </div>
            <div className="text-xs text-slate-400 sm:text-right space-y-1">
              <div>{profile.location}</div>
              <div>{profile.email}</div>
            </div>
          </div>

          {/* Quick Resume Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </h4>
              <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20 space-y-1">
                <div className="font-bold text-sm text-white">
                  B.Tech in Computer Engineering
                </div>
                <div className="text-xs text-slate-300">
                  Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune
                </div>
                <div className="text-[11px] font-mono text-cyan-400">
                  2025 (Pursuing)
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-pink-400 flex items-center space-x-2">
                <Briefcase className="w-4 h-4" />
                <span>Key Core Systems</span>
              </h4>
              <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20 space-y-1">
                <div className="font-bold text-sm text-white">
                  PromptShield &amp; RentHub Platforms
                </div>
                <div className="text-xs text-slate-300">
                  AI security guardrails, FastAPI, Next.js & PostgreSQL
                </div>
                <div className="text-[11px] font-mono text-purple-400">
                  Full-Stack Architecture
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

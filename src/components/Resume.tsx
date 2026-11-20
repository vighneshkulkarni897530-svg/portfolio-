"use client";

import React, { useState } from "react";
import { profileData } from "@/data/profile";
import {
  FileText,
  Download,
  ExternalLink,
  CheckCircle,
  Briefcase,
  GraduationCap,
  Sparkles,
  Eye,
  Award
} from "lucide-react";

export function Resume() {
  const [activeTab, setActiveTab] = useState<"summary" | "highlights">("summary");

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-slate-950/40 light:bg-slate-50/50">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Professional Resume & Credentials
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Review my verified academic qualifications, engineering projects, and technical skills directly or download the full document.
          </p>
        </div>

        {/* Action Callout Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-900/30 via-indigo-900/20 to-purple-900/30 border border-blue-500/30 mb-10 shadow-lg">
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white light:text-slate-900">
                Vighnesh Kulkarni - Resume (PDF)
              </h3>
              <p className="text-xs text-slate-400">
                Latest updated resume for AI & Full-Stack Developer roles
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-center">
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 light:text-slate-700 bg-slate-900/80 light:bg-slate-100 hover:bg-slate-800 border border-white/10 light:border-slate-300 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={profileData.resumeUrl}
              download="Vighnesh_Kulkarni_Resume.pdf"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/25 transition-all hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Interactive In-Page Resume Document Preview */}
        <div className="rounded-3xl bg-[#0d121f] light:bg-white border border-white/15 light:border-slate-300 shadow-2xl p-6 sm:p-10 space-y-8">
          {/* Resume Header */}
          <div className="border-b border-white/10 light:border-slate-200 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white light:text-slate-900">
                  {profileData.name}
                </h3>
                <p className="text-sm font-semibold text-blue-400 mt-1">
                  {profileData.headline}
                </p>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <p>{profileData.location}</p>
                <p>{profileData.email}</p>
                <p>{profileData.github}</p>
              </div>
            </div>
          </div>

          {/* Education Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center space-x-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h4>
            <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <p className="font-bold text-sm text-white light:text-slate-900">
                  {profileData.degree}
                </p>
                <span className="text-xs font-mono text-slate-400">2022 &ndash; 2026</span>
              </div>
              <p className="text-xs text-slate-400 light:text-slate-600">
                {profileData.college}
              </p>
            </div>
          </div>

          {/* Core Projects Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center space-x-2">
              <Briefcase className="w-4 h-4" />
              <span>Key Software Projects</span>
            </h4>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-bold text-sm text-white light:text-slate-900">
                    PromptShield &bull; AI LLM Security & Injection Defense
                  </h5>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                    Python, FastAPI, React, PostgreSQL
                  </span>
                </div>
                <p className="text-xs text-slate-400 light:text-slate-600">
                  Engineered an enterprise security firewall detecting adversarial prompt injection, jailbreaks, and sensitive data leakage with sub-100ms inspection latency.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-bold text-sm text-white light:text-slate-900">
                    RentHub &bull; Peer-to-Peer Rental Marketplace
                  </h5>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">
                    Next.js, TypeScript, MongoDB
                  </span>
                </div>
                <p className="text-xs text-slate-400 light:text-slate-600">
                  Built full-stack rental platform supporting booking workflows, deposit calculations, catalog searches, and verified user profiles.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-bold text-sm text-white light:text-slate-900">
                    FinNews AI &bull; Financial News Summarizer
                  </h5>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-400">
                    Python, FastAPI, Groq AI
                  </span>
                </div>
                <p className="text-xs text-slate-400 light:text-slate-600">
                  Implemented ultra-fast LLM news ingestion translating complex economic terminology into actionable executive summaries.
                </p>
              </div>
            </div>
          </div>

          {/* Technical Skills Overview */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Technical Skills Summary</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200">
                <span className="font-semibold text-white light:text-slate-900">Languages:</span>{" "}
                <span className="text-slate-400">Python, TypeScript, JavaScript, C++, C</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200">
                <span className="font-semibold text-white light:text-slate-900">Frontend:</span>{" "}
                <span className="text-slate-400">React, Next.js (App Router), Tailwind CSS, HTML/CSS</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200">
                <span className="font-semibold text-white light:text-slate-900">Backend & DB:</span>{" "}
                <span className="text-slate-400">Node.js, Express, FastAPI, PostgreSQL, MongoDB</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200">
                <span className="font-semibold text-white light:text-slate-900">AI & Security:</span>{" "}
                <span className="text-slate-400">Generative AI, Prompt Engineering, LLM Security, REST APIs</span>
              </div>
            </div>
          </div>

          {/* Key Verified Credentials */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center space-x-2">
              <Award className="w-4 h-4" />
              <span>Verified Certifications</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-center justify-between">
                <span className="font-medium text-white light:text-slate-900">Introduction to Python &bull; Pearson</span>
                <span className="text-[10px] font-mono text-emerald-400">Verified</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-center justify-between">
                <span className="font-medium text-white light:text-slate-900">AI Specialist - BFSI &bull; NASSCOM</span>
                <span className="text-[10px] font-mono text-emerald-400">Virtual Internship</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-center justify-between">
                <span className="font-medium text-white light:text-slate-900">C & C++ Programming (Grade A+) &bull; Imarticus</span>
                <span className="text-[10px] font-mono text-emerald-400">Grade A+</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/40 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-center justify-between">
                <span className="font-medium text-white light:text-slate-900">Digital Marketing in AI Era &bull; NPTEL</span>
                <span className="text-[10px] font-mono text-emerald-400">84% Elite</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


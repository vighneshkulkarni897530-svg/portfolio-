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
  Code2,
  Award,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Trophy,
  Sparkles,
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
    github: initialProfile?.githubUrl || initialProfile?.github || profileData.github,
    linkedin: initialProfile?.linkedinUrl || initialProfile?.linkedin || profileData.linkedin,
    resumeUrl,
  };
  const [viewMode, setViewMode] = useState<"executive" | "pdf">("executive");

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <FileText className="w-3.5 h-3.5 text-pink-400" />
            <span>ATS-Optimized Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Professional Resume &amp;{" "}
            <span className="text-multicolor">Credentials</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Recruiter-ready engineering resume highlighting production deployments, measurable system impact, and verified technical credentials.
          </p>
        </motion.div>

        {/* Action Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#0c1021] border border-purple-500/30 mb-8 shadow-[0_0_30px_rgba(139,92,246,0.2)]"
        >
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-cyan-500/20 via-purple-600/20 to-pink-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">
                {profile.name} — Software &amp; AI Developer Resume (PDF)
              </h3>
              <p className="text-xs text-slate-400">
                1-Page ATS-Friendly Format &bull; Clickable GitHub, LinkedIn &amp; Live Demo Links
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "executive" ? "pdf" : "executive")}
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-purple-200 bg-[#151a33] hover:bg-purple-950/70 border border-purple-400/35 transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-pink-400" />
              <span>{viewMode === "executive" ? "Preview PDF Document" : "Executive Summary View"}</span>
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-slate-200 bg-[#151a33] hover:bg-purple-950/60 border border-cyan-400/30 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              <span>Open Tab</span>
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

        {/* Embedded Interactive Resume Sheet OR Live PDF Viewer */}
        {viewMode === "pdf" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-[#0c1021] border border-purple-500/30 shadow-2xl overflow-hidden h-[780px] flex flex-col"
          >
            <div className="px-5 py-3 bg-[#080b18] border-b border-purple-500/20 flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Rendered PDF — public/resume.pdf</span>
              </span>
              <a
                href={profile.resumeUrl}
                download="Vighnesh_Kulkarni_Resume.pdf"
                className="text-cyan-400 hover:text-cyan-300 font-semibold"
              >
                Save Copy ↓
              </a>
            </div>
            <iframe
              src={`${profile.resumeUrl}#view=FitH`}
              title="Vighnesh Kulkarni ATS Resume PDF"
              className="w-full flex-1 border-0 bg-white"
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-[#0c1021] border border-purple-500/25 shadow-2xl overflow-hidden p-6 sm:p-10 space-y-7"
          >
            {/* Header Strip */}
            <div className="border-b border-purple-500/20 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-multicolor-cool inline-block">
                  {profile.name}
                </h3>
                <p className="text-sm font-semibold text-purple-300 mt-1">
                  AI &amp; Full-Stack Software Developer &bull; Computer Engineering Undergraduate
                </p>
              </div>
              <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 md:gap-1 text-xs text-slate-300">
                <span className="inline-flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-pink-400" />
                  <span>{profile.location}</span>
                </span>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center space-x-1.5 hover:text-cyan-300 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{profile.email}</span>
                </a>
                <div className="flex items-center space-x-3 pt-0.5">
                  <span className="text-slate-300 font-mono text-[11px]">+91-7391010883</span>
                  <span className="text-slate-600">&bull;</span>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center space-x-1 text-purple-300 hover:text-white">
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center space-x-1 text-cyan-300 hover:text-white">
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Recruiter Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Executive Summary</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                High-achieving Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Sem 3</strong>) experienced in designing, building, and deploying full-stack web applications and AI systems with{" "}
                <span className="text-white font-semibold">Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB</span>.
                NASSCOM AI Specialist (BFSI) certified and Smart India Hackathon (SIH) participant focused on delivering reliable, scalable software products.
              </p>
            </div>

            {/* Core Technical Stack */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center space-x-2">
                <Code2 className="w-4 h-4" />
                <span>Technical Stack</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#0e1326] border border-purple-500/20">
                  <span className="text-cyan-300 font-bold block mb-1">Languages &amp; Frontend</span>
                  <span className="text-slate-300">Python, TypeScript, JavaScript, C++, C, SQL, React, Next.js, Tailwind CSS, Three.js / WebGL</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0e1326] border border-purple-500/20">
                  <span className="text-pink-300 font-bold block mb-1">Backend, Databases &amp; AI</span>
                  <span className="text-slate-300">FastAPI, Node.js, Express, PostgreSQL, Prisma ORM, MongoDB, Groq AI, LLM Guardrails, Docker, Git</span>
                </div>
              </div>
            </div>

            {/* Impact Highlights & Engineering Projects */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-pink-400 flex items-center space-x-2">
                <Briefcase className="w-4 h-4" />
                <span>Production Projects &amp; Measured Impact</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0e1326] border border-cyan-500/20 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-white">LeakLock AI / PromptShield</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300">98.4% Detection</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    LLM security gateway inspecting prompts and PII leaks in &lt;85ms using FastAPI, Python, Next.js &amp; PostgreSQL.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-white">FinNews AI</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">&lt;1.2s Inference</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Groq Llama &amp; FastAPI financial news intelligence pipeline reducing dense jargon by 70% with sentiment tagging.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#0e1326] border border-pink-500/20 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-white">RentHub 2.0 &amp; Restaurant KOT</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-pink-500/15 text-pink-300">&lt;120ms Search</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Full-stack multi-vendor P2P rental marketplace (MongoDB) and live table-QR restaurant dining &amp; KOT platform.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#0e1326] border border-emerald-500/20 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-white">3D ULPIN Twin &amp; Railway System</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">60 FPS WebGL</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    3D cadastral land visualizer with Three.js alongside sub-50ms train schedule tracking and 8086 CPU simulator.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Grid: Education + Certifications & Hackathons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center space-x-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </h4>
                <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20 space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">B.Tech in Computer Engineering</span>
                      <span className="text-[11px] font-mono text-cyan-400">2025 – 2029 &bull; 9.44 CGPA</span>
                    </div>
                    <div className="text-xs text-slate-300">Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune</div>
                    <div className="text-[11px] text-emerald-300 mt-0.5">Sem 3: 10.00 SGPA &bull; 1st Yr: 9.18 CGPA (9.41 / 8.95)</div>
                  </div>
                  <div className="pt-2 border-t border-purple-500/15">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">HSC (Class XII) — Science PCM</span>
                      <span className="text-[11px] font-mono text-purple-300">2023 – 2025 &bull; 71.83%</span>
                    </div>
                    <div className="text-xs text-slate-300">Sadguru Gadage Maharaj College (SGM), Karad</div>
                  </div>
                  <div className="pt-2 border-t border-purple-500/15">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">SSC (Class X) — Maharashtra Board</span>
                      <span className="text-[11px] font-mono text-amber-300">88.40%</span>
                    </div>
                    <div className="text-xs text-slate-300">Nehru Vidyalaya, Hingangaon Bk</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-2">
                  <Award className="w-4 h-4" />
                  <span>Certifications &amp; Hackathons</span>
                </h4>
                <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20 space-y-1.5 text-xs text-slate-300">
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span><strong>SIH &amp; VORTEXA 3.0</strong> National Hackathon Participant</span>
                  </div>
                  <div>&bull; <strong>NASSCOM</strong> AI Specialist — BFSI Virtual Internship</div>
                  <div>&bull; <strong>Imarticus &amp; NSDC</strong> C &amp; C++ Programming (Grade A+)</div>
                  <div>&bull; <strong>Pearson</strong> Python &amp; <strong>NPTEL IIT Madras</strong> (84% Elite)</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import {
  FileText,
  Download,
  ExternalLink,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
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
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Professional Resume &amp;{" "}
            <span className="text-multicolor">Credentials</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Modern two-column executive layout showcasing academic excellence, production software projects, and technical credentials.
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
                1-Page Navy Sidebar Resume &bull; Clickable GitHub, LinkedIn &amp; Live Project Links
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
              <span>{viewMode === "executive" ? "Preview Live PDF" : "Interactive Layout View"}</span>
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
            className="rounded-3xl bg-[#0c1021] border border-purple-500/30 shadow-2xl overflow-hidden h-[820px] flex flex-col"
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
              title="Vighnesh Kulkarni Resume PDF"
              className="w-full flex-1 border-0 bg-white"
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-purple-500/30 grid grid-cols-1 md:grid-cols-12 bg-white text-slate-800"
          >
            {/* LEFT NAVY SIDEBAR */}
            <aside className="md:col-span-4 bg-[#153063] text-white p-6 sm:p-7 space-y-6">
              {/* Circular Avatar */}
              <div className="flex justify-center">
                <div className="w-28 h-28 rounded-full overflow-hidden border-[3px] border-white/25 bg-[#0f234a] shadow-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profile.avatarUrl || "/images/profile.jpg"}
                    alt={profile.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white border-b border-white/20 pb-1">
                  Contact
                </h4>
                <div className="space-y-2 text-[11px] text-slate-200">
                  <a href="tel:+917391010883" className="flex items-center space-x-2 hover:text-white">
                    <Phone className="w-3.5 h-3.5 flex-shrink-0 text-blue-200" />
                    <span>+91-7391010883</span>
                  </a>
                  <a href={`mailto:${profile.email}`} className="flex items-center space-x-2 hover:text-white break-all">
                    <Mail className="w-3.5 h-3.5 flex-shrink-0 text-blue-200" />
                    <span>{profile.email}</span>
                  </a>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-blue-200" />
                    <span>{profile.location}</span>
                  </div>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center space-x-2 hover:text-white">
                    <Linkedin className="w-3.5 h-3.5 flex-shrink-0 text-blue-200" />
                    <span>linkedin.com/in/vighnesh-kulkarni</span>
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center space-x-2 hover:text-white">
                    <Github className="w-3.5 h-3.5 flex-shrink-0 text-blue-200" />
                    <span>github.com/vighneshkulkarni897530-svg</span>
                  </a>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white border-b border-white/20 pb-1">
                  Education
                </h4>
                <div className="space-y-3 text-[11px]">
                  <div>
                    <p className="font-bold text-blue-200">2025 – 2029 (Pursuing)</p>
                    <p className="font-extrabold uppercase text-white leading-tight">
                      Dr. D. Y. Patil College of Eng. &amp; Innovation, Pune
                    </p>
                    <ul className="list-disc list-inside text-slate-200 mt-1 space-y-0.5">
                      <li>B.Tech Computer Engineering</li>
                      <li><strong>CGPA: 9.44 / 10</strong> (Sem 3: <strong>10.00 SGPA</strong>)</li>
                      <li>1st Yr: 9.18 (Sem 1: 9.41, Sem 2: 8.95)</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-blue-200">2023 – 2025</p>
                    <p className="font-extrabold uppercase text-white leading-tight">
                      Sadguru Gadage Maharaj College, Karad
                    </p>
                    <ul className="list-disc list-inside text-slate-200 mt-1 space-y-0.5">
                      <li>HSC (Class XII, PCM) &bull; <strong>71.83%</strong></li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-blue-200">SSC Board</p>
                    <p className="font-extrabold uppercase text-white leading-tight">
                      Nehru Vidyalaya, Hingangaon Bk
                    </p>
                    <ul className="list-disc list-inside text-slate-200 mt-1 space-y-0.5">
                      <li>SSC (Class X) &bull; <strong>88.40%</strong></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white border-b border-white/20 pb-1">
                  Skills
                </h4>
                <ul className="list-disc list-inside text-[11px] text-slate-200 space-y-1">
                  <li><strong className="text-white">Languages:</strong> Python, TypeScript, JS, C++, C, SQL</li>
                  <li><strong className="text-white">Frontend:</strong> React, Next.js, Tailwind CSS, Three.js</li>
                  <li><strong className="text-white">Backend:</strong> FastAPI, Node.js, Express, REST APIs</li>
                  <li><strong className="text-white">Databases:</strong> PostgreSQL, Prisma ORM, MongoDB</li>
                  <li><strong className="text-white">AI &amp; Tools:</strong> Groq AI, Guardrails, Git, Docker</li>
                  <li><strong className="text-white">Soft:</strong> Problem Solving, Teamwork, Leadership</li>
                </ul>
              </div>

              {/* Languages */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white border-b border-white/20 pb-1">
                  Languages
                </h4>
                <ul className="list-disc list-inside text-[11px] text-slate-200 space-y-0.5">
                  <li>English (Fluent)</li>
                  <li>Marathi (Native)</li>
                  <li>Hindi (Fluent)</li>
                </ul>
              </div>
            </aside>

            {/* RIGHT WHITE MAIN CONTENT */}
            <main className="md:col-span-8 bg-white text-slate-800 p-6 sm:p-8 space-y-6">
              {/* Name & Role Header */}
              <div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#153063] uppercase">
                  {profile.name}
                </h3>
                <p className="text-xs sm:text-sm font-medium tracking-widest text-slate-600 uppercase mt-1">
                  Software Developer &bull; AI &amp; Full-Stack Engineer
                </p>
                <div className="w-12 h-[3px] bg-[#153063] mt-3" />
              </div>

              {/* Profile */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Profile
                </h4>
                <p className="text-xs leading-relaxed text-slate-600">
                  Motivated Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Sem 3</strong>) specializing in full-stack web engineering, AI/LLM integration, and secure API design. Proven experience shipping applications with Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB. NASSCOM AI Specialist (BFSI) certified and Smart India Hackathon participant.
                </p>
              </div>

              {/* Engineering Projects & Experience Timeline */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Engineering Projects &amp; Experience
                </h4>

                <div className="relative pl-5 ml-1 space-y-4 before:content-[''] before:absolute before:left-[3px] before:top-1.5 before:bottom-1.5 before:w-[1.5px] before:bg-[#153063]">
                  <div className="relative">
                    <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-xs text-slate-900">LeakLock AI / PromptShield</span>
                      <span className="text-[11px] font-semibold text-[#153063]">
                        <a href="https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/" target="_blank" rel="noreferrer" className="hover:underline">Live Demo</a> &bull;{" "}
                        <a href="https://github.com/vighneshkulkarni897530-svg/promptshield" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#153063]">AI Security Gateway &bull; Next.js, TypeScript, FastAPI, PostgreSQL</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Built a real-time LLM security firewall inspecting prompts and outputs against injections, jailbreaks, and PII leakage with PostgreSQL telemetry.
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-xs text-slate-900">FinNews AI — Financial News Simplifier</span>
                      <span className="text-[11px] font-semibold text-[#153063]">
                        <a href="https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/" target="_blank" rel="noreferrer" className="hover:underline">Live Demo</a> &bull;{" "}
                        <a href="https://github.com/vighneshkulkarni897530-svg/finnews-ai" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#153063]">AI FinTech Platform &bull; React, FastAPI, Python, Groq AI</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Engineered a FastAPI + Groq Llama pipeline converting financial reports into concise executive takeaways and sentiment labels.
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-xs text-slate-900">RentHub 2.0 &amp; Voice of Village / Sketch AI</span>
                      <span className="text-[11px] font-semibold text-[#153063]">
                        <a href="https://rent-hub2-0.vercel.app/" target="_blank" rel="noreferrer" className="hover:underline">RentHub</a> &bull;{" "}
                        <a href="https://voice-of-village123.vercel.app/" target="_blank" rel="noreferrer" className="hover:underline">Voice of Village</a>
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#153063]">Full-Stack Marketplaces &amp; Civic Tech &bull; Next.js, MongoDB, Python</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Developed multi-vendor rental booking flows, bilingual Gram Panchayat grievance tracking, and Sketch AI photo-to-sketch processing.
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-xs text-slate-900">3D ULPIN Twin, 8086 Simulator, Railway &amp; Restaurant Portals</span>
                      <span className="text-[11px] font-semibold text-[#153063]">
                        <a href="https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/" target="_blank" rel="noreferrer" className="hover:underline">ULPIN</a> &bull;{" "}
                        <a href="https://railwaytrainschedule.vercel.app/" target="_blank" rel="noreferrer" className="hover:underline">Railway</a>
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#153063]">Production Web Portals &bull; Next.js, Three.js / WebGL, React, TS</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Shipped four live Vercel web systems across 3D cadastral visualization, Intel 8086 architecture simulation, transit schedules, and restaurant KOT ordering.
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-xs text-slate-900">NASSCOM BFSI Virtual Intern &amp; Hackathons (SIH / VORTEXA 3.0)</span>
                      <span className="text-[11px] font-semibold text-[#153063]">2026</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Applied ML workflows to banking fraud/risk analytics (ID: VIP-BFSI-2026-0059) and pitched full-stack prototypes at SIH, VORTEXA 3.0, and EUREKA! 2026.
                    </p>
                  </div>
                </div>
              </div>

              {/* Certifications (2-column bottom grid matching template) */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Certifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">C &amp; C++ Programming (Grade A+)</p>
                    <p className="text-[11px] text-slate-500">Imarticus Learning &amp; NSDC &bull; May 2026</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Introduction to Python</p>
                    <p className="text-[11px] text-slate-500">Pearson &amp; LinkedIn Learning &bull; Nov 2026</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Digital Marketing in AI Era (84% Elite)</p>
                    <p className="text-[11px] text-slate-500">NPTEL &amp; IIT Madras &bull; Sep 2026</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Business Communication (Grade A+)</p>
                    <p className="text-[11px] text-slate-500">Imarticus Learning &amp; NSDC &bull; Jan 2026</p>
                  </div>
                </div>
              </div>
            </main>
          </motion.div>
        )}
      </div>
    </section>
  );
}

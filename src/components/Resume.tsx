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
  Globe,
} from "lucide-react";

const PORTFOLIO_PROJECTS = [
  {
    title: "1. LeakLock AI / PromptShield — LLM Security Firewall",
    badge: "VORTEXA 3.0",
    stack: "Next.js, TypeScript, FastAPI, Python, PostgreSQL, Tailwind CSS",
    liveUrl: "https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/promptshield",
    description:
      "Architected an inbound/outbound LLM safeguard gateway inspecting prompts and model outputs to intercept prompt injections, jailbreaks, and PII exposure with PostgreSQL audit telemetry.",
  },
  {
    title: "2. FinNews AI — Financial News Simplifier & Sentiment Analyzer",
    badge: "AI & FinTech",
    stack: "React, TypeScript, FastAPI, Python, Groq AI, Tailwind CSS",
    liveUrl: "https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/finnews-ai",
    description:
      "Engineered a FastAPI microservice integrating Groq Llama inference to distill complex financial filings into 3-bullet executive takeaways, Bullish/Bearish/Neutral sentiment indicators, and contextual Q&A.",
  },
  {
    title: "3. RentHub 2.0 — Multi-Vendor Rental Marketplace",
    badge: "Full-Stack",
    stack: "Next.js, TypeScript, MongoDB, Node.js, Tailwind CSS",
    liveUrl: "https://rent-hub2-0.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/renthub",
    description:
      "Built a peer-to-peer rental marketplace connecting local shop owners and renters with vendor onboarding, availability calendar booking, security deposit calculation, and full order lifecycle states.",
  },
  {
    title: "4. 3D Cadastre & ULPIN Digital Twin",
    badge: "3D & Geospatial",
    stack: "Next.js, TypeScript, Three.js / WebGL, Tailwind CSS",
    liveUrl: "https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/3d-digital-twin-ulpin",
    description:
      "Developed an interactive 3D WebGL land parcel modeling viewport mapped to 14-digit ULPIN cadastral identifiers with real-time orbit/pan inspection and spatial attribute overlays.",
  },
  {
    title: "5. Voice of Village (Gram Panchayat Grievance Portal)",
    badge: "Civic Governance",
    stack: "Next.js, TypeScript, Tailwind CSS, Node.js",
    liveUrl: "https://voice-of-village123.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/voice-of-village",
    description:
      "Created a bilingual (Marathi & English) civic grievance redressal portal enabling rural citizens to submit geo-tagged infrastructure complaints and track status via unique tokens and SLAs.",
  },
  {
    title: "6. 8086 Microprocessor Architecture Simulator",
    badge: "Systems Simulator",
    stack: "React, TypeScript, Tailwind CSS, WebAssembly",
    liveUrl: "https://8086-microprocessor-architecture.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/8086-microprocessor-architecture",
    description:
      "Built an educational CPU visualizer modeling Intel 8086 Execution/Bus units, general-purpose & segment registers, status flags, and step-by-step assembly execution.",
  },
  {
    title: "7. Railway Train Schedule System",
    badge: "Transit Web App",
    stack: "React, TypeScript, Tailwind CSS, Vercel",
    liveUrl: "https://railwaytrainschedule.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/railwaytrainschedule",
    description:
      "Developed a mobile-first transit timetable application featuring instant search by train number or station, intermediate stop timelines, and platform assignments.",
  },
  {
    title: "8. Restaurant Management & Ordering Platform",
    badge: "Hospitality Portal",
    stack: "React, TypeScript, Tailwind CSS, Vercel",
    liveUrl: "https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/restaurant-frontend",
    description:
      "Engineered a table-QR digital menu, live cart & billing engine, item customization controls, and Kitchen Order Ticket (KOT) operational dashboard.",
  },
  {
    title: "9. Sketch AI & Dynamic Full-Stack Portfolio CMS",
    badge: "AI & CMS Architecture",
    stack: "Next.js 15, PostgreSQL, Prisma ORM, Python / AI Image Processing",
    liveUrl: "",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/portfolio-",
    description:
      "Created Sketch AI converting uploaded photos into sketch-style artwork, alongside a 14-model PostgreSQL/Prisma portfolio CMS with JWT admin authentication and multipart file uploads.",
  },
];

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
            <span>2-Page Complete Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Professional Resume &amp;{" "}
            <span className="text-multicolor">Credentials</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Complete 2-page modern navy-sidebar resume with full live project URLs, academic transcripts, skills, hackathons, and verified credentials.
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
                {profile.name} — Complete 2-Page Resume (PDF)
              </h3>
              <p className="text-xs text-slate-400">
                Full Project URLs &bull; Complete Skills &amp; Coursework &bull; Verified Grades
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
              <span>{viewMode === "executive" ? "Preview 2-Page PDF" : "Interactive Layout View"}</span>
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
              <span>Download 2-Page PDF</span>
            </a>
          </div>
        </motion.div>

        {/* Embedded Interactive Resume Sheet OR Live PDF Viewer */}
        {viewMode === "pdf" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-[#0c1021] border border-purple-500/30 shadow-2xl overflow-hidden h-[860px] flex flex-col"
          >
            <div className="px-5 py-3 bg-[#080b18] border-b border-purple-500/20 flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live 2-Page Rendered PDF — public/resume.pdf</span>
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
              title="Vighnesh Kulkarni 2-Page Resume PDF"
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

              {/* Contact with Full URLs */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white border-b border-white/20 pb-1">
                  Contact
                </h4>
                <div className="space-y-2 text-[11px] text-slate-200 break-all">
                  <a href="tel:+917391010883" className="flex items-start space-x-2 hover:text-white">
                    <Phone className="w-3.5 h-3.5 flex-shrink-0 text-blue-200 mt-0.5" />
                    <span>+91-7391010883</span>
                  </a>
                  <a href={`mailto:${profile.email}`} className="flex items-start space-x-2 hover:text-white">
                    <Mail className="w-3.5 h-3.5 flex-shrink-0 text-blue-200 mt-0.5" />
                    <span>{profile.email}</span>
                  </a>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-blue-200 mt-0.5" />
                    <span>{profile.location}</span>
                  </div>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-start space-x-2 hover:text-white">
                    <Linkedin className="w-3.5 h-3.5 flex-shrink-0 text-blue-200 mt-0.5" />
                    <span>{profile.linkedin}</span>
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-start space-x-2 hover:text-white">
                    <Github className="w-3.5 h-3.5 flex-shrink-0 text-blue-200 mt-0.5" />
                    <span>{profile.github}</span>
                  </a>
                  <a href="https://github.com/vighneshkulkarni897530-svg/portfolio-" target="_blank" rel="noreferrer" className="flex items-start space-x-2 hover:text-white">
                    <Globe className="w-3.5 h-3.5 flex-shrink-0 text-blue-200 mt-0.5" />
                    <span>https://github.com/vighneshkulkarni897530-svg/portfolio-</span>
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
                      Dr. D. Y. Patil College of Engineering and Innovation, Pune
                    </p>
                    <ul className="list-disc list-inside text-slate-200 mt-1 space-y-0.5">
                      <li>B.Tech Computer Engineering</li>
                      <li><strong>CGPA: 9.44 / 10</strong> (Sem 3: <strong>10.00 SGPA</strong>)</li>
                      <li>1st Yr: 9.18 CGPA (Sem 1: 9.41, Sem 2: 8.95)</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-blue-200">2023 – 2025</p>
                    <p className="font-extrabold uppercase text-white leading-tight">
                      Sadguru Gadage Maharaj College (SGM), Karad
                    </p>
                    <ul className="list-disc list-inside text-slate-200 mt-1 space-y-0.5">
                      <li>HSC (Class XII, PCM) &bull; <strong>71.83%</strong></li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-blue-200">Maharashtra State Board</p>
                    <p className="font-extrabold uppercase text-white leading-tight">
                      Nehru Vidyalaya, Hingangaon Bk
                    </p>
                    <ul className="list-disc list-inside text-slate-200 mt-1 space-y-0.5">
                      <li>SSC (Class X) &bull; <strong>88.40%</strong></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white border-b border-white/20 pb-1">
                  Technical Skills
                </h4>
                <ul className="list-disc list-inside text-[11px] text-slate-200 space-y-1">
                  <li><strong className="text-white">Languages:</strong> Python, TypeScript, JavaScript, C++, C, SQL</li>
                  <li><strong className="text-white">Frontend:</strong> React, Next.js, Tailwind CSS, Framer Motion, Three.js / WebGL</li>
                  <li><strong className="text-white">Backend:</strong> FastAPI, Node.js, Express.js, REST APIs, Zod, JWT</li>
                  <li><strong className="text-white">Databases:</strong> PostgreSQL, Prisma ORM, MongoDB, Firebase</li>
                  <li><strong className="text-white">AI &amp; Tools:</strong> Generative AI, Groq Llama, Guardrails, Git, GitHub, VS Code, Docker, Vercel</li>
                </ul>
              </div>

              {/* Core Competencies & Coursework */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white border-b border-white/20 pb-1">
                  Coursework &amp; Soft Skills
                </h4>
                <ul className="list-disc list-inside text-[11px] text-slate-200 space-y-0.5">
                  <li>Data Structures &amp; Algorithms (DSA)</li>
                  <li>OOP (C++, Java, Python), DBMS &amp; OS</li>
                  <li>Computer Networks &amp; Security</li>
                  <li>Problem Solving, Teamwork, Leadership</li>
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
                <p className="text-xs sm:text-sm font-semibold tracking-widest text-slate-600 uppercase mt-1">
                  Software Developer &bull; AI &amp; Full-Stack Engineer
                </p>
                <div className="w-12 h-[3px] bg-[#153063] mt-3" />
              </div>

              {/* Career Profile */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                  Career Profile
                </h4>
                <p className="text-xs leading-relaxed text-slate-600">
                  High-achieving Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Sem 3</strong>) specializing in full-stack software engineering, AI/LLM integration, and secure backend architecture using Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB. NASSCOM AI Specialist (BFSI) certified and Smart India Hackathon participant.
                </p>
              </div>

              {/* All 9 Engineering Projects Timeline with Full URLs */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                  All Engineering Projects (Full URLs)
                </h4>

                <div className="relative pl-5 ml-1 space-y-4 before:content-[''] before:absolute before:left-[3px] before:top-1.5 before:bottom-1.5 before:w-[1.5px] before:bg-[#153063]">
                  {PORTFOLIO_PROJECTS.map((proj) => (
                    <div key={proj.title} className="relative">
                      <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold text-xs text-slate-900">{proj.title}</span>
                        <span className="text-[10px] font-bold text-[#153063]">{proj.badge}</span>
                      </div>
                      <p className="text-[11px] font-semibold text-[#153063]">{proj.stack}</p>
                      <div className="text-[10.5px] text-blue-700 mt-1 space-y-0.5 break-all font-mono">
                        {proj.liveUrl && (
                          <div>
                            <strong className="text-slate-700 font-sans">Live: </strong>
                            <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="hover:underline">
                              {proj.liveUrl}
                            </a>
                          </div>
                        )}
                        {proj.githubUrl && (
                          <div>
                            <strong className="text-slate-700 font-sans">GitHub: </strong>
                            <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="hover:underline">
                              {proj.githubUrl}
                            </a>
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience & Hackathons */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                  Practical Experience, Virtual Internships &amp; Hackathons
                </h4>
                <div className="relative pl-5 ml-1 space-y-3 before:content-[''] before:absolute before:left-[3px] before:top-1.5 before:bottom-1.5 before:w-[1.5px] before:bg-[#153063]">
                  <div className="relative">
                    <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-xs text-slate-900">NASSCOM FutureSkills Prime &amp; SmartBridge — AI Specialist (BFSI)</span>
                      <span className="text-[10px] font-bold text-[#153063]">Oct 2026</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Applied ML &amp; analytics workflows to financial risk assessment and banking fraud detection (Credential ID: VIP-BFSI-2026-0059).
                    </p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-[#153063]" />
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-xs text-slate-900">Smart India Hackathon (SIH), VORTEXA 3.0 &amp; EUREKA! 2026</span>
                      <span className="text-[10px] font-bold text-[#153063]">2024 – 2026</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Engineered and pitched full-stack &amp; AI security prototypes at national and collegiate technical symposiums (DYP DPU, DYP EUREKA!, Zeal EUREKA!).
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Certifications */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                  Verified Certifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="border-l-2 border-[#153063] pl-2.5">
                    <p className="font-bold text-slate-900">C &amp; C++ Programming (Grade: A+)</p>
                    <p className="text-[11px] text-slate-500">Imarticus Learning &amp; NSDC &bull; May 2026 (MJGGG4U60KBK)</p>
                  </div>
                  <div className="border-l-2 border-[#153063] pl-2.5">
                    <p className="font-bold text-slate-900">Introduction to Python</p>
                    <p className="text-[11px] text-slate-500">Pearson &amp; LinkedIn Learning &bull; Nov 2026</p>
                  </div>
                  <div className="border-l-2 border-[#153063] pl-2.5">
                    <p className="font-bold text-slate-900">Digital Marketing in AI Era (84% Elite)</p>
                    <p className="text-[11px] text-slate-500">NPTEL &amp; IIT Madras &bull; Sep 2026 (NPTEL26MG139S587502034)</p>
                  </div>
                  <div className="border-l-2 border-[#153063] pl-2.5">
                    <p className="font-bold text-slate-900">Business Communication (Grade: A+)</p>
                    <p className="text-[11px] text-slate-500">Imarticus Learning &amp; NSDC &bull; Jan 2026 (1EHUQA4YMMXAG)</p>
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

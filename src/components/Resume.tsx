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

interface ResumeProjectItem {
  title: string;
  badge: string;
  stack: string;
  liveUrl: string;
  githubUrl: string;
  repoLabel?: string;
  bullets: string[];
}

const PAGE_1_PROJECTS: ResumeProjectItem[] = [
  {
    title: "1. LeakLock AI / PromptShield — LLM Security Firewall",
    badge: "VORTEXA 3.0",
    stack: "Next.js, TypeScript, FastAPI, Python, PostgreSQL, Tailwind CSS",
    liveUrl: "https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/promptshield",
    bullets: [
      "Architected a bidirectional LLM safeguard gateway inspecting inbound prompts and outbound responses to block prompt injections, jailbreaks, and PII/API-token leaks in real time.",
      "Built a telemetry dashboard backed by PostgreSQL audit logging, risk scoring rules, and FastAPI webhook handlers for enterprise policy enforcement.",
    ],
  },
  {
    title: "2. FinNews AI — Financial News Simplifier & Sentiment Analyzer",
    badge: "AI & FinTech",
    stack: "React, TypeScript, FastAPI, Python, Groq AI, Tailwind CSS",
    liveUrl: "https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/finnews-ai",
    bullets: [
      "Engineered a low-latency FastAPI service integrating Groq Llama inference to distill dense financial filings into 3-bullet summaries, jargon definitions, and Bullish/Bearish/Neutral sentiment tags.",
      "Designed an interactive contextual Q&A article reader deployed on Vercel enabling retail investors to query earnings impacts instantaneously.",
    ],
  },
  {
    title: "3. RentHub 2.0 — Multi-Vendor Rental Marketplace",
    badge: "Full-Stack",
    stack: "Next.js, TypeScript, MongoDB, Node.js, Tailwind CSS",
    liveUrl: "https://rent-hub2-0.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/renthub",
    bullets: [
      "Built a peer-to-peer rental platform connecting local equipment owners and renters with vendor onboarding, multi-category filtering, availability calendar booking, and deposit calculation.",
      "Implemented indexed MongoDB document schemas and RESTful API routes managing end-to-end order lifecycles from request to return inspection.",
    ],
  },
  {
    title: "4. 3D Cadastre & ULPIN Digital Twin",
    badge: "3D & Geospatial",
    stack: "Next.js, TypeScript, Three.js / WebGL, Tailwind CSS",
    liveUrl: "https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/3d-digital-twin-ulpin",
    bullets: [
      "Developed an interactive 3D WebGL land parcel modeling engine mapped to 14-digit ULPIN cadastral identifiers with volumetric floor-wise vertical extrusion.",
      "Implemented smooth orbit/pan viewport controls, spatial metadata overlays, and search lookup supporting smart urban governance visualization.",
    ],
  },
  {
    title: "5. Voice of Village (Gram Panchayat Grievance Portal)",
    badge: "Civic Tech",
    stack: "Next.js, TypeScript, Tailwind CSS, Node.js",
    liveUrl: "https://voice-of-village123.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/voice-of-village",
    bullets: [
      "Created a bilingual (Marathi & English) civic grievance redressal portal enabling rural citizens to file geo-tagged infrastructure complaints and track status via unique tokens.",
      "Implemented Gram Panchayat admin workflows with SLA escalation statuses and transparent resolution history.",
    ],
  },
];

const PAGE_2_PROJECTS: ResumeProjectItem[] = [
  {
    title: "6. 8086 Microprocessor Architecture Simulator",
    badge: "Systems Simulator",
    stack: "React, TypeScript, Tailwind CSS, WebAssembly",
    liveUrl: "https://8086-microprocessor-architecture.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/8086-microprocessor-architecture",
    bullets: [
      "Built an interactive CPU visualizer modeling Intel 8086 Execution Unit (EU) & Bus Interface Unit (BIU) data pipelines, general-purpose/segment registers, and flag states.",
      "Engineered step-by-step assembly instruction execution tracing for MOV, ADD, and memory addressing modes.",
    ],
  },
  {
    title: "7. Railway Train Schedule System",
    badge: "Transit App",
    stack: "React, TypeScript, Tailwind CSS, Vercel",
    liveUrl: "https://railwaytrainschedule.vercel.app/",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/railwaytrainschedule",
    bullets: [
      "Developed a mobile-first railway timetable application featuring instant search by train number or station, intermediate stop timelines, and platform assignments.",
      "Structured responsive route visualization views optimized for commuter lookup speed on mobile viewports.",
    ],
  },
  {
    title: "8. Restaurant Management & Ordering Platform",
    badge: "Hospitality SaaS",
    stack: "React, TypeScript, Tailwind CSS, Vercel",
    liveUrl: "https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/restaurant-frontend",
    bullets: [
      "Engineered a table-QR digital menu system with live shopping cart, variant customization controls, and automated GST/billing calculations.",
      "Implemented a real-time Kitchen Order Ticket (KOT) operational dashboard streamlining front-of-house to kitchen coordination.",
    ],
  },
  {
    title: "9. Sketch AI & Dynamic Full-Stack Portfolio CMS",
    badge: "AI & CMS Architecture",
    stack: "Next.js 15, PostgreSQL, Prisma ORM, Python / AI Image Processing",
    liveUrl: "",
    githubUrl: "https://github.com/vighneshkulkarni897530-svg/portfolio-",
    repoLabel: "Portfolio Repo",
    bullets: [
      "Built Sketch AI to transform uploaded user photographs into clean pencil-sketch artwork via computer-vision and image-processing pipelines.",
      "Architected a 14-model PostgreSQL + Prisma CMS with JWT/Bcrypt admin authentication, multipart certificate/resume uploads, and Zod API validation.",
    ],
  },
];

function ProjectTimelineList({ items }: { items: ResumeProjectItem[] }) {
  return (
    <div className="relative pl-4 ml-1 space-y-3.5 before:content-[''] before:absolute before:left-[3.5px] before:top-1.5 before:bottom-1.5 before:w-[1.5px] before:bg-slate-300">
      {items.map((proj) => (
        <div key={proj.title} className="relative">
          <span className="absolute -left-4 top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#0f2547]" />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-extrabold text-[12.5px] text-slate-900">{proj.title}</span>
            <span className="text-[10px] font-bold text-[#0f2547] bg-indigo-50 px-2 py-0.5 rounded">
              {proj.badge}
            </span>
          </div>
          <p className="text-[11px] font-semibold text-blue-800 mt-0.5">{proj.stack}</p>
          <div className="text-[10.5px] text-blue-700 mt-1 space-y-0.5 break-all">
            {proj.liveUrl && (
              <div>
                <strong className="text-slate-600">Live: </strong>
                <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  {proj.liveUrl}
                </a>
              </div>
            )}
            {proj.githubUrl && (
              <div>
                <strong className="text-slate-600">{proj.repoLabel || "GitHub"}: </strong>
                <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  {proj.githubUrl}
                </a>
              </div>
            )}
          </div>
          <ul className="pl-4 list-disc text-[11px] text-slate-600 mt-1 space-y-0.5 leading-snug">
            {proj.bullets.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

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
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <FileText className="w-3.5 h-3.5 text-pink-400" />
            <span>Executive 2-Page Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Professional Resume &amp;{" "}
            <span className="text-multicolor">Credentials</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Balanced two-page corporate navy &amp; white resume featuring all 9 deployed project URLs, academic scores, NASSCOM virtual internship, and verified credentials.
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
                {profile.name} — Executive 2-Page Resume (A4 PDF)
              </h3>
              <p className="text-xs text-slate-400">
                Full Project URLs &bull; Technical Skills &bull; Academic Transcripts &bull; Hackathons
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
              <span>{viewMode === "executive" ? "Preview 2-Page PDF" : "Interactive 2-Page View"}</span>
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

        {/* Interactive 2-Page Executive Sheets OR Embedded PDF Viewer */}
        {viewMode === "pdf" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-[#0c1021] border border-purple-500/30 shadow-2xl overflow-hidden h-[900px] flex flex-col"
          >
            <div className="px-5 py-3 bg-[#080b18] border-b border-purple-500/20 flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Rendered 2-Page A4 Resume — public/resume.pdf</span>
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
              className="w-full flex-1 border-0 bg-slate-900"
            />
          </motion.div>
        ) : (
          <div className="space-y-8">
            {/* ==================== SHEET 1 (PAGE 1 OF 2) ==================== */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden shadow-2xl border border-slate-700/60 grid grid-cols-1 md:grid-cols-12 bg-white text-slate-800"
            >
              {/* PAGE 1 LEFT NAVY SIDEBAR */}
              <aside className="md:col-span-4 bg-[#0f2547] text-white p-6 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  {/* Avatar */}
                  <div className="flex justify-center">
                    <div className="w-28 h-28 rounded-full overflow-hidden border-[3px] border-white/30 bg-[#0a1933] shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={profile.avatarUrl || "/images/profile.jpg"}
                        alt={profile.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Contact
                    </h4>
                    <div className="space-y-1.5 text-[10.5px] text-slate-200 break-words">
                      <a href="tel:+917391010883" className="flex items-start gap-2 hover:text-white">
                        <Phone className="w-3 h-3 flex-shrink-0 text-blue-300 mt-0.5" />
                        <span>+91-7391010883</span>
                      </a>
                      <a href={`mailto:${profile.email}`} className="flex items-start gap-2 hover:text-white break-all">
                        <Mail className="w-3 h-3 flex-shrink-0 text-blue-300 mt-0.5" />
                        <span>{profile.email}</span>
                      </a>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3 h-3 flex-shrink-0 text-blue-300 mt-0.5" />
                        <span>{profile.location}</span>
                      </div>
                      <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-start gap-2 hover:text-white break-all">
                        <Linkedin className="w-3 h-3 flex-shrink-0 text-blue-300 mt-0.5" />
                        <span>linkedin.com/in/vighnesh-kulkarni-609730389</span>
                      </a>
                      <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-start gap-2 hover:text-white break-all">
                        <Github className="w-3 h-3 flex-shrink-0 text-blue-300 mt-0.5" />
                        <span>github.com/vighneshkulkarni897530-svg</span>
                      </a>
                      <a
                        href="https://github.com/vighneshkulkarni897530-svg/portfolio-"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-2 hover:text-white break-all"
                      >
                        <Globe className="w-3 h-3 flex-shrink-0 text-blue-300 mt-0.5" />
                        <span>github.com/vighneshkulkarni897530-svg/portfolio-</span>
                      </a>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="space-y-2.5">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Education
                    </h4>
                    <div className="space-y-2.5 text-[10.5px]">
                      <div>
                        <p className="font-bold text-blue-300">2025 – 2029 (Pursuing)</p>
                        <p className="font-extrabold uppercase text-white leading-tight">
                          Dr. D. Y. Patil College of Engineering and Innovation, Pune
                        </p>
                        <ul className="pl-3.5 list-disc text-slate-200 mt-1 space-y-0.5">
                          <li>B.Tech Computer Engineering</li>
                          <li><strong className="text-white">CGPA: 9.44 / 10</strong> (Sem 3: <strong className="text-white">10.00 SGPA</strong>)</li>
                          <li>1st Yr (2025–2026): <strong className="text-white">9.18 CGPA</strong></li>
                          <li>Sem 1: 9.41 SGPA &bull; Sem 2: 8.95 SGPA</li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-bold text-blue-300">2023 – 2025</p>
                        <p className="font-extrabold uppercase text-white leading-tight">
                          Sadguru Gadage Maharaj College (SGM), Karad
                        </p>
                        <ul className="pl-3.5 list-disc text-slate-200 mt-1 space-y-0.5">
                          <li>HSC (Class XII, Science PCM)</li>
                          <li>Maharashtra State Board &bull; <strong className="text-white">71.83%</strong></li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-bold text-blue-300">Maharashtra State Board</p>
                        <p className="font-extrabold uppercase text-white leading-tight">
                          Nehru Vidyalaya, Hingangaon Bk
                        </p>
                        <ul className="pl-3.5 list-disc text-slate-200 mt-1 space-y-0.5">
                          <li>SSC (Class X) &bull; Score: <strong className="text-white">88.40%</strong></li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Technical Skills */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Technical Skills
                    </h4>
                    <ul className="pl-3.5 list-disc text-[10.5px] text-slate-200 space-y-1 leading-snug">
                      <li><strong className="text-white">Languages:</strong> Python, TypeScript, JavaScript (ES6+), C++, C, SQL</li>
                      <li><strong className="text-white">Frontend:</strong> React, Next.js (App Router, SSR), Tailwind CSS, Framer Motion, Three.js / WebGL</li>
                      <li><strong className="text-white">Backend:</strong> FastAPI, Node.js, Express.js, REST APIs, Zod, JWT &amp; Bcrypt Auth</li>
                      <li><strong className="text-white">Databases:</strong> PostgreSQL, Prisma ORM, MongoDB, Firebase Firestore</li>
                      <li><strong className="text-white">AI &amp; Security:</strong> Generative AI, Groq Llama Inference, Prompt Guardrails</li>
                      <li><strong className="text-white">Tools:</strong> Git, GitHub, VS Code, Vercel, Docker, Postman</li>
                    </ul>
                  </div>

                  {/* Languages */}
                  <div className="space-y-1.5">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Languages
                    </h4>
                    <div className="space-y-1 text-[10.5px] text-slate-200">
                      <div className="flex justify-between border-b border-white/10 pb-0.5">
                        <strong className="text-white">English</strong>
                        <span>Fluent (Professional)</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-0.5">
                        <strong className="text-white">Marathi</strong>
                        <span>Native</span>
                      </div>
                      <div className="flex justify-between">
                        <strong className="text-white">Hindi</strong>
                        <span>Fluent</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-white/50 pt-2 border-t border-white/10">
                  Page 1 of 2 &bull; {profile.name}
                </div>
              </aside>

              {/* PAGE 1 RIGHT MAIN CONTENT */}
              <main className="md:col-span-8 bg-white text-slate-800 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  {/* Name Header */}
                  <div className="pb-3 border-b-2 border-[#0f2547]">
                    <h3 className="text-2xl sm:text-[26px] font-black tracking-tight text-[#0f2547] uppercase leading-tight">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-bold tracking-widest text-slate-600 uppercase mt-1">
                      Software Developer &bull; AI &amp; Full-Stack Engineer
                    </p>
                  </div>

                  {/* Career Summary */}
                  <div className="space-y-1.5">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f2547] border-b border-slate-300 pb-1">
                      Career Summary
                    </h4>
                    <p className="text-[11.5px] leading-relaxed text-slate-700">
                      High-achieving Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Semester 3</strong>) specializing in full-stack web engineering, AI/LLM security, and scalable backend APIs. Proven track record shipping 9 production web and AI applications from system design to deployment using <strong>Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB</strong>. NASSCOM AI Specialist (BFSI) certified virtual intern and Smart India Hackathon (SIH) participant seeking Software Engineer Intern and Full-Stack Developer opportunities.
                    </p>
                  </div>

                  {/* Engineering Projects Part 1 (1-5) */}
                  <div className="space-y-2.5">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f2547] border-b border-slate-300 pb-1">
                      Engineering Projects (1 of 2 — AI, FinTech &amp; Cloud Systems)
                    </h4>
                    <ProjectTimelineList items={PAGE_1_PROJECTS} />
                  </div>
                </div>

                <div className="flex justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-200">
                  <span>{profile.name} &bull; Software &amp; AI Developer</span>
                  <span>Page 1 of 2</span>
                </div>
              </main>
            </motion.div>

            {/* ==================== SHEET 2 (PAGE 2 OF 2) ==================== */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden shadow-2xl border border-slate-700/60 grid grid-cols-1 md:grid-cols-12 bg-white text-slate-800"
            >
              {/* PAGE 2 LEFT NAVY SIDEBAR */}
              <aside className="md:col-span-4 bg-[#0f2547] text-white p-6 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  {/* Core Competencies */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Core Competencies
                    </h4>
                    <ul className="pl-3.5 list-disc text-[10.5px] text-slate-200 space-y-1 leading-snug">
                      <li>Data Structures &amp; Algorithms (DSA)</li>
                      <li>Object-Oriented Programming (C++, Python, Java)</li>
                      <li>Relational &amp; NoSQL Database Schema Design</li>
                      <li>RESTful API Design &amp; Authentication Security</li>
                      <li>LLM Guardrails &amp; Prompt Evaluation</li>
                      <li>Responsive UI Engineering &amp; Animation</li>
                      <li>Production Cloud Deployment (Vercel &amp; Git)</li>
                    </ul>
                  </div>

                  {/* Academic Coursework */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Academic Coursework
                    </h4>
                    <ul className="pl-3.5 list-disc text-[10.5px] text-slate-200 space-y-1 leading-snug">
                      <li>Data Structures &amp; Algorithms</li>
                      <li>Object-Oriented Programming &amp; Design</li>
                      <li>Database Management Systems (DBMS &amp; SQL)</li>
                      <li>Operating Systems &amp; Computer Architecture</li>
                      <li>Computer Networks &amp; Cyber Security</li>
                      <li>Artificial Intelligence &amp; Machine Learning</li>
                      <li>Software Engineering &amp; Testing</li>
                    </ul>
                  </div>

                  {/* Hackathons & Honors */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Hackathons &amp; Honors
                    </h4>
                    <ul className="pl-3.5 list-disc text-[10.5px] text-slate-200 space-y-1 leading-snug">
                      <li><strong className="text-white">Smart India Hackathon (SIH):</strong> Selected National Team Participant</li>
                      <li><strong className="text-white">VORTEXA 3.0 (DYP DPU):</strong> 12-Hour National Hackathon</li>
                      <li><strong className="text-white">DYP EUREKA! 2026:</strong> Engineering Project Symposium</li>
                      <li><strong className="text-white">Zeal EUREKA! 2026:</strong> Inter-College Tech Exhibition</li>
                      <li><strong className="text-white">Academic Merit:</strong> Perfect 10.00 SGPA (Sem 3) &amp; 9.44 CGPA</li>
                    </ul>
                  </div>

                  {/* Professional Strengths */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Professional Strengths
                    </h4>
                    <ul className="pl-3.5 list-disc text-[10.5px] text-slate-200 space-y-1 leading-snug">
                      <li>Structured Analytical Problem Solving</li>
                      <li>Agile Collaboration &amp; Hackathon Teamwork</li>
                      <li>Technical Documentation &amp; Presenting</li>
                      <li>Fast Self-Learning &amp; Ownership</li>
                    </ul>
                  </div>

                  {/* Career Availability */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-white border-b border-blue-300/30 pb-1">
                      Career Availability
                    </h4>
                    <div className="rounded-md bg-white/10 border border-blue-300/25 p-3 text-[10.5px] leading-relaxed text-slate-200">
                      <strong className="text-white block mb-1">Target Roles</strong>
                      Software Engineer Intern, Full-Stack Developer, AI / LLM Application Engineer.
                      <div className="mt-2">
                        Available immediately for Summer/Winter internships, remote engineering roles, and campus placements across India.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-white/50 pt-2 border-t border-white/10">
                  Page 2 of 2 &bull; {profile.name}
                </div>
              </aside>

              {/* PAGE 2 RIGHT MAIN CONTENT */}
              <main className="md:col-span-8 bg-white text-slate-800 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  {/* Engineering Projects Part 2 (6-9) */}
                  <div className="space-y-2.5">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f2547] border-b border-slate-300 pb-1">
                      Engineering Projects (2 of 2 — Systems, Hospitality &amp; Full-Stack Apps)
                    </h4>
                    <ProjectTimelineList items={PAGE_2_PROJECTS} />
                  </div>

                  {/* Practical Experience, Virtual Internships & Hackathons */}
                  <div className="space-y-2.5">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f2547] border-b border-slate-300 pb-1">
                      Practical Experience, Virtual Internships &amp; Hackathons
                    </h4>
                    <div className="relative pl-4 ml-1 space-y-3 before:content-[''] before:absolute before:left-[3.5px] before:top-1.5 before:bottom-1.5 before:w-[1.5px] before:bg-slate-300">
                      <div className="relative">
                        <span className="absolute -left-4 top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#0f2547]" />
                        <div className="flex flex-wrap justify-between items-baseline gap-2">
                          <span className="font-extrabold text-[12px] text-slate-900">
                            NASSCOM FutureSkills Prime &amp; SmartBridge — AI Specialist (BFSI)
                          </span>
                          <span className="text-[10px] font-bold text-[#0f2547] bg-indigo-50 px-2 py-0.5 rounded">
                            Oct 2026
                          </span>
                        </div>
                        <ul className="pl-4 list-disc text-[11px] text-slate-600 mt-1 space-y-0.5 leading-snug">
                          <li>
                            Completed Virtual Internship applying machine learning and data analytics workflows to financial risk assessment and banking fraud detection scenarios (Credential ID: <strong>VIP-BFSI-2026-0059</strong>).
                          </li>
                          <li>
                            Delivered analytical reports evaluating anomaly classification models on BFSI transaction datasets.
                          </li>
                        </ul>
                      </div>

                      <div className="relative">
                        <span className="absolute -left-4 top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#0f2547]" />
                        <div className="flex flex-wrap justify-between items-baseline gap-2">
                          <span className="font-extrabold text-[12px] text-slate-900">
                            Smart India Hackathon (SIH) — National Software Hackathon
                          </span>
                          <span className="text-[10px] font-bold text-[#0f2547] bg-indigo-50 px-2 py-0.5 rounded">
                            2024 – 2026
                          </span>
                        </div>
                        <ul className="pl-4 list-disc text-[11px] text-slate-600 mt-1 space-y-0.5 leading-snug">
                          <li>
                            Collaborated in a multidisciplinary engineering team tackling Ministry of Education &amp; AICTE national problem statements under strict rapid-prototyping timelines.
                          </li>
                          <li>
                            Contributed full-stack system architecture, REST API integration, and technical jury demonstration.
                          </li>
                        </ul>
                      </div>

                      <div className="relative">
                        <span className="absolute -left-4 top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#0f2547]" />
                        <div className="flex flex-wrap justify-between items-baseline gap-2">
                          <span className="font-extrabold text-[12px] text-slate-900">
                            VORTEXA 3.0, DYP EUREKA! &amp; Zeal EUREKA! Technical Competitions
                          </span>
                          <span className="text-[10px] font-bold text-[#0f2547] bg-indigo-50 px-2 py-0.5 rounded">
                            2026
                          </span>
                        </div>
                        <ul className="pl-4 list-disc text-[11px] text-slate-600 mt-1 space-y-0.5 leading-snug">
                          <li>
                            Engineered and pitched live software prototypes at <strong>VORTEXA 3.0 12-Hour National Hackathon</strong> (DYP DPU), <strong>DYP EUREKA! Symposium</strong>, and <strong>Zeal EUREKA!</strong> collegiate tech exhibitions.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Verified Certifications & Academic Credentials */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0f2547] border-b border-slate-300 pb-1">
                      Verified Certifications &amp; Academic Credentials
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="border-l-[2.5px] border-[#0f2547] bg-slate-50 px-2.5 py-1.5">
                        <p className="font-bold text-slate-900 text-[11.5px]">C &amp; C++ Programming (Grade: A+)</p>
                        <p className="text-[10.5px] text-slate-600">Imarticus Learning &amp; NSDC &bull; May 2026 &bull; ID: MJGGG4U60KBK</p>
                      </div>
                      <div className="border-l-[2.5px] border-[#0f2547] bg-slate-50 px-2.5 py-1.5">
                        <p className="font-bold text-slate-900 text-[11.5px]">Introduction to Python Programming</p>
                        <p className="text-[10.5px] text-slate-600">Pearson &amp; LinkedIn Learning &bull; Nov 2026</p>
                        <a
                          href="https://www.linkedin.com/learning/certificates/41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[9.5px] text-blue-700 hover:underline break-all block mt-0.5"
                        >
                          linkedin.com/learning/certificates/41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0
                        </a>
                      </div>
                      <div className="border-l-[2.5px] border-[#0f2547] bg-slate-50 px-2.5 py-1.5">
                        <p className="font-bold text-slate-900 text-[11.5px]">Digital Marketing in AI Era (84% Elite)</p>
                        <p className="text-[10.5px] text-slate-600">NPTEL &amp; IIT Madras &bull; Sep 2026 &bull; ID: NPTEL26MG139S587502034</p>
                      </div>
                      <div className="border-l-[2.5px] border-[#0f2547] bg-slate-50 px-2.5 py-1.5">
                        <p className="font-bold text-slate-900 text-[11.5px]">Business Communication (Grade: A+)</p>
                        <p className="text-[10.5px] text-slate-600">Imarticus Learning &amp; NSDC &bull; Jan 2026 &bull; ID: 1EHUQA4YMMXAG</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-200">
                  <span>{profile.name} &bull; Software &amp; AI Developer</span>
                  <span>Page 2 of 2</span>
                </div>
              </main>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { profileData } from "@/data/profile";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  ShieldCheck,
  Cpu,
  Layers
} from "lucide-react";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-pattern"
    >
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/15 to-violet-600/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-[350px] h-[350px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{profileData.statusText}</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-semibold text-blue-500 light:text-blue-600 tracking-wider uppercase">
                Hello, I am
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white light:text-slate-900">
                {profileData.name}
              </h1>
              <div className="h-8 sm:h-10 flex items-center justify-center lg:justify-start">
                <span className="text-lg sm:text-2xl font-bold text-gradient">
                  {profileData.roles[roleIndex]}
                </span>
              </div>
            </div>

            {/* Professional Headline */}
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-200 light:text-slate-800 leading-snug">
              &ldquo;{profileData.headline}&rdquo;
            </h2>

            {/* Short Bio */}
            <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              {profileData.shortBio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 w-full">
              <Link
                href="#projects"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={profileData.resumeUrl}
                download="Vighnesh_Kulkarni_Resume.pdf"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 light:text-slate-800 bg-slate-900/80 light:bg-slate-100 hover:bg-slate-800 light:hover:bg-slate-200 border border-white/10 light:border-slate-300 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-blue-400" />
                <span>Download Resume</span>
              </a>

              <Link
                href="#contact"
                className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl font-medium text-sm text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 hover:bg-white/5 transition-colors"
              >
                <Mail className="w-4 h-4 text-violet-400" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center space-x-4 pt-4 border-t border-white/10 light:border-slate-200 w-full justify-center lg:justify-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Connect with me:
              </span>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-lg bg-slate-900/70 light:bg-slate-100 text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 hover:bg-slate-800 border border-white/10 light:border-slate-300 transition-all hover:scale-110"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-lg bg-slate-900/70 light:bg-slate-100 text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 hover:bg-slate-800 border border-white/10 light:border-slate-300 transition-all hover:scale-110"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Direct Email"
                className="p-2.5 rounded-lg bg-slate-900/70 light:bg-slate-100 text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 hover:bg-slate-800 border border-white/10 light:border-slate-300 transition-all hover:scale-110"
              >
                <Mail className="w-4 h-4 text-violet-400" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Tech Card / Profile Presentation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Outer decorative ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 opacity-30 blur-xl animate-pulse" />

              {/* Main Card Container */}
              <div className="relative rounded-3xl bg-[#0d121f] light:bg-white border border-white/15 light:border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6">
                {/* Profile Header Block */}
                <div className="flex items-center space-x-4">
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-700 to-violet-800 p-1 flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <div className="w-full h-full rounded-xl bg-slate-950 flex flex-col items-center justify-center text-white">
                      <Terminal className="w-8 h-8 text-blue-400 mb-0.5" />
                      <span className="text-[10px] font-mono tracking-widest text-slate-400">DEV</span>
                    </div>
                    {/* Active online badge */}
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-white light:text-slate-900">
                      {profileData.name}
                    </h3>
                    <p className="text-xs text-blue-400 font-medium">
                      B.E. Computer Engineering
                    </p>
                    <p className="text-[11px] text-slate-400 light:text-slate-500 mt-0.5">
                      Dr. D. Y. Patil College of Eng. & Innovation
                    </p>
                  </div>
                </div>

                {/* Tech Highlights Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-start space-x-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-200 light:text-slate-800">
                        Cybersecurity
                      </p>
                      <p className="text-[10px] text-slate-400">LLM Guardrails & Defense</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-start space-x-2.5">
                    <Cpu className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-200 light:text-slate-800">
                        Generative AI
                      </p>
                      <p className="text-[10px] text-slate-400">Prompting & Groq API</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-start space-x-2.5">
                    <Layers className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-200 light:text-slate-800">
                        Full-Stack
                      </p>
                      <p className="text-[10px] text-slate-400">React, Next.js, FastAPI</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 flex items-start space-x-2.5">
                    <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-200 light:text-slate-800">
                        SIH Participant
                      </p>
                      <p className="text-[10px] text-slate-400">National Hackathon</p>
                    </div>
                  </div>
                </div>

                {/* Live Code Snippet Preview */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-white/10 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
                  <div className="flex items-center space-x-1.5 pb-2 mb-2 border-b border-white/10 text-slate-500">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-[10px] text-slate-400">developer.ts</span>
                  </div>
                  <p>
                    <span className="text-violet-400">const</span> developer = {"{"}
                  </p>
                  <p className="pl-3">
                    name: <span className="text-emerald-300">&quot;Vighnesh Kulkarni&quot;</span>,
                  </p>
                  <p className="pl-3">
                    focus: [<span className="text-amber-300">&quot;AI&quot;</span>, <span className="text-amber-300">&quot;Full-Stack&quot;</span>, <span className="text-amber-300">&quot;Cybersecurity&quot;</span>],
                  </p>
                  <p className="pl-3">
                    passion: <span className="text-blue-300">&quot;Building practical solutions&quot;</span>,
                  </p>
                  <p className="pl-3">
                    seeking: <span className="text-blue-300">&quot;High-impact software roles&quot;</span>
                  </p>
                  <p>{"};"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


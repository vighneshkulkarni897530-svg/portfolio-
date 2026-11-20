"use client";

import React from "react";
import { profileData } from "@/data/profile";
import {
  Code,
  Cpu,
  Shield,
  Lightbulb,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Layers
} from "lucide-react";

export function About() {
  const pillars = [
    {
      icon: Cpu,
      title: "Artificial Intelligence & LLMs",
      description:
        "Passionate about applying AI to solve tangible challenges — from Groq-powered financial summarization to prompt injection security guardrails.",
      color: "from-blue-500/20 to-cyan-500/10",
      iconColor: "text-blue-400"
    },
    {
      icon: Layers,
      title: "Full-Stack Web Engineering",
      description:
        "Building responsive, resilient applications with React, Next.js, TypeScript, FastAPI, and Node.js. Dedicated to clean architectures and high performance.",
      color: "from-indigo-500/20 to-purple-500/10",
      iconColor: "text-indigo-400"
    },
    {
      icon: Shield,
      title: "Cybersecurity & Defensibility",
      description:
        "Keen interest in secure system design, threat modeling, prompt firewalling, data redaction, and building resilient software infrastructures.",
      color: "from-emerald-500/20 to-teal-500/10",
      iconColor: "text-emerald-400"
    },
    {
      icon: Lightbulb,
      title: "Practical Innovation & Problem Solving",
      description:
        "Transforming real-world requirements into production software, demonstrated through rental marketplaces, maintenance engines, and SIH participation.",
      color: "from-amber-500/20 to-orange-500/10",
      iconColor: "text-amber-400"
    }
  ];

  const highlights = [
    "Computer Engineering undergraduate at Dr. D. Y. Patil College of Engineering and Innovation, Pune",
    "Selected participant in the prestigious Smart India Hackathon (SIH) national competition",
    "Architected PromptShield to safeguard LLMs against jailbreaks and prompt injections",
    "Experienced across modern relational (PostgreSQL) and document (MongoDB) databases",
    "Committed to clean code, modular TypeScript architecture, and continuous learning"
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Driven by Curiosity, Grounded in Engineering.
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Bridging theoretical computer science with hands-on full-stack development and modern artificial intelligence.
          </p>
        </div>

        {/* Narrative & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Biography text */}
          <div className="lg:col-span-7 space-y-5">
            {profileData.fullBio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-slate-300 light:text-slate-700 text-base sm:text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Core Values / Focus checklist */}
            <div className="pt-4 space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 light:text-slate-500">
                Key Highlights & Capabilities
              </h4>
              <div className="space-y-2.5">
                {highlights.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300 light:text-slate-700 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats & Quick Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 shadow-xl space-y-6">
              <div className="border-b border-white/10 light:border-slate-200 pb-4">
                <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                  Quick Metrics
                </span>
                <h3 className="text-xl font-bold text-white light:text-slate-900 mt-1">
                  Engineering Overview
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">
                    5+
                  </div>
                  <div className="text-xs text-slate-400 light:text-slate-500 mt-1">
                    Major Functional Projects
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                  <div className="text-2xl sm:text-3xl font-extrabold text-violet-400">
                    SIH
                  </div>
                  <div className="text-xs text-slate-400 light:text-slate-500 mt-1">
                    Smart India Hackathon
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                    2026
                  </div>
                  <div className="text-xs text-slate-400 light:text-slate-500 mt-1">
                    Graduation Year (Editable)
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                    100%
                  </div>
                  <div className="text-xs text-slate-400 light:text-slate-500 mt-1">
                    Passionate & Driven
                  </div>
                </div>
              </div>

              {/* Institution badge */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900/30 to-violet-900/30 border border-blue-500/20 text-xs text-slate-300 light:text-slate-700 space-y-1">
                <p className="font-semibold text-white light:text-slate-900 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Dr. D. Y. Patil College of Eng. & Innovation</span>
                </p>
                <p className="text-slate-400">
                  Department of Computer Engineering • Pune, India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Excellence Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} border border-white/10 flex items-center justify-center mb-4`}
                  >
                    <Icon className={`w-6 h-6 ${pillar.iconColor}`} />
                  </div>
                  <h3 className="font-bold text-base text-white light:text-slate-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


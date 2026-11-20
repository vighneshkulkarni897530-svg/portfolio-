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
      color: "from-purple-500/20 to-indigo-500/10",
      iconColor: "text-purple-400"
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
      color: "from-cyan-500/20 to-blue-500/10",
      iconColor: "text-cyan-400"
    },
    {
      icon: Lightbulb,
      title: "Practical Innovation & Problem Solving",
      description:
        "Transforming real-world requirements into production software, demonstrated through rental marketplaces, maintenance engines, and SIH participation.",
      color: "from-amber-500/20 to-purple-500/10",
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
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Driven by Curiosity, Grounded in Engineering.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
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
                className="text-slate-300 text-base sm:text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Core Values / Focus checklist */}
            <div className="pt-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Key Highlights & Capabilities
              </h4>
              <div className="space-y-2.5">
                {highlights.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats & Quick Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0c1021] border border-purple-500/20 p-6 shadow-xl space-y-6">
              <div className="border-b border-purple-500/20 pb-4">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                  Quick Metrics
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  Engineering Overview
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20">
                  <div className="text-2xl font-extrabold text-white">5+</div>
                  <div className="text-xs text-slate-400 mt-1">Full-Stack Projects</div>
                </div>
                <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20">
                  <div className="text-2xl font-extrabold text-purple-400">8+</div>
                  <div className="text-xs text-slate-400 mt-1">Industry Certifications</div>
                </div>
                <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20">
                  <div className="text-2xl font-extrabold text-cyan-400">SIH</div>
                  <div className="text-xs text-slate-400 mt-1">National Contender</div>
                </div>
                <div className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/20">
                  <div className="text-2xl font-extrabold text-white">100%</div>
                  <div className="text-xs text-slate-400 mt-1">Commitment to Growth</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-purple-400/60 p-6 shadow-xl hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-4 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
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

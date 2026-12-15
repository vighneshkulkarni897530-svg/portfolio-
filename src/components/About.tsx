"use client";

import React from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import { AnimatedCounter } from "@/components/DynamicEffects";
import {
  Cpu,
  Shield,
  Lightbulb,
  CheckCircle2,
  GraduationCap,
  Layers
} from "lucide-react";

export function About({
  profile: initialProfile,
  projectCount,
  certCount,
}: {
  profile?: any;
  projectCount?: number;
  certCount?: number;
}) {
  const fullBio =
    initialProfile?.fullBio && Array.isArray(initialProfile.fullBio) && initialProfile.fullBio.length > 0
      ? initialProfile.fullBio
      : initialProfile?.bio
      ? [initialProfile.bio, ...profileData.fullBio.slice(1)]
      : profileData.fullBio;

  const pillars = [
    {
      icon: Cpu,
      title: "Artificial Intelligence & LLMs",
      description:
        "Passionate about applying AI to solve tangible challenges — from Groq-powered financial summarization to prompt injection security guardrails.",
      badgeColor: "bg-purple-600/20 border-purple-500/40 text-purple-300",
      titleColor: "text-purple-300"
    },
    {
      icon: Layers,
      title: "Full-Stack Web Engineering",
      description:
        "Building responsive, resilient applications with React, Next.js, TypeScript, FastAPI, and Node.js. Dedicated to clean architectures and high performance.",
      badgeColor: "bg-cyan-600/20 border-cyan-500/40 text-cyan-300",
      titleColor: "text-cyan-300"
    },
    {
      icon: Shield,
      title: "Cybersecurity & Defensibility",
      description:
        "Keen interest in secure system design, threat modeling, prompt firewalling, data redaction, and building resilient software infrastructures.",
      badgeColor: "bg-pink-600/20 border-pink-500/40 text-pink-300",
      titleColor: "text-pink-300"
    },
    {
      icon: Lightbulb,
      title: "Practical Innovation & Problem Solving",
      description:
        "Transforming real-world requirements into production software, demonstrated through rental marketplaces, maintenance engines, and SIH participation.",
      badgeColor: "bg-amber-600/20 border-amber-500/40 text-amber-300",
      titleColor: "text-amber-300"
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
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            <GraduationCap className="w-3.5 h-3.5 text-pink-400" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Driven by Curiosity,{" "}
            <span className="text-multicolor">Grounded in Engineering.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Bridging theoretical computer science with hands-on full-stack development and modern artificial intelligence.
          </p>
        </motion.div>

        {/* Narrative & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Biography text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5"
          >
            {fullBio.map((paragraph: string, idx: number) => (
              <p
                key={idx}
                className="text-slate-300 text-base sm:text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Core Values / Focus checklist */}
            <div className="pt-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-multicolor-cool">
                Key Highlights & Capabilities
              </h4>
              <div className="space-y-2.5">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.07 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300 leading-snug">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats & Quick Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl bg-[#0c1021] border border-purple-500/30 hover:border-cyan-400/50 transition-all p-6 shadow-xl space-y-6">
              <div className="border-b border-purple-500/20 pb-4">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                  Quick Metrics
                </span>
                <h3 className="text-xl font-bold text-multicolor-warm mt-1">
                  Engineering Overview
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <motion.div whileHover={{ scale: 1.04 }} className="p-4 rounded-xl bg-[#0e1326] border border-cyan-500/25">
                  <div className="text-2xl font-extrabold text-cyan-400">
                    <AnimatedCounter target={projectCount || 5} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-400 mt-1">Full-Stack Projects</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} className="p-4 rounded-xl bg-[#0e1326] border border-purple-500/25">
                  <div className="text-2xl font-extrabold text-purple-400">
                    <AnimatedCounter target={certCount || 8} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-400 mt-1">Industry Certifications</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} className="p-4 rounded-xl bg-[#0e1326] border border-pink-500/25">
                  <div className="text-2xl font-extrabold text-pink-400">SIH</div>
                  <div className="text-xs text-slate-400 mt-1">National Contender</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04 }} className="p-4 rounded-xl bg-[#0e1326] border border-emerald-500/25">
                  <div className="text-2xl font-extrabold text-emerald-400">
                    <AnimatedCounter target={100} suffix="%" />
                  </div>
                  <div className="text-xs text-slate-400 mt-1">Commitment to Growth</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-purple-400/70 p-6 shadow-xl hover:shadow-[0_0_28px_rgba(139,92,246,0.28)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 shadow-sm ${pillar.badgeColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className={`text-base font-bold mb-2 ${pillar.titleColor}`}>
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

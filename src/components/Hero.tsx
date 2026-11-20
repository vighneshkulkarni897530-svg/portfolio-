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
  Layers,
  RotateCw
} from "lucide-react";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [photoVariant, setPhotoVariant] = useState<"suit" | "standing">("suit");

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#070814] bg-grid-cyber"
    >
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-purple-600/20 via-violet-600/15 to-indigo-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-[400px] h-[400px] bg-cyan-500/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            {/* Status Pill Badge matching screenshot aesthetic */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.25)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{profileData.statusText}</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold tracking-widest text-purple-400 uppercase">
                Hello, I am
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
                {profileData.name}
              </h1>
              <div className="h-8 sm:h-10 flex items-center justify-center lg:justify-start">
                <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-300 via-violet-200 to-indigo-300 bg-clip-text text-transparent">
                  {profileData.roles[roleIndex]}
                </span>
              </div>
            </div>

            {/* Professional Headline */}
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-200 leading-snug">
              &ldquo;{profileData.headline}&rdquo;
            </h2>

            {/* Short Bio */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              {profileData.shortBio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 w-full">
              {/* Explore Projects Button */}
              <Link
                href="#projects"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(168,85,247,0.55)] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Download Resume Button */}
              <a
                href={profileData.resumeUrl}
                download="Vighnesh_Kulkarni_Resume.pdf"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full font-semibold text-sm text-slate-200 bg-[#0e1326] hover:bg-[#182042] border border-purple-500/30 hover:border-purple-400 shadow-sm transition-all hover:scale-[1.02]"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Download Resume</span>
              </a>

              {/* Contact Link */}
              <Link
                href="#contact"
                className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-full font-medium text-sm text-slate-300 hover:text-white hover:bg-purple-600/10 transition-colors"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center space-x-4 pt-4 border-t border-purple-500/20 w-full justify-center lg:justify-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Connect with me:
              </span>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-all hover:scale-110"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-all hover:scale-110"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Direct Email"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-all hover:scale-110"
              >
                <Mail className="w-4 h-4 text-purple-400" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Tech File & Portrait Flip Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md" style={{ perspective: "1200px" }}>
              {/* Outer decorative ambient glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 opacity-30 blur-xl animate-pulse pointer-events-none" />

              {/* 3D Card Flipper */}
              <div
                className="relative w-full min-h-[510px] transition-transform duration-700 ease-out cursor-pointer"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                }}
                onClick={() => setIsFlipped(!isFlipped)}
                title="Click anywhere on card to flip between Tech File and Portrait Photo"
              >
                {/* ================= FRONT SIDE: Tech File Card ================= */}
                <div
                  className="w-full rounded-3xl bg-[#0c1021] border border-purple-500/30 shadow-[0_0_35px_rgba(139,92,246,0.25)] p-6 sm:p-7 space-y-5"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden"
                  }}
                >
                  {/* Card Top Bar with File Tag & Flip Pill */}
                  <div className="flex items-center justify-between pb-2 border-b border-purple-500/15">
                    <div className="flex items-center space-x-1.5 text-[10px] font-mono text-purple-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                      <span>FILE // VK-DEV-PROFILE</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFlipped(true);
                      }}
                      className="px-2.5 py-1 rounded-full bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 text-[10px] font-semibold text-purple-300 hover:text-white flex items-center space-x-1 transition-all"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>Flip to Photo</span>
                    </button>
                  </div>

                  {/* Profile Header Block with Real Headshot */}
                  <div className="flex items-center space-x-4">
                    <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-0.5 flex items-center justify-center shadow-lg shadow-purple-500/30 flex-shrink-0">
                      <div className="w-full h-full rounded-2xl bg-[#070814] flex flex-col items-center justify-center text-white overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={profileData.avatarUrl}
                          alt={profileData.name}
                          className="w-full h-full object-cover rounded-2xl"
                          loading="eager"
                        />
                      </div>
                      {/* Active online badge */}
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#070814] flex items-center justify-center shadow">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-white">
                        {profileData.name}
                      </h3>
                      <p className="text-xs text-purple-400 font-medium">
                        B.Tech Computer Engineering
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Dr. D. Y. Patil College of Eng. & Innovation
                      </p>
                    </div>
                  </div>

                  {/* Tech Highlights Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-2.5 rounded-xl bg-[#0e1326] border border-purple-500/20 flex items-start space-x-2">
                      <ShieldCheck className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-slate-200">
                          Cybersecurity
                        </p>
                        <p className="text-[10px] text-slate-400">LLM Guardrails & Defense</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0e1326] border border-purple-500/20 flex items-start space-x-2">
                      <Cpu className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-slate-200">
                          Generative AI
                        </p>
                        <p className="text-[10px] text-slate-400">Prompting & Groq API</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0e1326] border border-purple-500/20 flex items-start space-x-2">
                      <Layers className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-slate-200">
                          Full-Stack
                        </p>
                        <p className="text-[10px] text-slate-400">React, Next.js, FastAPI</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0e1326] border border-purple-500/20 flex items-start space-x-2">
                      <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-slate-200">
                          SIH Contender
                        </p>
                        <p className="text-[10px] text-slate-400">National Hackathon</p>
                      </div>
                    </div>
                  </div>

                  {/* Live Code Snippet Preview */}
                  <div className="p-3.5 rounded-xl bg-[#060710] border border-purple-500/20 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
                    <div className="flex items-center space-x-1.5 pb-2 mb-2 border-b border-purple-500/20 text-slate-500">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      <span className="ml-2 text-[10px] text-purple-300">developer.ts</span>
                    </div>
                    <p>
                      <span className="text-purple-400">const</span> developer = {"{"}
                    </p>
                    <p className="pl-3">
                      name: <span className="text-emerald-300">&quot;Vighnesh Kulkarni&quot;</span>,
                    </p>
                    <p className="pl-3">
                      focus: [<span className="text-amber-300">&quot;AI&quot;</span>, <span className="text-amber-300">&quot;Full-Stack&quot;</span>, <span className="text-amber-300">&quot;Cybersecurity&quot;</span>],
                    </p>
                    <p className="pl-3">
                      passion: <span className="text-cyan-300">&quot;Building practical solutions&quot;</span>,
                    </p>
                    <p className="pl-3">
                      seeking: <span className="text-purple-300">&quot;High-impact software roles&quot;</span>
                    </p>
                    <p>{"};"}</p>
                  </div>

                  {/* Bottom hint pill */}
                  <div className="text-center pt-1">
                    <span className="text-[10px] font-mono text-slate-400 inline-flex items-center gap-1.5 hover:text-purple-300 transition-colors">
                      <span>Click card to view photo backside</span>
                      <RotateCw className="w-3 h-3 text-purple-400" />
                    </span>
                  </div>
                </div>

                {/* ================= BACK SIDE: Full Portrait Photo Card ================= */}
                <div
                  className="absolute inset-0 w-full h-full rounded-3xl bg-[#0c1021] border border-purple-500/40 shadow-[0_0_40px_rgba(139,92,246,0.35)] overflow-hidden flex flex-col justify-between"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)"
                  }}
                >
                  {/* Background Full Portrait Photo */}
                  <div className="absolute inset-0 w-full h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoVariant === "suit" ? "/images/profile-suit.jpg" : "/images/profile-standing.jpg"}
                      alt={profileData.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                    {/* Dark gradient fade for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090d20] via-[#090d20]/20 to-black/30" />
                  </div>

                  {/* Top Bar on Back Side */}
                  <div className="relative z-10 p-4 flex items-center justify-between">
                    {/* Photo Switcher Pills */}
                    <div className="flex items-center space-x-1.5 bg-[#090d20]/80 backdrop-blur-md p-1 rounded-full border border-purple-500/30">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPhotoVariant("suit");
                        }}
                        className={`px-3 py-1 rounded-full text-[10px] font-semibold transition-all ${
                          photoVariant === "suit"
                            ? "bg-purple-600 text-white shadow"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        Formal Suit
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPhotoVariant("standing");
                        }}
                        className={`px-3 py-1 rounded-full text-[10px] font-semibold transition-all ${
                          photoVariant === "standing"
                            ? "bg-purple-600 text-white shadow"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        Studio
                      </button>
                    </div>

                    {/* Flip back button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFlipped(false);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#090d20]/90 hover:bg-purple-600 backdrop-blur-md border border-purple-500/40 text-[10px] font-semibold text-white flex items-center space-x-1.5 transition-all shadow-lg"
                    >
                      <RotateCw className="w-3 h-3 text-purple-300" />
                      <span>Back to File</span>
                    </button>
                  </div>

                  {/* Bottom Glass Overlay Info */}
                  <div className="relative z-10 p-5 bg-[#090d20]/90 backdrop-blur-md border-t border-purple-500/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-base font-extrabold text-white">
                          {profileData.name}
                        </h4>
                        <p className="text-xs text-purple-300 font-medium">
                          AI & Full-Stack Developer
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">
                        B.Tech 2026
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300">
                      Dr. D. Y. Patil College of Engineering and Innovation, Pune
                    </p>

                    <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Available for Roles & Internships</span>
                      </span>
                      <span className="text-purple-400 font-mono">Click to flip ↻</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

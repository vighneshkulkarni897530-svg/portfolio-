"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { profileData } from "@/data/profile";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  RotateCw
} from "lucide-react";

export function Hero({ profile: initialProfile }: { profile?: any }) {
  const profile = {
    ...profileData,
    ...(initialProfile || {}),
    shortBio: initialProfile?.bio || initialProfile?.shortBio || profileData.shortBio,
    github: initialProfile?.githubUrl || initialProfile?.github || profileData.github,
    linkedin: initialProfile?.linkedinUrl || initialProfile?.linkedin || profileData.linkedin,
    roles:
      Array.isArray(initialProfile?.roles) && initialProfile.roles.length > 0
        ? initialProfile.roles
        : profileData.roles,
    standingPhotoUrl: initialProfile?.standingPhotoUrl || "/images/profile-standing.jpg",
  };

  const [roleIndex, setRoleIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -yPct * 12, y: xPct * 12 });
  };

  const handleCardMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const techMarquee = [
    { label: "Next.js 15", dot: "bg-cyan-400" },
    { label: "React 19", dot: "bg-sky-400" },
    { label: "TypeScript", dot: "bg-indigo-400" },
    { label: "PostgreSQL", dot: "bg-emerald-400" },
    { label: "Prisma ORM", dot: "bg-purple-400" },
    { label: "FastAPI", dot: "bg-teal-400" },
    { label: "Python", dot: "bg-amber-400" },
    { label: "Groq AI", dot: "bg-pink-400" },
    { label: "Cybersecurity", dot: "bg-rose-400" },
    { label: "Tailwind CSS", dot: "bg-cyan-300" },
    { label: "Docker", dot: "bg-blue-400" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [profile.roles.length]);

  // Automatically flip the card when user scrolls down the page
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsFlipped(true);
      } else {
        setIsFlipped(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#070814] bg-grid-cyber"
    >
      {/* Background multicolor glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-gradient-to-tr from-cyan-500/15 via-purple-600/20 to-pink-500/15 blur-[140px] rounded-full pointer-events-none animate-float-slow" />
      <div className="absolute -bottom-10 right-10 w-[420px] h-[420px] bg-gradient-to-tr from-amber-500/10 via-fuchsia-500/15 to-cyan-500/15 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Headline, Bio & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
          >
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-cyan-400/30 text-cyan-200 text-xs font-semibold shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{profile.statusText}</span>
            </motion.div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-multicolor-warm inline-block">
                Hello, I am
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
                <span className="text-multicolor">{profile.name}</span>
              </h1>
              <div className="h-9 sm:h-11 flex items-center justify-center lg:justify-start overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="text-xl sm:text-2xl font-extrabold text-multicolor-cool inline-block"
                  >
                    {profile.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Professional Headline */}
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-200 leading-snug">
              &ldquo;Building Intelligent Solutions Through{" "}
              <span className="text-multicolor-warm font-bold">Code, AI &amp; Innovation.</span>&rdquo;
            </h2>

            {/* Short Bio */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              {profile.shortBio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 w-full">
              {/* Explore Projects Button */}
              <Link
                href="#projects"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:from-cyan-400 hover:via-purple-500 hover:to-pink-400 shadow-[0_0_25px_rgba(168,85,247,0.45)] hover:shadow-[0_0_35px_rgba(34,211,238,0.55)] transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Download Resume Button */}
              <a
                href={profile.resumeUrl}
                download="Vighnesh_Kulkarni_Resume.pdf"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full font-semibold text-sm text-slate-200 bg-[#0e1326] hover:bg-[#182042] border border-cyan-400/35 hover:border-pink-400/60 shadow-sm transition-all hover:scale-[1.03]"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>

              {/* Contact Link */}
              <Link
                href="#contact"
                className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-full font-medium text-sm text-slate-300 hover:text-white hover:bg-purple-600/15 transition-colors"
              >
                <Mail className="w-4 h-4 text-pink-400" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center space-x-4 pt-4 border-t border-purple-500/20 w-full justify-center lg:justify-start">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Connect with me:
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/25 hover:border-purple-400 transition-all hover:scale-110"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-cyan-500/25 hover:border-cyan-400 transition-all hover:scale-110"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Direct Email"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-pink-500/25 hover:border-pink-400 transition-all hover:scale-110"
              >
                <Mail className="w-4 h-4 text-pink-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Tech File & Portrait Flip Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              className="relative w-full max-w-md"
              style={{ perspective: "1200px" }}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              {/* Outer decorative multicolor ambient glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 opacity-35 blur-xl animate-pulse pointer-events-none" />

              {/* Interactive Tilt Shell wrapping the 3D Flipper */}
              <div
                className="transition-transform duration-200 ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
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
                          src={profile.avatarUrl}
                          alt={profile.name}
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
                      <h3 className="font-bold text-lg text-multicolor-cool inline-block">
                        {profile.name}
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
                      <span>Scroll page or click to flip</span>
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
                      src={profile.standingPhotoUrl}
                      alt={profile.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                    {/* Dark gradient fade for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090d20] via-[#090d20]/20 to-black/30" />
                  </div>

                  {/* Top Bar on Back Side */}
                  <div className="relative z-10 p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 bg-[#090d20]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-purple-500/30">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[10px] font-mono text-purple-300 font-semibold tracking-wider">
                        PORTRAIT // VK-DEV
                      </span>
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
                        <h4 className="text-base font-extrabold text-multicolor inline-block">
                          {profile.name}
                        </h4>
                        <p className="text-xs text-cyan-300 font-medium">
                          AI &amp; Full-Stack Developer
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">
                        B.Tech 2025
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300">
                      Dr. D. Y. Patil College of Engineering and Innovation, Pune
                    </p>

                    <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Available for Roles &amp; Internships</span>
                      </span>
                      <span className="text-purple-400 font-mono">Click to flip ↻</span>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live Scrolling Tech Stack Marquee */}
        <div className="mt-16 pt-6 border-t border-purple-500/15 overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#070814] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#070814] to-transparent z-10 pointer-events-none" />
          <div className="animate-marquee flex items-center space-x-3">
            {[...techMarquee, ...techMarquee].map((item, idx) => (
              <span
                key={`${item.label}-${idx}`}
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0c1021]/90 border border-purple-500/20 text-xs font-mono text-slate-200 whitespace-nowrap shadow-sm"
              >
                <span className={`w-2 h-2 rounded-full ${item.dot} animate-pulse`} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

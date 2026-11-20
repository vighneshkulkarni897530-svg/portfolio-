"use client";

import React, { useState, useEffect } from "react";
import { certificationsData, CertificationItem } from "@/data/certifications";
import {
  Award,
  Eye,
  Download,
  ExternalLink,
  X,
  ShieldCheck,
  Calendar,
  Building,
  Sparkles,
  Trophy,
  Code2,
  Terminal,
  Layers,
  ZoomIn,
  ZoomOut
} from "lucide-react";

// Category Filter Tabs matching screenshot
const filterTabs = [
  { id: "all", label: "All", icon: Layers },
  { id: "python", label: "Python", icon: Terminal },
  { id: "ai-ml", label: "AI/ML", icon: Sparkles },
  { id: "web-dev", label: "Web Development", icon: Code2 },
  { id: "cybersecurity", label: "Cybersecurity", icon: ShieldCheck },
  { id: "hackathons", label: "Hackathons", icon: Trophy },
];

// Robust white certificate sheet renderer that never shows a broken image
function CertificatePaper({
  cert,
  zoomLevel = 1
}: {
  cert: CertificationItem;
  zoomLevel?: number;
}) {
  const [hasError, setHasError] = useState(false);
  const certUrl = cert.certificateFile.startsWith("/") || cert.certificateFile.startsWith("http")
    ? cert.certificateFile
    : `/certificates/${cert.certificateFile}`;

  if (hasError) {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between bg-white text-slate-800 rounded-lg select-none border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
          <div className="flex items-center space-x-1.5">
            <Award className="w-4 h-4 text-purple-600" />
            <span className="text-[10px] font-bold text-slate-900 tracking-wider uppercase">
              {cert.issuer}
            </span>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-semibold font-mono">
            VERIFIED
          </span>
        </div>

        <div className="text-center py-3">
          <p className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold">
            Certificate of Completion
          </p>
          <h4 className="text-sm font-extrabold text-slate-900 leading-tight mt-1 line-clamp-2">
            {cert.shortTitle || cert.title}
          </h4>
          <p className="text-[11px] text-purple-700 font-bold mt-1.5">
            VIGHNESH KULKARNI
          </p>
        </div>

        <div className="flex justify-between items-center text-[9px] text-slate-500 border-t border-slate-200 pt-2 font-mono">
          <span>{cert.formattedDate || cert.issueDate}</span>
          <span className="text-purple-700 font-semibold">{cert.credentialId || "VERIFIED"}</span>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={certUrl}
      alt={cert.title}
      style={{ transform: `scale(${zoomLevel})` }}
      className="w-full h-full object-contain pointer-events-none transition-transform duration-300 group-hover/paper:scale-[1.02]"
      loading="eager"
      draggable={false}
      onError={() => setHasError(true)}
    />
  );
}

export function Certifications() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    if (activeCert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCert]);

  const filteredCerts = certificationsData.filter((cert) => {
    if (activeCategory === "all") return true;
    if (cert.category === activeCategory) return true;
    if (cert.allCategories && cert.allCategories.includes(activeCategory)) return true;
    return false;
  });

  const getFileUrl = (filename?: string) => {
    if (!filename) return "";
    if (filename.startsWith("/") || filename.startsWith("http")) return filename;
    return `/certificates/${filename}`;
  };

  const getCategoryIcon = (iconType?: string) => {
    switch (iconType) {
      case "python":
        return <Terminal className="w-4 h-4 text-amber-400" />;
      case "ai":
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      case "google":
        return (
          <span className="font-extrabold text-xs bg-gradient-to-r from-blue-400 via-red-400 to-amber-400 bg-clip-text text-transparent">
            G
          </span>
        );
      case "trophy":
        return <Trophy className="w-4 h-4 text-amber-400" />;
      case "shield":
        return <ShieldCheck className="w-4 h-4 text-cyan-400" />;
      default:
        return <Code2 className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#070814]">
      {/* Background Neon Glow Orbs & Light Rings */}
      <div className="absolute top-12 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Block with Left Content & Right 3D Neon Certificate Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          
          {/* Left Header Content */}
          <div className="lg:col-span-7 space-y-5">
            {/* My Achievements Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>My Achievements</span>
            </div>

            {/* Main Title with Luminous Gradient */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
              Certificates
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Continuous learning is the key to growth. Here are some of my certifications that showcase my skills and dedication.
            </p>

            {/* Stat Counter Badges matching screenshot */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Badge 1: Certificates Count */}
              <div className="flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl bg-[#0c1021] border border-purple-500/20 shadow-md">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">10+</div>
                  <div className="text-[10px] text-slate-400 font-medium">Certificates</div>
                </div>
              </div>

              {/* Badge 2: Courses */}
              <div className="flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl bg-[#0c1021] border border-purple-500/20 shadow-md">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">8+</div>
                  <div className="text-[10px] text-slate-400 font-medium">Courses</div>
                </div>
              </div>

              {/* Badge 3: Completion Period */}
              <div className="flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl bg-[#0c1021] border border-purple-500/20 shadow-md">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">2024 - 2026</div>
                  <div className="text-[10px] text-slate-400 font-medium">Completion Period</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3D Neon Certificate Hologram Stage */}
          <div className="lg:col-span-5 hidden lg:flex items-center justify-center relative">
            <div className="relative w-80 h-72 flex items-center justify-center select-none">
              
              {/* Concentric Neon Rings & Glow Stage */}
              <div className="absolute bottom-6 w-64 h-24 rounded-full bg-gradient-to-tr from-cyan-500/30 via-purple-600/30 to-indigo-600/20 blur-xl pointer-events-none" />
              
              {/* Podium Base */}
              <div className="absolute bottom-4 w-56 h-10 rounded-[100%] bg-[#0f152d] border-2 border-cyan-400/50 shadow-[0_0_35px_rgba(6,182,212,0.4)] flex items-center justify-center">
                <div className="w-44 h-6 rounded-[100%] border border-purple-400/40" />
              </div>

              {/* Floating Holographic Certificate Card */}
              <div className="relative z-10 w-60 h-44 rounded-2xl bg-gradient-to-br from-[#121835]/90 via-[#0d1228]/95 to-[#080b18] border-2 border-cyan-400/60 shadow-[0_0_40px_rgba(6,182,212,0.35)] p-3.5 flex flex-col justify-between backdrop-blur-md transform -translate-y-4 hover:-translate-y-6 transition-transform duration-500">
                {/* Certificate Glowing Document Vector */}
                <div className="flex justify-between items-start">
                  <div className="w-6 h-6 rounded-lg bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-purple-500/20 border border-purple-400/50 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1.5 my-auto text-center">
                  <div className="w-32 h-2 rounded-full bg-cyan-400/40 mx-auto" />
                  <div className="w-20 h-1.5 rounded-full bg-purple-400/40 mx-auto" />
                  <div className="w-24 h-1.5 rounded-full bg-white/20 mx-auto" />
                </div>

                {/* Laurel Wreath Seal */}
                <div className="flex items-center justify-between text-[9px] font-mono text-cyan-300 border-t border-cyan-500/20 pt-1.5">
                  <span>VERIFIED CREDENTIAL</span>
                  <span className="text-purple-300 font-bold">2026</span>
                </div>
              </div>

              {/* Surrounding Laurel Ribbon Aura */}
              <div className="absolute top-1/2 left-4 w-12 h-24 border-l-2 border-purple-400/40 rounded-l-full blur-[0.5px] pointer-events-none" />
              <div className="absolute top-1/2 right-4 w-12 h-24 border-r-2 border-purple-400/40 rounded-r-full blur-[0.5px] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs matching screenshot */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] scale-105"
                    : "bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400/50 hover:bg-[#151c38]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-purple-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Certificates Cards Grid (3 Columns like screenshot) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => {
            const downloadUrl = getFileUrl(cert.pdfFile || cert.certificateFile);

            return (
              <div
                key={cert.id}
                className="group relative rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-purple-400/70 p-4 shadow-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top: Crisp White Paper Certificate Preview Sheet */}
                  <div
                    onClick={() => {
                      setActiveCert(cert);
                      setZoomLevel(1);
                    }}
                    className="w-full aspect-[16/10] bg-white rounded-xl overflow-hidden p-1.5 shadow-sm border border-slate-100 relative cursor-pointer group/paper flex items-center justify-center select-none mb-4"
                  >
                    <CertificatePaper cert={cert} />

                    {/* Subtle Hover Hint */}
                    <div className="absolute inset-0 bg-purple-950/20 backdrop-blur-[1px] opacity-0 group-hover/paper:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded-lg bg-black/80 text-white text-xs font-medium flex items-center gap-1.5 shadow-lg border border-purple-400/40">
                        <Eye className="w-3.5 h-3.5 text-purple-400" />
                        <span>Quick View</span>
                      </span>
                    </div>
                  </div>

                  {/* Category Icon + Title */}
                  <div className="flex items-start space-x-2.5 mb-2">
                    <div className="mt-0.5 flex-shrink-0">
                      {getCategoryIcon(cert.iconType)}
                    </div>
                    <h3
                      onClick={() => setActiveCert(cert)}
                      className="text-sm sm:text-base font-bold text-white group-hover:text-purple-300 transition-colors cursor-pointer line-clamp-2 leading-snug"
                    >
                      {cert.title}
                    </h3>
                  </div>

                  {/* Issuer Line */}
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400 mb-1">
                    <Building className="w-3.5 h-3.5 text-slate-500" />
                    <span className="line-clamp-1">{cert.issuer}</span>
                  </div>

                  {/* Completion Date Line */}
                  <div className="text-xs text-slate-500 mb-5">
                    {cert.formattedDate || `Completed: ${cert.issueDate}`}
                  </div>
                </div>

                {/* Dual Action Buttons matching screenshot */}
                <div className="flex items-center gap-2 pt-2 border-t border-purple-500/10">
                  {/* View Certificate Button (Wide) */}
                  <button
                    onClick={() => {
                      setActiveCert(cert);
                      setZoomLevel(1);
                    }}
                    className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold text-slate-200 bg-[#151a33] hover:bg-purple-950/60 border border-purple-500/30 hover:border-purple-400 flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5 text-purple-400" />
                    <span>View Certificate</span>
                  </button>

                  {/* Download Icon Button (Square) */}
                  <a
                    href={downloadUrl}
                    download
                    title="Download certificate"
                    className="p-2 rounded-xl text-slate-200 bg-[#151a33] hover:bg-purple-950/60 border border-purple-500/30 hover:border-purple-400 flex items-center justify-center transition-all shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5 text-purple-400" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Featured Certificate Modal matching screenshot panel on right */}
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
            <div className="fixed inset-0" onClick={() => setActiveCert(null)} />
            
            <div className="relative w-full max-w-3xl max-h-[94vh] rounded-2xl bg-[#0c1021] border border-purple-500/40 shadow-[0_0_60px_rgba(139,92,246,0.35)] flex flex-col z-10 overflow-hidden">
              
              {/* Modal Top Bar */}
              <div className="p-4 border-b border-purple-500/20 flex items-center justify-between bg-[#080b18]/80">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Featured Certificate</span>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Zoom Controls */}
                  <div className="hidden sm:flex items-center space-x-1 bg-[#151a33] p-1 rounded-lg border border-purple-500/20">
                    <button
                      onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.2))}
                      className="p-1 text-slate-400 hover:text-white"
                      title="Zoom out"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] font-mono text-slate-300 px-1">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      onClick={() => setZoomLevel((z) => Math.min(2.0, z + 0.2))}
                      className="p-1 text-slate-400 hover:text-white"
                      title="Zoom in"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => setActiveCert(null)}
                    aria-label="Close modal"
                    className="p-1.5 rounded-lg bg-[#151a33] text-slate-300 hover:text-white hover:bg-purple-600/30 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
                {/* White Paper Certificate Preview */}
                <div className="w-full bg-white rounded-xl overflow-hidden p-2 sm:p-3 shadow-inner border border-slate-200 flex items-center justify-center min-h-[260px] sm:min-h-[380px]">
                  <CertificatePaper cert={activeCert} zoomLevel={zoomLevel} />
                </div>

                {/* Title & Metadata */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {activeCert.title}
                  </h3>
                  
                  {/* Meta Details Row */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 mt-2">
                    <span className="flex items-center space-x-1">
                      <Building className="w-3.5 h-3.5 text-purple-400" />
                      <span>{activeCert.issuer}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      <span>{activeCert.formattedDate || activeCert.issueDate}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Credential ID: <strong className="font-mono text-purple-300">{activeCert.credentialId || "VERIFIED"}</strong></span>
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeCert.summary}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#151a33] text-purple-300 border border-purple-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions Footer matching screenshot */}
              <div className="p-4 border-t border-purple-500/20 flex flex-wrap items-center justify-between gap-3 bg-[#080b18]/80">
                <a
                  href={getFileUrl(activeCert.pdfFile || activeCert.certificateFile)}
                  download
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:from-purple-500 hover:to-indigo-500 transition-all hover:scale-[1.02]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>

                <div className="flex items-center space-x-2">
                  <a
                    href={activeCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-purple-300 bg-[#151a33] hover:bg-[#1f274a] border border-purple-500/30 transition-all"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    onClick={() => setActiveCert(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

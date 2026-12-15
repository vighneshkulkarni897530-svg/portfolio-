"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { certificationsData, CertificationItem } from "@/data/certifications";
import {
  Award,
  Eye,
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
  ZoomOut,
  RotateCcw
} from "lucide-react";

// Category Filter Tabs
const filterTabs = [
  { id: "all", label: "All", icon: Layers },
  { id: "python", label: "Python", icon: Terminal },
  { id: "ai-ml", label: "AI/ML", icon: Sparkles },
  { id: "programming", label: "Programming", icon: Code2 },
  { id: "hackathons", label: "Hackathons", icon: Trophy },
];

// As-is Real Certificate Renderer with fail-safe fallback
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

function normalizeCertifications(raw?: any[]): CertificationItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return certificationsData;
  return raw.map((c, idx) => {
    const match = certificationsData.find((f) => f.title === c.title || f.id === c.id);
    if (match) return match;
    return {
      id: c.id || `cert-${idx}`,
      title: c.title,
      shortTitle: c.shortTitle || c.title,
      issuer: c.issuer,
      issueDate: c.issueDate,
      formattedDate: c.formattedDate || c.issueDate,
      credentialId: c.credentialId || undefined,
      verificationUrl: c.verifyUrl || "#",
      certificateFile: c.imageUrl || c.pdfUrl || "/certificates/infosys-java.png",
      summary: c.summary || c.description || `Verified credential issued by ${c.issuer}.`,
      skills: Array.isArray(c.skills) ? c.skills : [],
      category: (c.category || "programming") as CertificationItem["category"],
      allCategories: Array.isArray(c.allCategories) ? c.allCategories : [c.category || "programming"],
      iconType: (c.iconType || "code") as CertificationItem["iconType"],
      featured: Boolean(c.featured ?? true),
    };
  });
}

export function Certifications({ certifications: initialCerts }: { certifications?: any[] }) {
  const certs = normalizeCertifications(initialCerts);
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

  const filteredCerts = certs.filter((cert) => {
    if (activeCategory === "all") return true;
    if (cert.category === activeCategory) return true;
    if (cert.allCategories && cert.allCategories.includes(activeCategory)) return true;
    return false;
  });

  const getCategoryIcon = (iconType?: string) => {
    switch (iconType) {
      case "python":
        return <Terminal className="w-4 h-4 text-amber-400" />;
      case "ai":
        return <Sparkles className="w-4 h-4 text-purple-400" />;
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

            {/* Main Title with Multicolor Luminous Gradient */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              <span className="text-multicolor">Certificates</span>
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Continuous learning is the key to growth. Here are some of my certifications that showcase my skills and dedication.
            </p>

            {/* Stat Counter Badges matching reference */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Badge 1: Certificates Count */}
              <div className="flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl bg-[#0c1021] border border-purple-500/20 shadow-md">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-cyan-300">{certs.length}</div>
                  <div className="text-[10px] text-slate-400 font-medium">Verified Credentials</div>
                </div>
              </div>

              {/* Badge 2: Courses */}
              <div className="flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl bg-[#0c1021] border border-purple-500/20 shadow-md">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">6+</div>
                  <div className="text-[10px] text-slate-400 font-medium">Courses & Hackathons</div>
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
              <div className="absolute bottom-6 w-64 h-24 rounded-full bg-gradient-to-tr from-cyan-500/30 via-purple-600/30 to-pink-500/25 blur-xl pointer-events-none animate-pulse" />
              
              {/* Rotating Neon Dashed Halo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-2 w-60 h-14 rounded-[100%] border border-dashed border-cyan-400/30 pointer-events-none"
              />

              {/* Podium Base */}
              <div className="absolute bottom-4 w-56 h-10 rounded-[100%] bg-[#0f152d] border-2 border-cyan-400/50 shadow-[0_0_35px_rgba(6,182,212,0.4)] flex items-center justify-center">
                <div className="w-44 h-6 rounded-[100%] border border-purple-400/40" />
              </div>

              {/* Levitating Floating Holographic Certificate Card */}
              <motion.div
                animate={{ y: [-8, 6, -8] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-60 h-44 rounded-2xl bg-gradient-to-br from-[#121835]/90 via-[#0d1228]/95 to-[#080b18] border-2 border-cyan-400/60 shadow-[0_0_40px_rgba(6,182,212,0.35)] p-3.5 flex flex-col justify-between backdrop-blur-md"
              >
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
                  <span className="text-pink-300 font-bold">2025</span>
                </div>
              </motion.div>

              {/* Surrounding Laurel Ribbon Aura */}
              <div className="absolute top-1/2 left-4 w-12 h-24 border-l-2 border-purple-400/40 rounded-l-full blur-[0.5px] pointer-events-none" />
              <div className="absolute top-1/2 right-4 w-12 h-24 border-r-2 border-purple-400/40 rounded-r-full blur-[0.5px] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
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

        {/* Certificates Cards Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, certIdx) => {
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (certIdx % 3) * 0.06 }}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-cyan-400/70 p-4 shadow-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top: Crisp Real Certificate Preview Sheet */}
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
                        <span>View Certificate</span>
                      </span>
                    </div>

                    {/* Verified Ribbon Badge on top right */}
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-emerald-500/90 text-white text-[9px] font-bold tracking-wider uppercase flex items-center space-x-1 shadow-sm">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  </div>

                  {/* Category Icon + Title */}
                  <div className="flex items-start space-x-2.5 mb-2">
                    <div className="mt-0.5 flex-shrink-0">
                      {getCategoryIcon(cert.iconType)}
                    </div>
                    <h3
                      onClick={() => {
                        setActiveCert(cert);
                        setZoomLevel(1);
                      }}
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

                {/* View-Only Action Buttons (NO DOWNLOAD per requirement) */}
                <div className="flex items-center gap-2 pt-2 border-t border-purple-500/10">
                  {/* View Certificate Button (Wide) */}
                  <button
                    onClick={() => {
                      setActiveCert(cert);
                      setZoomLevel(1);
                    }}
                    className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 flex items-center justify-center gap-1.5 transition-all shadow-md shadow-purple-500/20 active:scale-[0.98]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>

                  {/* Verify Link Button */}
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Verify credential online"
                      className="p-2 rounded-xl text-slate-300 bg-[#151a33] hover:bg-purple-950/60 border border-purple-500/30 hover:border-purple-400 flex items-center justify-center transition-all shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full-Screen Certificate View Modal (View-Only, No Download) */}
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
            <div
              className="relative w-full max-w-4xl bg-[#0c1021] border border-purple-500/40 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.3)] overflow-hidden flex flex-col max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/20 bg-[#090c1a]">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
                    Certificate Inspection
                  </span>
                </div>

                {/* Zoom & Close Controls */}
                <div className="flex items-center space-x-2">
                  <div className="flex items-center bg-[#151a33] border border-purple-500/30 rounded-lg p-1 text-slate-300 text-xs">
                    <button
                      onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.15))}
                      className="p-1 hover:text-white"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 font-mono text-[11px] text-purple-300">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      onClick={() => setZoomLevel((z) => Math.min(2.0, z + 0.15))}
                      className="p-1 hover:text-white"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setZoomLevel(1)}
                      className="p-1 hover:text-white border-l border-purple-500/20 ml-1 pl-1.5"
                      title="Reset Zoom"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => setActiveCert(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-purple-500/20 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body: As-Is Certificate View */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
                {/* White Paper Certificate Preview */}
                <div className="w-full bg-white rounded-xl overflow-hidden p-2 sm:p-3 shadow-inner border border-slate-200 flex items-center justify-center min-h-[260px] sm:min-h-[380px]">
                  <CertificatePaper cert={activeCert} zoomLevel={zoomLevel} />
                </div>

                {/* Title & Metadata */}
                <div className="space-y-3 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-extrabold text-white">
                      {activeCert.title}
                    </h3>
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold w-fit">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{activeCert.credentialId || "Verified Credential"}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <div className="flex items-center space-x-1.5">
                      <Building className="w-4 h-4 text-purple-400" />
                      <span>{activeCert.issuer}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-4 h-4 text-purple-400" />
                      <span>{activeCert.formattedDate || activeCert.issueDate}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                    {activeCert.summary}
                  </p>

                  {/* Skills badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeCert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-[#141935] text-[11px] font-mono text-purple-300 border border-purple-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer: View-Only Actions */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-purple-500/20 bg-[#090c1a]">
                <div className="text-xs text-slate-400">
                  Recipient: <span className="text-white font-semibold">Vighnesh Kulkarni</span>
                </div>

                <div className="flex items-center space-x-3">
                  {/* External Verify Link */}
                  {activeCert.verificationUrl && (
                    <a
                      href={activeCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-cyan-300 bg-[#121835] hover:bg-[#1a234d] border border-cyan-400/30 transition-all shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Verify Credential</span>
                    </a>
                  )}

                  {/* Close Button */}
                  <button
                    onClick={() => setActiveCert(null)}
                    className="px-5 py-2.5 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-md shadow-purple-500/25 transition-all"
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

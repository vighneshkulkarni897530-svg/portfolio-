"use client";

import React, { useState, useEffect } from "react";
import { certificationsData, CertificationItem } from "@/data/certifications";
import {
  Award,
  ExternalLink,
  Calendar,
  ShieldCheck,
  X,
  Eye,
  FileText,
  Lock,
  Sparkles
} from "lucide-react";

export function Certifications() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [activeViewMode, setActiveViewMode] = useState<"preview" | "pdf">("preview");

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

  const isPdf = (filename: string) => {
    return filename.toLowerCase().endsWith(".pdf");
  };

  const getFileUrl = (filename: string) => {
    if (filename.startsWith("/") || filename.startsWith("http")) return filename;
    return `/certificates/${filename}`;
  };

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Professional Certifications
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Verified course completions and industry credentials showcasing core programming, AI foundations, and system design expertise.
          </p>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/60 light:bg-slate-100 border border-white/5 text-[11px] text-slate-400">
            <Lock className="w-3 h-3 text-blue-400" />
            <span>Protected View &bull; Verified Credential Documents</span>
          </div>
        </div>

        {/* Certifications Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {certificationsData.map((cert) => {
            const certUrl = getFileUrl(cert.certificateFile);
            const certIsPdf = isPdf(cert.certificateFile);

            return (
              <div
                key={cert.id}
                className="group flex flex-col justify-between rounded-3xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 sm:p-7 shadow-xl transition-all duration-300 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 overflow-hidden"
              >
                <div>
                  {/* Certificate Document Thumbnail Preview (Protected View Only) */}
                  <div
                    onClick={() => {
                      setActiveCert(cert);
                      setActiveViewMode(certIsPdf ? "pdf" : "preview");
                    }}
                    className="relative w-full h-48 sm:h-52 rounded-2xl bg-slate-950 border border-white/10 overflow-hidden mb-5 cursor-pointer group/thumb select-none"
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    {!certIsPdf ? (
                      <div className="relative w-full h-full flex items-center justify-center p-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={certUrl}
                          alt={cert.title}
                          className="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover/thumb:scale-105 pointer-events-none"
                          draggable={false}
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 to-slate-950 space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white uppercase tracking-wider">
                            Verified Credential Document
                          </span>
                          <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                            {cert.title}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-blue-600/40 backdrop-blur-[2px] opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center space-x-2 text-white font-semibold text-xs">
                      <Eye className="w-4 h-4" />
                      <span>View Certificate</span>
                    </div>

                    {/* Corner badge */}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900/90 text-emerald-400 border border-emerald-500/30 shadow-md">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        <span>Verified</span>
                      </span>
                    </div>
                  </div>

                  {/* Issuer & Date */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-blue-400 uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-slate-500 flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{cert.issueDate}</span>
                    </span>
                  </div>

                  {/* Course Name */}
                  <h3 className="text-lg sm:text-xl font-bold text-white light:text-slate-900 group-hover:text-blue-400 transition-colors mb-2">
                    {cert.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed mb-4 line-clamp-2">
                    {cert.summary}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-900 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-white/5 light:border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions Footer - View Only & Verify (No download) */}
                <div className="pt-4 border-t border-white/10 light:border-slate-200 flex items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      setActiveCert(cert);
                      setActiveViewMode(certIsPdf ? "pdf" : "preview");
                    }}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/20 transition-all hover:scale-105"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 light:text-slate-700 bg-slate-900/80 light:bg-slate-100 hover:bg-slate-800 border border-white/10 light:border-slate-300 transition-all"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certificate Inspection & Full-Screen Modal (Protected Viewer) */}
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in">
            <div className="fixed inset-0" onClick={() => setActiveCert(null)} />
            <div className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-[#0d121f] light:bg-white border border-white/15 light:border-slate-300 shadow-2xl flex flex-col z-10 overflow-hidden">
              {/* Modal Top Bar */}
              <div className="p-4 sm:p-5 border-b border-white/10 light:border-slate-200 flex items-center justify-between gap-4 bg-slate-950/40">
                <div className="flex items-center space-x-3 pr-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white light:text-slate-900 line-clamp-1">
                      {activeCert.title}
                    </h3>
                    <p className="text-xs text-blue-400">
                      {activeCert.issuer} &bull; Credential ID: {activeCert.credentialId || "VERIFIED"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-slate-900 text-slate-400 border border-white/10">
                    <Lock className="w-3 h-3 text-blue-400" />
                    <span>View Only</span>
                  </span>

                  <button
                    onClick={() => setActiveCert(null)}
                    aria-label="Close modal"
                    className="p-2 rounded-xl bg-slate-800 light:bg-slate-100 text-slate-300 light:text-slate-600 hover:text-white hover:bg-slate-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Viewer Body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                {/* Switcher if companion PDF exists */}
                {activeCert.pdfFile && (
                  <div className="flex items-center justify-center space-x-2 pb-2">
                    <button
                      onClick={() => setActiveViewMode("preview")}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-colors ${
                        activeViewMode === "preview"
                          ? "bg-blue-600 text-white"
                          : "bg-slate-900 text-slate-400 hover:text-white"
                      }`}
                    >
                      Certificate View
                    </button>
                    <button
                      onClick={() => setActiveViewMode("pdf")}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-colors ${
                        activeViewMode === "pdf"
                          ? "bg-blue-600 text-white"
                          : "bg-slate-900 text-slate-400 hover:text-white"
                      }`}
                    >
                      Official Document Reader
                    </button>
                  </div>
                )}

                {/* Main View Area (Protected from Right-Click & Drag) */}
                <div
                  className="rounded-2xl bg-slate-950 border border-white/10 overflow-hidden flex items-center justify-center min-h-[300px] sm:min-h-[460px] select-none"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  {activeViewMode === "pdf" || isPdf(activeCert.certificateFile) ? (
                    <iframe
                      src={`${getFileUrl(activeCert.pdfFile || activeCert.certificateFile)}#toolbar=0&navpanes=0`}
                      className="w-full h-[460px] sm:h-[520px] border-0"
                      title={activeCert.title}
                    />
                  ) : (
                    <div className="p-3 w-full flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getFileUrl(activeCert.certificateFile)}
                        alt={activeCert.title}
                        className="max-h-[480px] w-auto max-w-full object-contain rounded-xl shadow-2xl pointer-events-none"
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                      />
                    </div>
                  )}
                </div>

                {/* Protected View Status */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Official Verified Document &bull; Protected Interactive View</span>
                  </div>
                  <span className="text-[11px] text-slate-500 hidden sm:inline">
                    Vighnesh Kulkarni Portfolio
                  </span>
                </div>
              </div>

              {/* Modal Footer Actions - No Download Button */}
              <div className="p-4 border-t border-white/10 light:border-slate-200 flex items-center justify-between gap-3 bg-slate-950/40">
                <button
                  onClick={() => setActiveCert(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Close Viewer
                </button>

                <a
                  href={activeCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/25 transition-all"
                >
                  <span>Verify with Issuer</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

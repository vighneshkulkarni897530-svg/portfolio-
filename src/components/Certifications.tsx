"use client";

import React, { useState, useEffect } from "react";
import { certificationsData, CertificationItem } from "@/data/certifications";
import {
  Download,
  Maximize2,
  ExternalLink,
  X,
  Award,
  ShieldCheck,
  FileText,
  Lock,
  ZoomIn,
  ZoomOut,
  RotateCw
} from "lucide-react";

// Robust certificate sheet preview component
function CertificateSheetPreview({
  cert,
  onClick
}: {
  cert: CertificationItem;
  onClick: () => void;
}) {
  const [hasError, setHasError] = useState(false);
  const certUrl = cert.certificateFile.startsWith("/") || cert.certificateFile.startsWith("http")
    ? cert.certificateFile
    : `/certificates/${cert.certificateFile}`;

  return (
    <div
      onClick={onClick}
      className="w-full aspect-[4/3] bg-white rounded-xl overflow-hidden p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.35)] cursor-pointer relative group/preview flex items-center justify-center select-none"
    >
      {!hasError ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={certUrl}
          alt={cert.title}
          className="w-full h-full object-contain pointer-events-none transition-transform duration-300 group-hover/preview:scale-[1.02]"
          loading="lazy"
          draggable={false}
          onError={() => setHasError(true)}
        />
      ) : (
        // High-fidelity fallback white paper certificate
        <div className="w-full h-full bg-white p-4 border border-slate-200 rounded-lg flex flex-col justify-between text-slate-800">
          <div className="flex justify-between items-start border-b border-slate-200 pb-2">
            <div className="flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-purple-600" />
              <span className="text-[10px] font-bold text-slate-900 tracking-wider uppercase">
                {cert.issuer}
              </span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 font-semibold font-mono">
              VERIFIED
            </span>
          </div>

          <div className="py-2 text-center">
            <p className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold">
              Certificate of Completion
            </p>
            <h4 className="text-xs font-extrabold text-slate-900 leading-tight mt-1 line-clamp-2">
              {cert.title}
            </h4>
            <p className="text-[10px] text-slate-500 mt-1 font-medium">
              Vighnesh Kulkarni
            </p>
          </div>

          <div className="flex justify-between items-center text-[9px] text-slate-500 border-t border-slate-200 pt-1.5">
            <span>{cert.formattedDate || cert.issueDate}</span>
            <span className="font-mono text-purple-700 font-semibold">Verified Credential</span>
          </div>
        </div>
      )}

      {/* Hover overlay hint */}
      <div className="absolute inset-0 bg-purple-950/20 backdrop-blur-[1px] opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
        <span className="px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs font-medium flex items-center gap-1.5 shadow-lg border border-purple-400/40">
          <Maximize2 className="w-3.5 h-3.5 text-purple-400" />
          <span>Click to View</span>
        </span>
      </div>
    </div>
  );
}

export function Certifications() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [viewMode, setViewMode] = useState<"image" | "pdf">("image");
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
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

  const openModal = (cert: CertificationItem) => {
    setActiveCert(cert);
    setViewMode("image");
    setZoomLevel(1);
  };

  const getFileUrl = (filename?: string) => {
    if (!filename) return "";
    if (filename.startsWith("/") || filename.startsWith("http")) return filename;
    return `/certificates/${filename}`;
  };

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#070a12] light:bg-slate-50">
      {/* Matrix code / vertical digital particles ambient background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-25 select-none overflow-hidden">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(rgba(147, 51, 234, 0.15) 1px, transparent 1px), radial-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px)`,
            backgroundSize: "24px 24px, 48px 48px",
            backgroundPosition: "0 0, 12px 12px"
          }}
        />
        <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[#070a12] via-transparent to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#070a12] via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header matching user screenshot */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white light:text-slate-900">
            Certification Achievements
          </h2>
          {/* Glowing horizontal underline bar */}
          <div className="relative w-48 sm:w-64 h-1 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8b5cf6] to-transparent rounded-full shadow-[0_0_15px_#8b5cf6]" />
            <div className="absolute inset-x-6 -top-0.5 bottom-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-sm" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 max-w-xl mx-auto pt-1">
            Verified credentials in Artificial Intelligence, Full-Stack Engineering, Programming, and System Design.
          </p>
        </div>

        {/* 4-Column Responsive Grid matching screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificationsData.map((cert) => {
            const pdfDownloadUrl = getFileUrl(cert.pdfFile || cert.certificateFile);

            return (
              <div
                key={cert.id}
                className="group relative rounded-2xl bg-[#0b0f19] light:bg-white border border-purple-500/30 light:border-purple-200/70 hover:border-purple-400/80 shadow-[0_4px_24px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Diagonal purple/violet aura streak across middle-right */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-40 group-hover:opacity-75 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(ellipse 90% 60% at 85% 65%, rgba(139, 92, 246, 0.35) 0%, rgba(99, 102, 241, 0.15) 45%, transparent 70%)"
                  }}
                />

                {/* Additional angled light beam */}
                <div className="pointer-events-none absolute -right-10 top-1/3 w-40 h-80 bg-gradient-to-bl from-purple-500/20 via-violet-600/10 to-transparent rotate-[35deg] blur-2xl group-hover:scale-110 transition-transform duration-500" />

                {/* Card Upper: White Certificate Preview Paper */}
                <div className="p-3.5 pb-0 relative z-10">
                  <CertificateSheetPreview cert={cert} onClick={() => openModal(cert)} />
                </div>

                {/* Card Lower: Title, Issuer, Buttons, and Date */}
                <div className="p-4 pt-3 flex flex-col flex-1 justify-between relative z-10 space-y-4">
                  <div>
                    {/* Main Title */}
                    <h3
                      onClick={() => openModal(cert)}
                      className="text-base sm:text-lg font-bold text-white light:text-slate-900 group-hover:text-purple-300 light:group-hover:text-purple-700 transition-colors cursor-pointer line-clamp-1"
                      title={cert.title}
                    >
                      {cert.shortTitle || cert.title}
                    </h3>
                    {/* Issuer Subtitle */}
                    <p className="text-xs text-slate-400 light:text-slate-600 mt-0.5 line-clamp-1">
                      {cert.issuerSubtitle || `via ${cert.issuer}`}
                    </p>
                  </div>

                  {/* Stacked Action Buttons */}
                  <div className="space-y-2 pt-1">
                    {/* Download Button */}
                    <a
                      href={pdfDownloadUrl}
                      download
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-200 light:text-slate-800 bg-[#121626] light:bg-slate-100 hover:bg-[#1c1d3b] light:hover:bg-purple-50 border border-purple-500/40 light:border-purple-300 hover:border-purple-400 flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99]"
                    >
                      <Download className="w-3.5 h-3.5 text-purple-400 light:text-purple-600" />
                      <span>Download</span>
                    </a>

                    {/* View Button */}
                    <button
                      onClick={() => openModal(cert)}
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-200 light:text-slate-800 bg-[#121626] light:bg-slate-100 hover:bg-[#1c1d3b] light:hover:bg-purple-50 border border-purple-500/40 light:border-purple-300 hover:border-purple-400 flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99]"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-purple-400 light:text-purple-600" />
                      <span>View</span>
                    </button>
                  </div>

                  {/* Date at Bottom Left */}
                  <div className="pt-2 text-xs text-slate-400 light:text-slate-500 font-sans border-t border-white/5 light:border-slate-200">
                    {cert.formattedDate || cert.issueDate}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certificate Inspection Full-Screen Modal */}
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
            <div className="fixed inset-0" onClick={() => setActiveCert(null)} />
            <div className="relative w-full max-w-4xl max-h-[94vh] rounded-2xl bg-[#0c101c] light:bg-white border border-purple-500/40 light:border-purple-200 shadow-[0_0_50px_rgba(139,92,246,0.3)] flex flex-col z-10 overflow-hidden">
              
              {/* Modal Top Bar */}
              <div className="p-4 border-b border-white/10 light:border-slate-200 flex items-center justify-between gap-4 bg-[#080b14]/70 light:bg-slate-50">
                <div className="flex items-center space-x-3 pr-4">
                  <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white light:text-slate-900 line-clamp-1">
                      {activeCert.title}
                    </h3>
                    <p className="text-xs text-purple-400 light:text-purple-600">
                      {activeCert.issuer} &bull; {activeCert.formattedDate || activeCert.issueDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Zoom controls for Image view */}
                  {viewMode === "image" && (
                    <div className="hidden sm:flex items-center space-x-1 bg-slate-900 light:bg-slate-100 p-1 rounded-lg border border-white/10">
                      <button
                        onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.2))}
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
                  )}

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
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#090d18] light:bg-slate-100/50">
                {/* Switcher if companion PDF exists */}
                {activeCert.pdfFile && (
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={() => setViewMode("image")}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        viewMode === "image"
                          ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                          : "bg-slate-900 light:bg-white text-slate-400 hover:text-white border border-white/10"
                      }`}
                    >
                      Certificate View
                    </button>
                    <button
                      onClick={() => setViewMode("pdf")}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        viewMode === "pdf"
                          ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                          : "bg-slate-900 light:bg-white text-slate-400 hover:text-white border border-white/10"
                      }`}
                    >
                      PDF Document Reader
                    </button>
                  </div>
                )}

                {/* Main View Area */}
                <div className="rounded-xl bg-white border border-purple-500/20 overflow-hidden flex items-center justify-center min-h-[340px] sm:min-h-[480px] p-2 sm:p-4 shadow-inner relative">
                  {viewMode === "pdf" && activeCert.pdfFile ? (
                    <iframe
                      src={`${getFileUrl(activeCert.pdfFile)}#toolbar=1&navpanes=0`}
                      className="w-full h-[480px] sm:h-[560px] border-0 rounded-lg"
                      title={activeCert.title}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center overflow-auto max-h-[560px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getFileUrl(activeCert.certificateFile)}
                        alt={activeCert.title}
                        style={{ transform: `scale(${zoomLevel})` }}
                        className="max-h-[520px] w-auto max-w-full object-contain rounded-md shadow-lg transition-transform duration-200"
                        draggable={false}
                      />
                    </div>
                  )}
                </div>

                {/* Details Footer inside Modal */}
                <div className="p-3.5 rounded-xl bg-[#0c101c] light:bg-white border border-white/10 light:border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300 light:text-slate-700">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>
                      Credential ID:{" "}
                      <span className="font-mono text-purple-400 light:text-purple-600">
                        {activeCert.credentialId || "VERIFIED-2026"}
                      </span>
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Recipient: <strong className="text-white light:text-slate-900">Vighnesh Kulkarni</strong>
                  </div>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="p-4 border-t border-white/10 light:border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#080b14]/70 light:bg-slate-50">
                <a
                  href={getFileUrl(activeCert.pdfFile || activeCert.certificateFile)}
                  download
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 shadow-md shadow-purple-600/30 transition-all hover:scale-[1.02]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Document</span>
                </a>

                <div className="flex items-center space-x-2">
                  <a
                    href={activeCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 light:text-slate-700 bg-slate-800 light:bg-slate-200 hover:bg-slate-700 transition-all"
                  >
                    <span>Verify with Issuer</span>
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

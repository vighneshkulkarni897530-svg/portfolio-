"use client";

import React, { useState } from "react";
import { certificationsData, CertificationItem } from "@/data/certifications";
import {
  Award,
  ExternalLink,
  Calendar,
  CheckCircle,
  ShieldCheck,
  X,
  FileCheck2,
  Sparkles
} from "lucide-react";

export function Certifications() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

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
        </div>

        {/* Certifications Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="group flex flex-col justify-between rounded-3xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
            >
              <div>
                {/* Header with Issuer & Verification Badge */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-violet-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6" />
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                      <ShieldCheck className="w-3 h-3 mr-1" />
                      <span>Verified</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 mt-1">
                      {cert.issueDate}
                    </span>
                  </div>
                </div>

                {/* Course Name & Issuer */}
                <div className="space-y-1 mb-3">
                  <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    {cert.issuer}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white light:text-slate-900 group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h3>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed mb-6">
                  {cert.summary}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-white/5 light:border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-white/10 light:border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => setActiveCert(cert)}
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-300 light:text-slate-700 hover:text-white light:hover:text-blue-600 transition-colors"
                >
                  <FileCheck2 className="w-4 h-4 text-blue-400" />
                  <span>View Details</span>
                </button>

                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm shadow-blue-500/20 transition-all hover:scale-105"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Modal */}
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in">
            <div className="fixed inset-0" onClick={() => setActiveCert(null)} />
            <div className="relative w-full max-w-lg rounded-3xl bg-[#0d121f] light:bg-white border border-white/15 light:border-slate-300 shadow-2xl p-6 sm:p-8 z-10">
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 light:bg-slate-100 text-slate-300 light:text-slate-600 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-blue-400 font-semibold uppercase">
                    {activeCert.issuer}
                  </span>
                  <h3 className="text-lg font-bold text-white light:text-slate-900">
                    {activeCert.title}
                  </h3>
                </div>
              </div>

              {/* Certificate Decorative Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-blue-500/20 text-center space-y-3 my-4">
                <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto" />
                <p className="text-xs font-mono text-slate-400">
                  Credential ID: {activeCert.credentialId || "VERIFIED-RECORD"}
                </p>
                <p className="text-sm font-semibold text-white">
                  Issued to Vighnesh Kulkarni
                </p>
                <p className="text-xs text-slate-400">
                  Completion Year: {activeCert.issueDate}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed mb-6">
                {activeCert.summary}
              </p>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/10 light:border-slate-200">
                <button
                  onClick={() => setActiveCert(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Close
                </button>
                <a
                  href={activeCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500"
                >
                  <span>Open Verification Link</span>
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

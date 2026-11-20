"use client";

import React, { useState, useEffect } from "react";
import { FileText, Upload, Check, ExternalLink, Download, Loader2, Sparkles, CheckCircle2 } from "lucide-react";

interface ResumeItem {
  id: string;
  filename: string;
  url: string;
  fileSize?: number | null;
  active: boolean;
  uploadedAt: string;
}

export default function AdminResumePage() {
  const [resumes, setResumes] = useState<ResumeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [activeResumeUrl, setActiveResumeUrl] = useState("/resume.pdf");

  const loadResumes = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/resume");
      const data = await res.json();
      if (Array.isArray(data)) {
        setResumes(data);
        const active = data.find((r) => r.active);
        if (active) setActiveResumeUrl(active.url);
      }
    } catch (err) {
      console.error("Failed to load resumes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const handleUploadResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a valid PDF document.");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "resume");

    try {
      // 1. Upload file
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error || "Upload failed");

      // 2. Register in database as active resume
      const dbRes = await fetch("/api/admin/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: file.name,
          url: uploadData.url,
          fileSize: file.size,
          active: true,
        }),
      });

      if (!dbRes.ok) throw new Error("Failed to save resume record");

      setActiveResumeUrl(uploadData.url);
      await loadResumes();
      alert("Resume successfully uploaded and marked active!");
    } catch (err) {
      alert("Upload error: " + (err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const handleSetActive = async (id: string) => {
    try {
      const res = await fetch("/api/admin/resume", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, active: true }),
      });
      if (!res.ok) throw new Error("Failed to set active resume");
      await loadResumes();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/20">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <FileText className="w-6 h-6 text-purple-400" />
            <span>Resume Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Upload new PDF resumes, preview in browser, and instantly sync public download links.
          </p>
        </div>

        <label className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-purple-600/30 transition-all cursor-pointer self-start sm:self-auto">
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Uploading PDF...</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>Upload New PDF Resume</span>
            </>
          )}
          <input
            type="file"
            accept="application/pdf"
            disabled={uploading}
            className="hidden"
            onChange={handleUploadResume}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Uploaded Resumes List */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Uploaded Versions</span>
          </h3>

          {loading ? (
            <div className="p-8 text-center text-xs text-slate-400 font-mono">
              Loading resume history...
            </div>
          ) : resumes.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#0c1021] border border-purple-500/20 text-center space-y-2">
              <FileText className="w-8 h-8 mx-auto text-slate-600" />
              <p className="text-xs text-slate-300">Using standard default resume: /resume.pdf</p>
            </div>
          ) : (
            <div className="space-y-3">
              {resumes.map((r) => (
                <div
                  key={r.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    r.active
                      ? "bg-purple-950/30 border-purple-500/60 shadow-lg shadow-purple-950/20"
                      : "bg-[#0c1021]/80 border-purple-500/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-2.5">
                      <FileText className={`w-5 h-5 ${r.active ? "text-purple-400" : "text-slate-400"}`} />
                      <div>
                        <p className="text-xs font-bold text-white truncate max-w-[200px]">
                          {r.filename}
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono">
                          {r.fileSize ? `${(r.fileSize / 1024).toFixed(1)} KB` : "Standard PDF"}
                        </p>
                      </div>
                    </div>

                    {r.active ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30 flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSetActive(r.id)}
                        className="px-2.5 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white text-[10px] font-bold transition-all cursor-pointer"
                      >
                        Set Active
                      </button>
                    )}
                  </div>

                  <div className="flex items-center space-x-3 pt-3 mt-3 border-t border-purple-500/10 text-xs">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-300 hover:text-white flex items-center space-x-1 font-semibold"
                    >
                      <span>Open Tab</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={r.url}
                      download
                      className="text-slate-400 hover:text-white flex items-center space-x-1 font-semibold"
                    >
                      <span>Download</span>
                      <Download className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Live Embedded PDF Viewer */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#0c1021] border border-purple-500/30 overflow-hidden shadow-2xl flex flex-col h-[700px]">
            <div className="p-4 bg-[#070913] border-b border-purple-500/20 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                <span className="text-xs font-mono font-bold text-slate-300">
                  Active Resume Live Document Preview
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={activeResumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 text-xs font-semibold flex items-center space-x-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Popout</span>
                </a>
                <a
                  href={activeResumeUrl}
                  download
                  className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-1"
                >
                  <Download className="w-3 h-3" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            <div className="flex-1 bg-[#1a1e36]">
              <iframe
                src={`${activeResumeUrl}#toolbar=0`}
                className="w-full h-full border-0"
                title="Active Resume Preview"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

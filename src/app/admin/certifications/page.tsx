"use client";

import React, { useState, useEffect } from "react";
import { Award, Plus, Trash2, ExternalLink, Upload, Loader2, Sparkles, X, Check } from "lucide-react";

interface CertItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string | null;
  verifyUrl?: string | null;
  imageUrl?: string | null;
  pdfUrl?: string | null;
  skills: string[];
}

export default function AdminCertificationsPage() {
  const [certs, setCerts] = useState<CertItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [issueDate, setIssueDate] = useState("2024");
  const [credentialId, setCredentialId] = useState("");
  const [verifyUrl, setVerifyUrl] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadCerts = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/certifications");
      const data = await res.json();
      setCerts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load certificates:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCerts();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "certificates");

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setFileUrl(data.url);
    } catch (err) {
      alert("File upload failed: " + (err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const skills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const isPdf = fileUrl.endsWith(".pdf");

    try {
      const res = await fetch("/api/admin/certifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          issuer,
          issueDate,
          credentialId: credentialId || null,
          verifyUrl: verifyUrl || null,
          imageUrl: isPdf ? null : fileUrl || null,
          pdfUrl: isPdf ? fileUrl : null,
          skills,
          order: certs.length + 1,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create certification");
      }

      setIsModalOpen(false);
      setTitle("");
      setIssuer("");
      setFileUrl("");
      await loadCerts();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, certTitle: string) => {
    if (!confirm(`Delete certification: "${certTitle}"?`)) return;

    try {
      const res = await fetch(`/api/admin/certifications/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      await loadCerts();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/20">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <Award className="w-6 h-6 text-amber-400" />
            <span>Certifications Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Upload verified certificates, credentials, and accreditation documents for display on the portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-purple-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Certificate</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          Loading certificates...
        </div>
      ) : certs.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#0c1021] border border-purple-500/20 space-y-2">
          <Award className="w-8 h-8 mx-auto text-slate-600" />
          <p className="text-sm font-bold text-white">No certificates stored.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl bg-[#0c1021]/90 border border-purple-500/30 p-5 flex flex-col justify-between shadow-lg hover:border-purple-500/60 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold font-mono">
                    {c.issuer}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{c.issueDate}</span>
                </div>

                <h3 className="font-extrabold text-base text-white">{c.title}</h3>

                {c.credentialId && (
                  <p className="text-[11px] font-mono text-slate-400">ID: {c.credentialId}</p>
                )}

                <div className="flex flex-wrap gap-1">
                  {c.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded bg-[#070913] text-[10px] font-mono text-slate-300 border border-purple-500/20"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-purple-500/20">
                <div className="flex items-center space-x-2">
                  {(c.imageUrl || c.pdfUrl) && (
                    <a
                      href={c.imageUrl || c.pdfUrl || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-purple-300 hover:text-white flex items-center space-x-1"
                    >
                      <span>View File</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(c.id, c.title)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#0c1021] border border-purple-500/40 rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Upload New Certificate</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Certificate Name *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Java Programming Masterclass"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Issuing Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    placeholder="e.g. Infosys Springboard"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Issue Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    placeholder="e.g. Oct 2024"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Credential ID (optional)
                </label>
                <input
                  type="text"
                  value={credentialId}
                  onChange={(e) => setCredentialId(e.target.value)}
                  placeholder="e.g. INF-JAV-9021"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Certificate Document / Image (PDF or PNG/JPG)
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={fileUrl}
                    onChange={(e) => setFileUrl(e.target.value)}
                    placeholder="/certificates/... or uploaded link"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
                  />
                  <label className="px-3 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 text-purple-300 text-xs font-semibold cursor-pointer flex items-center space-x-1">
                    {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>Upload</span>
                    <input type="file" accept="image/*,.pdf" className="hidden" onChange={handleFileUpload} />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Skills Covered (comma separated)
                </label>
                <input
                  type="text"
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  placeholder="Java, OOP, Multithreading"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-purple-500/20">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#070913] text-slate-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  {submitting ? "Saving..." : "Save Certificate"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

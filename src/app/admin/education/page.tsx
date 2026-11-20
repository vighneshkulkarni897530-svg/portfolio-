"use client";

import React, { useState, useEffect } from "react";
import { GraduationCap, Plus, Trash2, Edit, Sparkles, X, Check } from "lucide-react";

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score?: string | null;
  coursework: string[];
  highlights: string[];
}

export default function AdminEducationPage() {
  const [items, setItems] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [degree, setDegree] = useState("");
  const [institution, setInstitution] = useState("");
  const [location, setLocation] = useState("");
  const [period, setPeriod] = useState("");
  const [score, setScore] = useState("");
  const [courseworkInput, setCourseworkInput] = useState("");
  const [highlightsInput, setHighlightsInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/education");
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load education:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setDegree("");
    setInstitution("");
    setLocation("Maharashtra, India");
    setPeriod("2022 - 2026");
    setScore("Pursuing");
    setCourseworkInput("Data Structures, OOP, DBMS");
    setHighlightsInput("Computer Engineering specialization");
    setIsModalOpen(true);
  };

  const openEdit = (item: EducationItem) => {
    setEditingId(item.id);
    setDegree(item.degree);
    setInstitution(item.institution);
    setLocation(item.location);
    setPeriod(item.period);
    setScore(item.score || "");
    setCourseworkInput(item.coursework.join(", "));
    setHighlightsInput(item.highlights.join(";\n"));
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const coursework = courseworkInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const highlights = highlightsInput
      .split(";\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      degree,
      institution,
      location,
      period,
      score: score || null,
      coursework,
      highlights,
      order: items.length + 1,
    };

    try {
      const url = editingId ? `/api/admin/education/${editingId}` : "/api/admin/education";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to save education entry");

      setIsModalOpen(false);
      await loadData();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, degreeTitle: string) => {
    if (!confirm(`Delete education record: "${degreeTitle}"?`)) return;

    try {
      const res = await fetch(`/api/admin/education/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      await loadData();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/20">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <GraduationCap className="w-6 h-6 text-indigo-400" />
            <span>Education & Degrees</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Academic timeline, engineering curriculum, college affiliations, and score records.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-purple-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Education</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          Loading education timeline...
        </div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#0c1021] border border-purple-500/20">
          <p className="text-sm font-bold text-white">No education items found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#0c1021]/90 border border-purple-500/30 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:border-purple-500/60 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold">
                    {item.period}
                  </span>
                  {item.score && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      {item.score}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white">{item.degree}</h3>
                <p className="text-xs font-medium text-purple-400">{item.institution}</p>
                <p className="text-[11px] text-slate-400">{item.location}</p>

                <div className="pt-2 flex flex-wrap gap-1">
                  {item.coursework.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-0.5 rounded bg-[#070913] text-[10px] font-mono text-slate-300 border border-purple-500/20"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2 self-end sm:self-start">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="p-2 text-indigo-300 hover:text-white"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.degree)}
                  className="p-2 text-slate-500 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#0c1021] border border-purple-500/40 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
              <h2 className="text-base font-bold text-white">
                {editingId ? "Edit Education" : "Add Education Record"}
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
                <label className="block text-xs font-semibold text-slate-300 mb-1">Degree Title *</label>
                <input
                  type="text"
                  required
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="e.g. Bachelor of Technology (B.Tech)"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Institution *</label>
                <input
                  type="text"
                  required
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="e.g. Dr. D. Y. Patil College of Engineering and Innovation"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Period</label>
                  <input
                    type="text"
                    required
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="2022 - 2026"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Pune, India"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Score / Status</label>
                  <input
                    type="text"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    placeholder="Distinction"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Key Coursework (comma separated)
                </label>
                <input
                  type="text"
                  value={courseworkInput}
                  onChange={(e) => setCourseworkInput(e.target.value)}
                  placeholder="Data Structures, DBMS, Operating Systems"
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
                  {submitting ? "Saving..." : "Save Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

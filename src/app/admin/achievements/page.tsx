"use client";

import React, { useState, useEffect } from "react";
import { Trophy, Plus, Trash2, Edit, X, Check, Loader2 } from "lucide-react";

interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  rank?: string | null;
  description: string;
  badge?: string | null;
}

export default function AdminAchievementsPage() {
  const [items, setItems] = useState<AchievementItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [date, setDate] = useState("2024");
  const [rank, setRank] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/achievements");
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load achievements:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setTitle("");
    setOrganization("");
    setDate("2024");
    setRank("");
    setDescription("");
    setIsModalOpen(true);
  };

  const openEdit = (item: AchievementItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setOrganization(item.organization);
    setDate(item.date);
    setRank(item.rank || "");
    setDescription(item.description);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      title,
      organization,
      date,
      rank: rank || null,
      description,
      order: items.length + 1,
    };

    try {
      const url = editingId ? `/api/admin/achievements/${editingId}` : "/api/admin/achievements";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to save achievement");

      setIsModalOpen(false);
      await loadData();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, achTitle: string) => {
    if (!confirm(`Delete achievement: "${achTitle}"?`)) return;

    try {
      const res = await fetch(`/api/admin/achievements/${id}`, { method: "DELETE" });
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
            <Trophy className="w-6 h-6 text-amber-400" />
            <span>Honors & Achievements</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Hackathons, competitive programming milestones, and technical contest awards.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-purple-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Achievement</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          Loading achievements...
        </div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#0c1021] border border-purple-500/20">
          <p className="text-sm font-bold text-white">No achievements listed yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-[#0c1021]/90 border border-purple-500/30 flex flex-col justify-between hover:border-purple-500/60 transition-all shadow-lg"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold">
                    {item.organization}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{item.date}</span>
                </div>

                <h3 className="text-base font-bold text-white">{item.title}</h3>

                {item.rank && (
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {item.rank}
                  </span>
                )}

                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-4 mt-3 border-t border-purple-500/15">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="p-1.5 text-indigo-300 hover:text-white"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.title)}
                  className="p-1.5 text-slate-500 hover:text-red-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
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
                {editingId ? "Edit Achievement" : "Add Honor & Achievement"}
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
                <label className="block text-xs font-semibold text-slate-300 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Smart India Hackathon Contender"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Ministry of Education"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Date</label>
                  <input
                    type="text"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="2024"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Rank / Recognition
                </label>
                <input
                  type="text"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  placeholder="e.g. Top 5 Finalist, Gold Badge"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the contest or milestone..."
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
                  {submitting ? "Saving..." : "Save Achievement"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

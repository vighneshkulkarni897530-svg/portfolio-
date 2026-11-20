"use client";

import React, { useState, useEffect } from "react";
import { Cpu, Plus, Trash2, Check, X, Loader2, Sparkles, Star } from "lucide-react";

interface SkillItem {
  id: string;
  name: string;
  proficiency: number | null;
  icon?: string | null;
  featured: boolean;
  order: number;
}

interface SkillCategoryItem {
  id: string;
  name: string;
  icon?: string | null;
  order: number;
  skills: SkillItem[];
}

export default function AdminSkillsPage() {
  const [categories, setCategories] = useState<SkillCategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Add Skill Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [skillName, setSkillName] = useState("");
  const [selectedCatId, setSelectedCatId] = useState("");
  const [proficiency, setProficiency] = useState(85);
  const [featured, setFeatured] = useState(false);
  const [order, setOrder] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Add Category Modal
  const [newCatName, setNewCatName] = useState("");
  const [addingCat, setAddingCat] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/skills");
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
      if (Array.isArray(data) && data.length > 0 && !selectedCatId) {
        setSelectedCatId(data[0].id);
      }
    } catch (err) {
      console.error("Failed to load skills:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: skillName,
          categoryId: selectedCatId,
          proficiency: Number(proficiency),
          featured,
          order: Number(order),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create skill");
      }

      setSkillName("");
      setIsModalOpen(false);
      await loadData();
    } catch (err) {
      alert("Error adding skill: " + (err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newCatName.trim(),
          order: categories.length + 1,
        }),
      });

      if (!res.ok) throw new Error("Failed to add category");

      setNewCatName("");
      setAddingCat(false);
      await loadData();
    } catch (err) {
      alert("Error adding category: " + (err as Error).message);
    }
  };

  const handleDeleteSkill = async (skillId: string, skillName: string) => {
    if (!confirm(`Delete skill: "${skillName}"?`)) return;

    try {
      const res = await fetch(`/api/admin/skills/${skillId}`, { method: "DELETE" });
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
            <Cpu className="w-6 h-6 text-cyan-400" />
            <span>Skills Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Maintain technical competencies, proficiency levels, categories, and homepage highlights.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setAddingCat(true)}
            className="px-3.5 py-2 rounded-xl bg-[#0c1021] hover:bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-bold transition-all cursor-pointer"
          >
            + Category
          </button>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </div>
      </div>

      {/* Add Category Inline Box */}
      {addingCat && (
        <form
          onSubmit={handleAddCategory}
          className="p-4 rounded-2xl bg-[#0c1021] border border-purple-500/40 flex items-center space-x-3"
        >
          <input
            type="text"
            required
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="New Category Name (e.g. Cloud & Systems)"
            className="flex-1 px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold"
          >
            Save Category
          </button>
          <button
            type="button"
            onClick={() => setAddingCat(false)}
            className="text-slate-400 hover:text-white text-xs"
          >
            Cancel
          </button>
        </form>
      )}

      {/* Skill Categories Matrix */}
      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          Loading skills from database...
        </div>
      ) : categories.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#0c1021] border border-purple-500/20">
          <p className="text-sm font-bold text-white">No skills or categories configured.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id || cat.name}
              className="rounded-2xl bg-[#0c1021]/90 border border-purple-500/30 p-5 space-y-4 shadow-lg"
            >
              <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
                <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>{cat.name}</span>
                </h3>
                <span className="text-[10px] font-mono text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-full">
                  {cat.skills?.length || 0} skills
                </span>
              </div>

              <div className="space-y-2">
                {cat.skills && cat.skills.length > 0 ? (
                  cat.skills.map((skill) => (
                    <div
                      key={skill.id || skill.name}
                      className="p-2.5 rounded-xl bg-[#070913] border border-purple-500/15 flex items-center justify-between hover:border-purple-500/40 transition-colors"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold text-slate-200">{skill.name}</span>
                        {skill.featured && (
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        )}
                      </div>

                      <div className="flex items-center space-x-3">
                        {skill.proficiency && (
                          <span className="text-[10px] font-mono text-purple-400 font-bold">
                            {skill.proficiency}%
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteSkill(skill.id, skill.name)}
                          className="text-slate-500 hover:text-red-400 transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[11px] text-slate-500 py-2">No skills in this category yet.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Skill Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#0c1021] border border-purple-500/40 rounded-3xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Add Skill</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSkill} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Category *
                </label>
                <select
                  required
                  value={selectedCatId}
                  onChange={(e) => setSelectedCatId(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  placeholder="e.g. Next.js, Docker, Java"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Proficiency Indicator</span>
                  <span className="font-mono text-purple-400">{proficiency}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={proficiency}
                  onChange={(e) => setProficiency(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="featured-skill"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded bg-[#070913] border-purple-500/30 text-purple-600"
                />
                <label htmlFor="featured-skill" className="text-xs font-semibold text-white">
                  Feature in Hero / Highlights
                </label>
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
                  {submitting ? "Saving..." : "Save Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

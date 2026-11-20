"use client";

import React, { useState, useEffect } from "react";
import {
  FolderGit2,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Github,
  Star,
  Search,
  Check,
  X,
  Upload,
  Loader2,
  Sparkles,
} from "lucide-react";

interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string | null;
  description: string;
  longDescription?: string | null;
  category: string;
  status: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured: boolean;
  order: number;
  tags: string[];
  images?: Array<{ url: string; caption?: string | null; isThumbnail: boolean }>;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [category, setCategory] = useState("Full-Stack");
  const [status, setStatus] = useState("Completed");
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [featured, setFeatured] = useState(false);
  const [order, setOrder] = useState(0);
  const [tagsInput, setTagsInput] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("/images/placeholder.svg");

  const loadProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/projects");
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setSubtitle("");
    setDescription("");
    setLongDescription("");
    setCategory("Full-Stack");
    setStatus("Completed");
    setLiveUrl("");
    setGithubUrl("");
    setFeatured(false);
    setOrder(projects.length + 1);
    setTagsInput("React, Next.js, TypeScript, Tailwind CSS");
    setThumbnailUrl("/images/placeholder.svg");
    setIsModalOpen(true);
  };

  const openEditModal = (proj: ProjectItem) => {
    setEditingId(proj.id);
    setTitle(proj.title);
    setSlug(proj.slug);
    setSubtitle(proj.subtitle || "");
    setDescription(proj.description);
    setLongDescription(proj.longDescription || "");
    setCategory(proj.category);
    setStatus(proj.status);
    setLiveUrl(proj.liveUrl || "");
    setGithubUrl(proj.githubUrl || "");
    setFeatured(proj.featured);
    setOrder(proj.order);
    setTagsInput(proj.tags.join(", "));
    const thumb = proj.images?.find((img) => img.isThumbnail)?.url || proj.images?.[0]?.url || "/images/placeholder.svg";
    setThumbnailUrl(thumb);
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "projects");

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setThumbnailUrl(data.url);
    } catch (err) {
      alert("Image upload failed: " + (err as Error).message);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      subtitle: subtitle || null,
      description,
      longDescription: longDescription || null,
      category,
      status,
      liveUrl: liveUrl || null,
      githubUrl: githubUrl || null,
      featured,
      order: Number(order),
      tags,
      images: thumbnailUrl
        ? [{ url: thumbnailUrl, caption: title, isThumbnail: true, order: 0 }]
        : [],
    };

    try {
      const url = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to save project");
      }

      setIsModalOpen(false);
      await loadProjects();
    } catch (err) {
      alert("Error saving project: " + (err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, projTitle: string) => {
    if (!confirm(`Are you sure you want to delete project: "${projTitle}"?`)) return;

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      await loadProjects();
    } catch (err) {
      alert("Delete failed: " + (err as Error).message);
    }
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCat = categoryFilter === "All" || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/20">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <FolderGit2 className="w-6 h-6 text-purple-400" />
            <span>Projects Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Create, update, reorder, and publish portfolio showcase items stored in PostgreSQL.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-purple-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by title, tech stack, or description..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0c1021] border border-purple-500/30 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          {["All", "Full-Stack", "Web Applications", "AI Systems"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === cat
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
                  : "bg-[#0c1021] border border-purple-500/20 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid / Table */}
      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          Loading projects from database...
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#0c1021] border border-purple-500/20 space-y-3">
          <FolderGit2 className="w-10 h-10 mx-auto text-slate-600" />
          <p className="text-sm font-bold text-white">No projects found</p>
          <p className="text-xs text-slate-400">Add a project to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => {
            const thumb =
              p.images?.find((img) => img.isThumbnail)?.url ||
              p.images?.[0]?.url ||
              "/images/placeholder.svg";

            return (
              <div
                key={p.id}
                className="rounded-2xl bg-[#0c1021]/90 border border-purple-500/30 overflow-hidden flex flex-col justify-between shadow-lg shadow-purple-950/20 hover:border-purple-500/60 transition-all group"
              >
                <div>
                  {/* Thumbnail Banner */}
                  <div className="relative h-44 bg-[#070913] overflow-hidden border-b border-purple-500/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumb}
                      alt={p.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#070913]/90 text-purple-300 border border-purple-500/30 backdrop-blur-md">
                        {p.category}
                      </span>
                      {p.featured && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center space-x-1">
                          <Star className="w-2.5 h-2.5 fill-amber-300" />
                          <span>Featured</span>
                        </span>
                      )}
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                        {p.status}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="font-extrabold text-base text-white group-hover:text-purple-300 transition-colors">
                        {p.title}
                      </h3>
                      {p.subtitle && (
                        <p className="text-xs text-purple-400 font-medium mt-0.5">{p.subtitle}</p>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-[#070913] text-[10px] font-mono text-slate-300 border border-purple-500/20"
                        >
                          {t}
                        </span>
                      ))}
                      {p.tags.length > 4 && (
                        <span className="text-[10px] font-mono text-purple-400 self-center">
                          +{p.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-4 bg-[#070913]/60 border-t border-purple-500/20 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-white transition-colors"
                        title="Open Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-white transition-colors"
                        title="View GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(p)}
                      className="px-2.5 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-white text-xs font-semibold flex items-center space-x-1 border border-indigo-500/20 transition-all cursor-pointer"
                    >
                      <Edit className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id, p.title)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-all cursor-pointer"
                      title="Delete Project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#0c1021] border border-purple-500/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-purple-500/20">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span>{editingId ? "Edit Project" : "Add New Project"}</span>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Railway Train Schedule System"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Slug (URL identifier) *
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="railway-train-schedule"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. Live Train Timetable & Transit Route Tracking"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                  >
                    <option value="Full-Stack">Full-Stack</option>
                    <option value="Web Applications">Web Applications</option>
                    <option value="AI Systems">AI Systems</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Prototype">Prototype</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={order}
                    onChange={(e) => setOrder(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summary of what the project does..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full Detailed Description (for /projects/[slug] page)
                </label>
                <textarea
                  rows={4}
                  value={longDescription}
                  onChange={(e) => setLongDescription(e.target.value)}
                  placeholder="In-depth technical architecture, implementation challenges, features..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                />
              </div>

              {/* Thumbnail Upload */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Project Thumbnail Image
                </label>
                <div className="flex items-center space-x-3">
                  <div className="relative w-20 h-14 rounded-lg bg-[#070913] border border-purple-500/30 overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbnailUrl}
                      alt="Thumbnail Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      value={thumbnailUrl}
                      onChange={(e) => setThumbnailUrl(e.target.value)}
                      placeholder="/images/... or https://..."
                      className="w-full px-3 py-1.5 rounded-lg bg-[#070913] border border-purple-500/30 text-white text-xs font-mono mb-1.5"
                    />
                    <label className="inline-flex items-center space-x-1 px-3 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 text-purple-300 text-xs font-semibold cursor-pointer">
                      {uploadingImage ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3 h-3" />
                          <span>Upload File</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Technologies / Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="React, Next.js, PostgreSQL, Tailwind CSS"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="featured-checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded bg-[#070913] border-purple-500/30 text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="featured-checkbox" className="text-xs font-semibold text-white">
                  Mark as Featured Project on Homepage
                </label>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-purple-500/20">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#070913] border border-purple-500/20 text-slate-400 hover:text-white text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-purple-600/30 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Project</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

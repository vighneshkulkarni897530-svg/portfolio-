"use client";

import React, { useState, useEffect } from "react";
import { Settings, Save, Loader2, CheckCircle2, ShieldCheck } from "lucide-react";

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const [siteTitle, setSiteTitle] = useState("");
  const [siteDescription, setSiteDescription] = useState("");
  const [keywordsInput, setKeywordsInput] = useState("");
  const [enableBlog, setEnableBlog] = useState(true);
  const [enableAiChat, setEnableAiChat] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setSiteTitle(data.siteTitle || "");
          setSiteDescription(data.siteDescription || "");
          setKeywordsInput(Array.isArray(data.metaKeywords) ? data.metaKeywords.join(", ") : "");
          setEnableBlog(data.enableBlog ?? true);
          setEnableAiChat(data.enableAiChat ?? true);
          setMaintenanceMode(data.maintenanceMode ?? false);
        }
      })
      .catch((err) => console.error("Failed to load settings:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    const metaKeywords = keywordsInput
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteTitle,
          siteDescription,
          metaKeywords,
          theme: "dark",
          enableBlog,
          enableAiChat,
          maintenanceMode,
        }),
      });

      if (!res.ok) throw new Error("Failed to update settings");

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert("Error: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-400 font-mono">
        Loading system configuration...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between pb-4 border-b border-purple-500/20">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <Settings className="w-6 h-6 text-purple-400" />
            <span>Site Configuration & SEO</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Global metadata, search engine indexing tags, and live feature flags.
          </p>
        </div>

        {success && (
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="rounded-3xl bg-[#0c1021] border border-purple-500/30 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            SEO & Search Visibility
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Global Site Title
            </label>
            <input
              type="text"
              required
              value={siteTitle}
              onChange={(e) => setSiteTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Meta Description
            </label>
            <textarea
              rows={3}
              required
              value={siteDescription}
              onChange={(e) => setSiteDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Meta Keywords (comma separated)
            </label>
            <input
              type="text"
              value={keywordsInput}
              onChange={(e) => setKeywordsInput(e.target.value)}
              placeholder="portfolio, full-stack, nextjs, cybersecurity"
              className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
            />
          </div>
        </div>

        <div className="rounded-3xl bg-[#0c1021] border border-purple-500/30 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Feature Flags & Toggles
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-[#070913] border border-purple-500/15 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-white">Enable Engineering Blog</p>
                <p className="text-[10px] text-slate-400">Makes /blog and technical articles publicly viewable.</p>
              </div>
              <input
                type="checkbox"
                checked={enableBlog}
                onChange={(e) => setEnableBlog(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 bg-[#0c1021]"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-[#070913] border border-purple-500/15 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-white">AI Portfolio Assistant</p>
                <p className="text-[10px] text-slate-400">Floating Groq/Gemini-powered chat widget in bottom right.</p>
              </div>
              <input
                type="checkbox"
                checked={enableAiChat}
                onChange={(e) => setEnableAiChat(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 bg-[#0c1021]"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-[#070913] border border-purple-500/15 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-white">Maintenance Mode</p>
                <p className="text-[10px] text-slate-400">Restrict public access to a temporary maintenance screen.</p>
              </div>
              <input
                type="checkbox"
                checked={maintenanceMode}
                onChange={(e) => setMaintenanceMode(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 bg-[#0c1021]"
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-purple-600/30 disabled:opacity-50 transition-all cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Site Settings</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

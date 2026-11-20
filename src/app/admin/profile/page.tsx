"use client";

import React, { useState, useEffect } from "react";
import { User, Save, Upload, Loader2, Sparkles, Check, CheckCircle2 } from "lucide-react";

export default function AdminProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form Fields
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [headline, setHeadline] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("/images/profile.jpg");
  const [standingPhotoUrl, setStandingPhotoUrl] = useState("/images/profile-standing.jpg");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [statusText, setStatusText] = useState("");
  const [rolesInput, setRolesInput] = useState("");
  const [resumeUrl, setResumeUrl] = useState("/resume.pdf");
  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");

  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingStanding, setUploadingStanding] = useState(false);

  useEffect(() => {
    fetch("/api/admin/profile")
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setName(data.name || "");
          setTitle(data.title || "");
          setHeadline(data.headline || "");
          setBio(data.bio || "");
          setAvatarUrl(data.avatarUrl || "/images/profile.jpg");
          setStandingPhotoUrl(data.standingPhotoUrl || "/images/profile-standing.jpg");
          setLocation(data.location || "");
          setEmail(data.email || "");
          setPhone(data.phone || "");
          setStatusText(data.statusText || "");
          setRolesInput(Array.isArray(data.roles) ? data.roles.join(", ") : "");
          setResumeUrl(data.resumeUrl || "/resume.pdf");
          setGithubUrl(data.githubUrl || "");
          setLinkedinUrl(data.linkedinUrl || "");
        }
      })
      .catch((err) => console.error("Failed to load profile:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleImageUpload = async (file: File, type: "avatar" | "standing") => {
    const isAvatar = type === "avatar";
    if (isAvatar) setUploadingAvatar(true);
    else setUploadingStanding(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "profile");

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      if (isAvatar) setAvatarUrl(data.url);
      else setStandingPhotoUrl(data.url);
    } catch (err) {
      alert("Image upload failed: " + (err as Error).message);
    } finally {
      if (isAvatar) setUploadingAvatar(false);
      else setUploadingStanding(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    const roles = rolesInput
      .split(",")
      .map((r) => r.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          title,
          headline,
          bio,
          avatarUrl,
          standingPhotoUrl,
          location,
          email,
          phone,
          statusText,
          roles,
          resumeUrl,
          githubUrl,
          linkedinUrl,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update profile");
      }

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert("Save failed: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-400 font-mono">
        Loading profile settings...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between pb-4 border-b border-purple-500/20">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <User className="w-6 h-6 text-purple-400" />
            <span>Profile Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Update biographical details, portraits, hero badges, and external profiles.
          </p>
        </div>

        {success && (
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Photo Upload Section */}
        <div className="rounded-3xl bg-[#0c1021] border border-purple-500/30 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Profile Imagery</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Avatar / Headshot */}
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-[#070913] border border-purple-500/20">
              <div className="w-20 h-20 rounded-2xl bg-[#0c1021] border border-purple-500/30 overflow-hidden flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-white">Avatar Headshot</p>
                <p className="text-[10px] text-slate-400">Formal portrait used in navbar and tech card.</p>
                <label className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 text-purple-300 text-xs font-semibold cursor-pointer">
                  {uploadingAvatar ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                  <span>Change Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], "avatar")}
                  />
                </label>
              </div>
            </div>

            {/* Standing Studio Portrait */}
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-[#070913] border border-purple-500/20">
              <div className="w-20 h-20 rounded-2xl bg-[#0c1021] border border-purple-500/30 overflow-hidden flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={standingPhotoUrl} alt="Standing Photo" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-white">Standing Full Portrait</p>
                <p className="text-[10px] text-slate-400">Used on flip backside of Hero card.</p>
                <label className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 text-purple-300 text-xs font-semibold cursor-pointer">
                  {uploadingStanding ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                  <span>Change Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], "standing")}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Identity & Core Details */}
        <div className="rounded-3xl bg-[#0c1021] border border-purple-500/30 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Identity & Bio
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Professional Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Headline Quote</label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Short Biography</label>
            <textarea
              rows={3}
              required
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Rotating Role Titles (comma separated)
            </label>
            <input
              type="text"
              value={rolesInput}
              onChange={(e) => setRolesInput(e.target.value)}
              placeholder="AI & Full-Stack Developer, Cybersecurity Enthusiast, Software Engineer"
              className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Status Pill Text</label>
            <input
              type="text"
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
            />
          </div>
        </div>

        {/* Contact & Social Links */}
        <div className="rounded-3xl bg-[#0c1021] border border-purple-500/30 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Contact & Social Profiles
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">GitHub URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070913] border border-purple-500/30 text-white text-xs font-mono"
              />
            </div>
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
                <span>Saving to Database...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

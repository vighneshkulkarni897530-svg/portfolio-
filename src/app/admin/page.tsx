"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FolderGit2,
  Cpu,
  Award,
  Mail,
  BookOpen,
  ArrowUpRight,
  PlusCircle,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";

interface AdminMetrics {
  projectCount: number;
  skillCount: number;
  certCount: number;
  unreadMessageCount: number;
  totalMessageCount: number;
  blogCount: number;
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    read: boolean;
    createdAt: string;
  }>;
}

export default function AdminOverviewPage() {
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/metrics")
      .then((res) => res.json())
      .then((data) => {
        setMetrics(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load metrics:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome & System Status Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-900/40 via-indigo-950/50 to-[#0c1021] border border-purple-500/30 p-6 sm:p-8 shadow-[0_0_40px_rgba(139,92,246,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 pb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
              Vighnesh Kulkarni CMS // Production Mode
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Admin Management Center
          </h1>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Real-time control over portfolio data, PostgreSQL models, project showcases, skills, and client inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/projects"
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Project</span>
          </Link>
          <Link
            href="/admin/resume"
            className="px-4 py-2.5 rounded-xl bg-[#090d20] hover:bg-purple-900/30 border border-purple-500/30 text-purple-300 hover:text-white text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Update Resume</span>
          </Link>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Link
          href="/admin/projects"
          className="p-5 rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 hover:border-purple-500/50 transition-all group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-purple-300">
            <span className="text-xs font-semibold">Total Projects</span>
            <FolderGit2 className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-3 font-mono">
            {loading ? "..." : metrics?.projectCount ?? 0}
          </p>
          <span className="text-[10px] text-purple-400 mt-1 inline-flex items-center gap-1 font-mono">
            <span>Manage showcase</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </Link>

        <Link
          href="/admin/skills"
          className="p-5 rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 hover:border-purple-500/50 transition-all group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-purple-300">
            <span className="text-xs font-semibold">Tracked Skills</span>
            <Cpu className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-3 font-mono">
            {loading ? "..." : metrics?.skillCount ?? 0}
          </p>
          <span className="text-[10px] text-cyan-400 mt-1 inline-flex items-center gap-1 font-mono">
            <span>Categorized matrix</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </Link>

        <Link
          href="/admin/certifications"
          className="p-5 rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 hover:border-purple-500/50 transition-all group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-purple-300">
            <span className="text-xs font-semibold">Certificates</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-3 font-mono">
            {loading ? "..." : metrics?.certCount ?? 0}
          </p>
          <span className="text-[10px] text-amber-400 mt-1 inline-flex items-center gap-1 font-mono">
            <span>Verified credentials</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </Link>

        <Link
          href="/admin/messages"
          className="p-5 rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 hover:border-purple-500/50 transition-all group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-purple-300">
            <span className="text-xs font-semibold">Unread Messages</span>
            <Mail className="w-4 h-4 text-pink-400" />
          </div>
          <div className="flex items-baseline space-x-2 mt-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              {loading ? "..." : metrics?.unreadMessageCount ?? 0}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              / {loading ? "..." : metrics?.totalMessageCount ?? 0}
            </span>
          </div>
          <span className="text-[10px] text-pink-400 mt-1 inline-flex items-center gap-1 font-mono">
            <span>Client inbox</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </Link>

        <Link
          href="/admin/blog"
          className="p-5 rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 hover:border-purple-500/50 transition-all group"
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-purple-300">
            <span className="text-xs font-semibold">Blog Posts</span>
            <BookOpen className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-3 font-mono">
            {loading ? "..." : metrics?.blogCount ?? 0}
          </p>
          <span className="text-[10px] text-emerald-400 mt-1 inline-flex items-center gap-1 font-mono">
            <span>Articles & guides</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </Link>
      </div>

      {/* Two Column Section: Quick Actions & Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Quick Actions & Database Status */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#0c1021]/90 border border-purple-500/20 p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>CMS Quick Actions</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/admin/profile"
                className="p-3.5 rounded-xl bg-[#070913] hover:bg-purple-600/20 border border-purple-500/20 hover:border-purple-500/40 text-xs font-semibold text-slate-200 transition-all flex flex-col space-y-1"
              >
                <span className="text-purple-300 font-bold">Edit Profile</span>
                <span className="text-[10px] text-slate-400">Bio, socials, photos</span>
              </Link>

              <Link
                href="/admin/projects"
                className="p-3.5 rounded-xl bg-[#070913] hover:bg-purple-600/20 border border-purple-500/20 hover:border-purple-500/40 text-xs font-semibold text-slate-200 transition-all flex flex-col space-y-1"
              >
                <span className="text-purple-300 font-bold">Projects CRUD</span>
                <span className="text-[10px] text-slate-400">Add, edit, thumbnails</span>
              </Link>

              <Link
                href="/admin/skills"
                className="p-3.5 rounded-xl bg-[#070913] hover:bg-purple-600/20 border border-purple-500/20 hover:border-purple-500/40 text-xs font-semibold text-slate-200 transition-all flex flex-col space-y-1"
              >
                <span className="text-purple-300 font-bold">Manage Skills</span>
                <span className="text-[10px] text-slate-400">Categories & order</span>
              </Link>

              <Link
                href="/admin/blog"
                className="p-3.5 rounded-xl bg-[#070913] hover:bg-purple-600/20 border border-purple-500/20 hover:border-purple-500/40 text-xs font-semibold text-slate-200 transition-all flex flex-col space-y-1"
              >
                <span className="text-purple-300 font-bold">Publish Post</span>
                <span className="text-[10px] text-slate-400">Write tech articles</span>
              </Link>
            </div>
          </div>

          {/* Database Health Card */}
          <div className="rounded-3xl bg-[#0c1021]/90 border border-purple-500/20 p-6 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-300">Database Layer</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] border border-emerald-500/30 flex items-center space-x-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>Prisma Client Active</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              PostgreSQL models with normalized schemas, audit timestamps, and automated fallback caching guarantee zero downtime.
            </p>
          </div>
        </div>

        {/* Right Column: Recent Contact Messages */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#0c1021]/90 border border-purple-500/20 p-6 space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-pink-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Recent Inquiries
                </h3>
              </div>
              <Link
                href="/admin/messages"
                className="text-xs font-mono text-purple-400 hover:text-purple-300 flex items-center space-x-1"
              >
                <span>View all</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>

            {loading ? (
              <div className="py-8 text-center text-xs text-slate-400 font-mono">
                Loading messages...
              </div>
            ) : !metrics?.recentMessages || metrics.recentMessages.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <Mail className="w-8 h-8 mx-auto text-slate-600" />
                <p className="text-xs text-slate-400">No messages in inbox yet.</p>
                <p className="text-[11px] text-slate-500">Contact form submissions appear here in real time.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {metrics.recentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      msg.read
                        ? "bg-[#070913]/60 border-purple-500/10 text-slate-400"
                        : "bg-[#0f142b] border-pink-500/30 text-white shadow-md shadow-pink-500/5"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-white">{msg.name}</span>
                          {!msg.read && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                              NEW
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 font-mono">{msg.email}</p>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(msg.createdAt).toLocaleDateString()}</span>
                      </span>
                    </div>

                    <p className="text-xs text-purple-200 mt-2 font-medium">
                      {msg.subject || "No subject"}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

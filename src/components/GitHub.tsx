"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import {
  Github,
  Star,
  GitFork,
  BookOpen,
  ExternalLink,
  Code2,
  RefreshCw,
  AlertCircle,
  CheckCircle2
} from "lucide-react";

interface Repository {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

const fallbackRepos: Repository[] = [
  {
    id: 1,
    name: "PromptShield",
    description: "AI-powered cybersecurity defense system detecting prompt injection, indirect payloads, and unauthorized data leaks.",
    html_url: "https://github.com/vighneshkulkarni897530-svg/promptshield",
    stargazers_count: 14,
    forks_count: 3,
    language: "Python",
    updated_at: "2024-10-15T00:00:00Z"
  },
  {
    id: 2,
    name: "RentHub",
    description: "Full-stack rental marketplace connecting equipment and consumer product owners with temporary renters.",
    html_url: "https://github.com/vighneshkulkarni897530-svg/renthub",
    stargazers_count: 9,
    forks_count: 2,
    language: "TypeScript",
    updated_at: "2024-09-20T00:00:00Z"
  },
  {
    id: 3,
    name: "FinNews-AI",
    description: "High-speed financial news simplification engine powered by FastAPI and Groq Llama inference.",
    html_url: "https://github.com/vighneshkulkarni897530-svg/finnews-ai",
    stargazers_count: 12,
    forks_count: 4,
    language: "Python",
    updated_at: "2024-11-01T00:00:00Z"
  },
  {
    id: 4,
    name: "3D-Digital-Twin-ULPIN",
    description: "Geospatial 3D land parcel visualization leveraging WebGL, Three.js, and standardized ULPIN coordinates.",
    html_url: "https://github.com/vighneshkulkarni897530-svg/3d-digital-twin-ulpin",
    stargazers_count: 8,
    forks_count: 1,
    language: "TypeScript",
    updated_at: "2024-11-10T00:00:00Z"
  }
];

export function GitHub({ githubUrl }: { githubUrl?: string }) {
  const [repos, setRepos] = useState<Repository[]>(fallbackRepos);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const effectiveGithub = githubUrl || profileData.github;
  const username = effectiveGithub.split("/").filter(Boolean).pop() || "vighneshkulkarni";

  const fetchGithubRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (!res.ok) {
        throw new Error(`GitHub API returned status ${res.status}`);
      }
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        setRepos(data);
      }
    } catch {
      setError("Using curated project repositories.");
      setRepos(fallbackRepos);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubRepos();
  }, []);

  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070814] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Github className="w-3.5 h-3.5 text-purple-400" />
            <span>Open Source</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            GitHub &amp;{" "}
            <span className="text-multicolor-cool">Code Activity</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore public repositories, core engineering commits, and modular open-source codebases.
          </p>
        </div>

        {/* Profile Card & Stats Header */}
        <div className="rounded-2xl bg-[#0c1021] border border-purple-500/20 p-6 sm:p-8 shadow-xl mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-800 to-indigo-900 border border-purple-500/30 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                <Github className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  @{username}
                </h3>
                <p className="text-xs text-slate-400">
                  Full-stack engineering & AI repositories
                </p>
                <div className="flex items-center space-x-3 mt-1 text-xs text-purple-400 font-medium">
                  <span className="flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Public Repositories</span>
                  </span>
                  <span>•</span>
                  <span>Active Contributor</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={fetchGithubRepos}
                disabled={loading}
                aria-label="Refresh repositories"
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-[#0e1326] hover:bg-[#182042] border border-purple-500/20 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                <span>Sync</span>
              </button>

              <a
                href={effectiveGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:from-cyan-400 hover:to-pink-400 shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:scale-105"
              >
                <span>Visit GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map((repo, rIdx) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: rIdx * 0.06 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-[#0c1021] border border-purple-500/20 hover:border-cyan-400/60 p-6 shadow-xl hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-purple-400" />
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-base text-white hover:text-purple-300 transition-colors"
                    >
                      {repo.name}
                    </a>
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-2">
                  {repo.description}
                </p>
              </div>

              <div className="pt-3 border-t border-purple-500/15 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  <span>{repo.language || "TypeScript"}</span>
                </span>
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <GitFork className="w-3.5 h-3.5 text-slate-400" />
                    <span>{repo.forks_count}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

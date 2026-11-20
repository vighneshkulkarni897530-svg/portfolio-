import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/services/portfolioService";
import { ArrowLeft, ExternalLink, Github, Star, Calendar, Code2, Layers, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects
    .map((p: any) => ({ slug: p.slug || p.id }))
    .filter((item) => Boolean(item.slug));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const proj = project as any;
  const images = proj.images || [];
  const thumbnail =
    images.find((i: any) => i.isThumbnail)?.url ||
    images[0]?.url ||
    proj.image ||
    "/images/placeholder.svg";

  const liveUrl = proj.liveUrl || proj.liveDemoUrl;
  const githubUrl = proj.githubUrl;
  const tags: string[] = proj.tags || proj.technologies || [];

  return (
    <div className="min-h-screen bg-[#070814] text-slate-100 flex flex-col bg-grid-cyber">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full relative z-10">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center space-x-2 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Projects</span>
        </Link>

        {/* Project Header Banner */}
        <div className="space-y-4 pb-8 border-b border-purple-500/20">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {proj.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{proj.status}</span>
            </span>
            {proj.featured && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center space-x-1">
                <Star className="w-3 h-3 fill-amber-300" />
                <span>Featured Project</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            {proj.title}
          </h1>

          {proj.subtitle && (
            <p className="text-base sm:text-lg text-purple-300 font-medium">
              {proj.subtitle}
            </p>
          )}

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-purple-600/30 transition-all"
              >
                <span>Launch Live Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#0c1021] hover:bg-purple-950/40 border border-purple-500/30 text-purple-300 hover:text-white font-bold text-xs flex items-center space-x-2 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Hero Preview Showcase */}
        <div className="my-8 rounded-3xl bg-[#0c1021] border border-purple-500/30 overflow-hidden shadow-2xl">
          <div className="relative aspect-video w-full bg-[#070913]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnail}
              alt={proj.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Detailed Description & Tech Specs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Code2 className="w-5 h-5 text-purple-400" />
                <span>Technical Architecture & Overview</span>
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                {proj.longDescription || proj.description}
              </p>
            </div>

            {/* Screenshots Gallery if available */}
            {images.length > 1 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Interface Screenshots
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {images.slice(1).map((img: any, idx: number) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#0c1021] border border-purple-500/20 overflow-hidden"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.caption || `Screenshot ${idx + 1}`}
                        className="w-full aspect-video object-cover"
                      />
                      {img.caption && (
                        <p className="p-2 text-[11px] text-slate-400 font-mono bg-[#070913]">
                          {img.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Tech Stack & Metadata */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Technologies</span>
              </h3>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-[#070913] text-xs font-mono font-medium text-purple-300 border border-purple-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0c1021]/80 border border-purple-500/20 p-6 space-y-3 font-mono text-xs text-slate-400">
              <div className="flex justify-between py-1 border-b border-purple-500/10">
                <span>Category</span>
                <span className="text-white font-semibold">{proj.category}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-purple-500/10">
                <span>Status</span>
                <span className="text-emerald-400 font-semibold">{proj.status}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Storage</span>
                <span className="text-purple-400 font-semibold">PostgreSQL</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

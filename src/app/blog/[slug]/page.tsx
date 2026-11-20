import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts } from "@/services/portfolioService";
import { ArrowLeft, Clock, Calendar, Share2, Tag, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts(true);
  return posts
    .map((p: any) => ({ slug: p.slug || p.id }))
    .filter((item) => Boolean(item.slug));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#070814] text-slate-100 flex flex-col bg-grid-cyber">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full relative z-10">
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Articles</span>
        </Link>

        {/* Article Header */}
        <div className="space-y-4 pb-8 border-b border-purple-500/20">
          <div className="flex items-center space-x-3 text-xs font-mono text-purple-400">
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime || "4 min read"}</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "Recently"}
              </span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-mono border border-purple-500/20"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Cover Photo */}
        {post.coverImage && (
          <div className="my-8 rounded-3xl bg-[#0c1021] border border-purple-500/30 overflow-hidden shadow-2xl">
            <div className="relative aspect-video w-full bg-[#070913]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {/* Article Body */}
        <article className="prose prose-invert max-w-none my-8 text-slate-200 text-sm sm:text-base leading-relaxed space-y-6">
          <div className="whitespace-pre-wrap font-sans leading-relaxed">
            {post.content}
          </div>
        </article>

        {/* Author Footer Card */}
        <div className="my-12 p-6 rounded-3xl bg-[#0c1021] border border-purple-500/30 flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white text-lg flex-shrink-0 shadow-lg shadow-purple-500/30">
            VK
          </div>
          <div>
            <h3 className="font-extrabold text-white text-base">Vighnesh Kulkarni</h3>
            <p className="text-xs text-purple-300">AI & Full-Stack Developer • Dr. D. Y. Patil College of Engineering and Innovation</p>
            <p className="text-[11px] text-slate-400 mt-1">Authoring technical architectures, AI agents, and secure web systems.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

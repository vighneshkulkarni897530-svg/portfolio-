import React from "react";
import Link from "next/link";
import { getBlogPosts } from "@/services/portfolioService";
import { BookOpen, Calendar, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Engineering Blog | Vighnesh Kulkarni",
  description: "Technical articles on Next.js, full-stack architecture, cybersecurity, and AI engineering.",
};

export default async function BlogListingPage() {
  const posts = await getBlogPosts(true);

  return (
    <div className="min-h-screen bg-[#070814] text-slate-100 flex flex-col bg-grid-cyber">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full relative z-10">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="space-y-3 pb-8 border-b border-purple-500/20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Technical Insights & Engineering Notes</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Engineering Blog
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Deep-dives into systems engineering, full-stack development, modern databases, and LLM agent architectures written by Vighnesh Kulkarni.
          </p>
        </div>

        {/* Posts List */}
        <div className="my-10 space-y-6">
          {posts.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#0c1021] border border-purple-500/20 space-y-2">
              <BookOpen className="w-8 h-8 mx-auto text-slate-600" />
              <p className="text-sm font-bold text-white">No articles published yet.</p>
              <p className="text-xs text-slate-400">Articles published from the admin dashboard will appear here.</p>
            </div>
          ) : (
            posts.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl bg-[#0c1021]/90 border border-purple-500/25 overflow-hidden hover:border-purple-500/60 transition-all p-6 sm:p-8 flex flex-col md:flex-row gap-6 shadow-xl group"
              >
                {post.coverImage && (
                  <div className="w-full md:w-64 h-44 rounded-2xl bg-[#070913] overflow-hidden flex-shrink-0 border border-purple-500/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-[11px] font-mono text-purple-400">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime || "4 min read"}</span>
                      </span>
                      <span>•</span>
                      <span>
                        {post.publishedAt
                          ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "Recently"}
                      </span>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-purple-300 transition-colors">
                        {post.title}
                      </h2>
                    </Link>

                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-purple-500/15">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-md bg-[#070913] text-[10px] font-mono text-slate-400 border border-purple-500/20"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-bold text-purple-400 hover:text-purple-300 flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

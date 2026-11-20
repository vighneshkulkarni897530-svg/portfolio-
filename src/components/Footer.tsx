"use client";

import React from "react";
import Link from "next/link";
import { profileData } from "@/data/profile";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  Heart,
  Code2
} from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-purple-500/20 bg-[#070814] relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-purple-500/15">
          {/* Brand & Mission */}
          <div className="md:col-span-6 space-y-4">
            <Link href="/" className="inline-flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_15px_rgba(139,92,246,0.4)]">
                VK
              </div>
              <span className="font-bold text-base text-white tracking-tight">
                {profileData.name}
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
              &ldquo;{profileData.headline}&rdquo;
            </p>
            <p className="text-xs text-slate-400">
              Computer Engineering Student &bull; Dr. D. Y. Patil College of Engineering and Innovation, Pune.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="#about" className="hover:text-purple-300 transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="#skills" className="hover:text-purple-300 transition-colors">
                  Skills & Toolkit
                </Link>
              </li>
              <li>
                <Link href="#certifications" className="hover:text-purple-300 transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="#projects" className="hover:text-purple-300 transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="#education" className="hover:text-purple-300 transition-colors">
                  Education & Coursework
                </Link>
              </li>
              <li>
                <Link href="#achievements" className="hover:text-purple-300 transition-colors">
                  Achievements
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials & Connect */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Connect
            </h4>
            <div className="flex items-center space-x-3">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-[#0e1326] text-cyan-400 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profileData.vercel}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vercel Projects"
                title="Vercel Projects"
                className="p-2.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-colors flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 76 65">
                  <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
                </svg>
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-[#0e1326] text-purple-400 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#0e1326] text-slate-300 hover:text-white border border-purple-500/20 hover:border-purple-400 transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-purple-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}

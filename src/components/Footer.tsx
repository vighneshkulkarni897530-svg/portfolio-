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
    <footer className="border-t border-white/10 light:border-slate-200 bg-[#070a12] light:bg-slate-50 relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 light:border-slate-200">
          {/* Brand & Mission */}
          <div className="md:col-span-6 space-y-4">
            <Link href="/" className="inline-flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                VK
              </div>
              <span className="font-bold text-base text-white light:text-slate-900 tracking-tight">
                {profileData.name}
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 max-w-sm leading-relaxed">
              &ldquo;{profileData.headline}&rdquo;
            </p>
            <p className="text-xs text-slate-500">
              Computer Engineering Student &bull; Dr. D. Y. Patil College of Engineering and Innovation, Pune.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 light:text-slate-900">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 light:text-slate-600">
              <li>
                <Link href="#about" className="hover:text-blue-400 transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="#skills" className="hover:text-blue-400 transition-colors">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="#projects" className="hover:text-blue-400 transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="#education" className="hover:text-blue-400 transition-colors">
                  Education & Coursework
                </Link>
              </li>
              <li>
                <Link href="#certifications" className="hover:text-blue-400 transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="#achievements" className="hover:text-blue-400 transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link href="#resume" className="hover:text-blue-400 transition-colors">
                  Resume & CV
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials & Connect */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 light:text-slate-900">
              Connect
            </h4>
            <div className="flex items-center space-x-3">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-900 light:bg-white text-slate-400 hover:text-white light:hover:text-slate-900 border border-white/10 light:border-slate-300 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-900 light:bg-white text-slate-400 hover:text-white light:hover:text-slate-900 border border-white/10 light:border-slate-300 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email Address"
                className="p-2.5 rounded-xl bg-slate-900 light:bg-white text-slate-400 hover:text-white light:hover:text-slate-900 border border-white/10 light:border-slate-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-violet-400" />
              </a>
            </div>
            <p className="text-[11px] text-slate-500 pt-2">
              Pune, Maharashtra, India
            </p>
          </div>
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-500 light:text-slate-600">
          <p>
            &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved. Built with Next.js, TypeScript & Tailwind CSS.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900 light:bg-slate-200 text-slate-400 hover:text-white light:hover:text-slate-900 border border-white/10 light:border-slate-300 transition-all hover:-translate-y-0.5"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}


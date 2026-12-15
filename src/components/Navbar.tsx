"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { profileData } from "@/data/profile";
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  User,
  Code2,
  Award,
  Briefcase,
  GraduationCap,
  Mail,
  Download,
  BookOpen
} from "lucide-react";

const navItems = [
  { name: "Home", href: "/#hero", icon: Home },
  { name: "About", href: "/#about", icon: User },
  { name: "Skills", href: "/#skills", icon: Code2 },
  { name: "Certificates", href: "/#certifications", icon: Award },
  { name: "Projects", href: "/#projects", icon: Briefcase },
  { name: "Education", href: "/#education", icon: GraduationCap },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Contact", href: "/#contact", icon: Mail },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems
        .filter((item) => item.href.startsWith("/#"))
        .map((item) => item.href.replace("/#", ""));
      const current = sections.find((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070814]/90 light:bg-white/90 backdrop-blur-md border-b border-purple-500/20 light:border-slate-200 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
          : "bg-[#070814]/40 light:bg-transparent backdrop-blur-sm py-4 border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <Link
            href="/"
            className="group flex items-center space-x-3 text-foreground transition-transform hover:scale-[1.02]"
          >
            {/* Stylized VK Monogram Box matching screenshot */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.4)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all">
              <span className="font-extrabold text-white text-base tracking-wider">VK</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-white light:text-slate-900 group-hover:text-purple-300 transition-colors">
                {profileData.name}
              </span>
              <span className="text-[11px] text-purple-300/80 light:text-purple-700 font-medium tracking-wide">
                Developer Portfolio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with gliding Framer Motion active indicator */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5 px-3 py-1.5 rounded-full bg-[#0c1021]/80 light:bg-slate-100/90 border border-purple-500/20 light:border-slate-200 shadow-inner">
            {navItems.map((item) => {
              const secId = item.href.replace("/#", "");
              const isActive =
                item.href.startsWith("/#") &&
                (activeSection === secId || (secId === "hero" && activeSection === ""));
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative flex items-center space-x-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-white light:text-purple-700 font-semibold"
                      : "text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 hover:bg-white/5"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-500/25 to-pink-500/20 border border-cyan-400/30 -z-10"
                    />
                  )}
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400 light:text-purple-600" : "text-slate-400"}`} />
                  <span>{item.name}</span>

                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute bottom-0 inset-x-3 h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-[0_0_10px_#22d3ee]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle & Download Resume Pill */}
          <div className="flex items-center space-x-3">
            {/* Sleek Theme Toggle Pill */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-full bg-[#0e1326] light:bg-slate-100 text-slate-300 light:text-slate-700 hover:text-white border border-purple-500/30 light:border-slate-300 transition-all hover:scale-105"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-purple-600" />
              )}
            </button>

            {/* Neon Purple Download Resume Pill Button */}
            <a
              href={profileData.resumeUrl}
              download="Vighnesh_Kulkarni_Resume.pdf"
              className="hidden sm:inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_28px_rgba(168,85,247,0.55)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Download Resume</span>
              <Download className="w-3.5 h-3.5 text-purple-200" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile navigation menu"
              className="lg:hidden p-2 rounded-xl bg-[#0e1326] light:bg-slate-100 text-slate-300 light:text-slate-700 border border-purple-500/20"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu with Framer Motion */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-3 p-4 rounded-2xl bg-[#0b0f20]/95 light:bg-white/95 border border-purple-500/30 backdrop-blur-xl shadow-2xl space-y-2"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 light:text-slate-700 hover:text-white hover:bg-purple-600/20 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-purple-500/20">
                <a
                  href={profileData.resumeUrl}
                  download="Vighnesh_Kulkarni_Resume.pdf"
                  className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 shadow-md shadow-purple-500/30"
                >
                  <span>Download Resume</span>
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

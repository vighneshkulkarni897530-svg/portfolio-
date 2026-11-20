"use client";

import React, { useState } from "react";
import { profileData } from "@/data/profile";
import {
  Mail,
  Send,
  Github,
  Linkedin,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Loader2
} from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "" // Anti-spam hidden field
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) {
      errors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      errors.subject = "Subject is required.";
    } else if (formData.subject.trim().length < 3) {
      errors.subject = "Subject must be at least 3 characters.";
    }

    if (!formData.message.trim()) {
      errors.message = "Message cannot be empty.";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitStatus("success");
        setStatusMessage(data.message || "Thank you! Your message has been sent successfully.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          honeypot: ""
        });
      } else {
        setSubmitStatus("error");
        setStatusMessage(data.error || "Failed to send message. Please contact directly via email.");
      }
    } catch {
      setSubmitStatus("error");
      setStatusMessage("An unexpected network error occurred. Please use direct email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white light:text-slate-900">
            Let&apos;s Build Something Impactful
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Whether you have an internship opportunity, full-stack project, or AI initiative to discuss, feel free to reach out.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 sm:p-8 shadow-xl space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white light:text-slate-900 mb-2">
                  Contact Information
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 leading-relaxed">
                  I typically respond within 24 hours. Connect with me directly through any of these channels:
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center space-x-3.5 p-3.5 rounded-2xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 hover:border-blue-500/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Email
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800 group-hover:text-blue-400 transition-colors">
                      {profileData.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3.5 p-3.5 rounded-2xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 hover:border-blue-500/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      LinkedIn
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800 group-hover:text-blue-400 transition-colors">
                      linkedin.com/in/vighneshkulkarni
                    </p>
                  </div>
                </a>

                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3.5 p-3.5 rounded-2xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200 hover:border-blue-500/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      GitHub
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800 group-hover:text-violet-400 transition-colors">
                      github.com/vighneshkulkarni
                    </p>
                  </div>
                </a>

                <div className="flex items-center space-x-3.5 p-3.5 rounded-2xl bg-slate-900/60 light:bg-slate-50 border border-white/5 light:border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Location
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800">
                      {profileData.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Availability Notice */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 light:bg-emerald-50 border border-emerald-500/20 text-xs text-emerald-300 light:text-emerald-800 flex items-start space-x-3">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Current Availability</span>
                  <p className="text-emerald-400/80 light:text-emerald-700 mt-0.5">
                    Open for Summer 2025/2026 internships, full-time engineering roles, and innovative technical collaborations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#0d121f] light:bg-white border border-white/10 light:border-slate-200 p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-bold text-white light:text-slate-900 mb-1">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 mb-6">
                Fill out the form below and I will get back to you promptly.
              </p>

              {/* Status alerts */}
              {submitStatus === "success" && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400" />
                  <div className="flex-1">
                    <p className="font-semibold">Message Delivered!</p>
                    <p className="mt-0.5 text-emerald-300/90">{statusMessage}</p>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-400" />
                  <div className="flex-1">
                    <p className="font-semibold">Submission Notice</p>
                    <p className="mt-0.5 text-red-300/90">{statusMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot field for bot spam prevention (invisible to real users) */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-400 light:text-slate-600 mb-1.5"
                    >
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Rivera"
                      className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-900/80 light:bg-slate-50 border ${
                        formErrors.name
                          ? "border-red-500 focus:ring-red-500"
                          : "border-white/10 light:border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                      } text-white light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all`}
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-xs text-red-400">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-400 light:text-slate-600 mb-1.5"
                    >
                      Your Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@company.com"
                      className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-900/80 light:bg-slate-50 border ${
                        formErrors.email
                          ? "border-red-500 focus:ring-red-500"
                          : "border-white/10 light:border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                      } text-white light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all`}
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-xs text-red-400">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400 light:text-slate-600 mb-1.5"
                  >
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Internship Opportunity / Technical Collaboration"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-900/80 light:bg-slate-50 border ${
                      formErrors.subject
                        ? "border-red-500 focus:ring-red-500"
                        : "border-white/10 light:border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                    } text-white light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all`}
                  />
                  {formErrors.subject && (
                    <p className="mt-1 text-xs text-red-400">{formErrors.subject}</p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400 light:text-slate-600 mb-1.5"
                  >
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, role opportunity, or question..."
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-900/80 light:bg-slate-50 border ${
                      formErrors.message
                        ? "border-red-500 focus:ring-red-500"
                        : "border-white/10 light:border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                    } text-white light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all resize-none`}
                  />
                  {formErrors.message && (
                    <p className="mt-1 text-xs text-red-400">{formErrors.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


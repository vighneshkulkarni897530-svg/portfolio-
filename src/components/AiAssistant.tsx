"use client";

import React, { useState, useRef, useEffect } from "react";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { educationData } from "@/data/education";
import { certificationsData } from "@/data/certifications";
import { achievementsData } from "@/data/achievements";
import {
  Bot,
  X,
  Send,
  Sparkles,
  User,
  MessageSquare,
  ChevronRight,
  ShieldAlert,
  Loader2
} from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const suggestedPrompts = [
  "What is PromptShield?",
  "Tell me about his tech stack",
  "Where does he study?",
  "What are his hackathon achievements?",
  "How can I contact Vighnesh?"
];

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: `Hello! I'm Vighnesh's Portfolio AI Assistant. You can ask me anything about his technical skills, projects like PromptShield or RentHub, hackathon achievements, education at DYPCOEI, or how to get in touch!`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const generateAnswer = (query: string): string => {
    const q = query.toLowerCase().trim();

    // PromptShield
    if (q.includes("promptshield") || q.includes("injection") || q.includes("security")) {
      const ps = projectsData.find((p) => p.id === "promptshield");
      return `PromptShield is an AI-powered cybersecurity defense system built by Vighnesh using React, TypeScript, FastAPI, Python, and PostgreSQL. It detects prompt injection, indirect instructions, and prevents unauthorized data disclosure with <85ms inspection latency and 98.4% threat detection rate!`;
    }

    // RentHub
    if (q.includes("renthub") || q.includes("rental")) {
      return `RentHub is a peer-to-peer equipment and product rental marketplace engineered with Next.js, TypeScript, and MongoDB. It features calendar booking, verified user profiles, and transparent deposit calculations.`;
    }

    // FinNews
    if (q.includes("finnews") || q.includes("finance") || q.includes("groq")) {
      return `FinNews AI is an AI-driven financial news summarizer built with Python, FastAPI, and Groq AI. It translates dense financial jargon and corporate filings into clear, plain-English executive summaries in under 1.2 seconds.`;
    }

    // 3D Digital Twin / ULPIN
    if (q.includes("3d") || q.includes("twin") || q.includes("ulpin") || q.includes("land")) {
      return `The 3D Digital Twin project visualizes geospatial land parcels mapped to Unique Land Parcel Identification Numbers (ULPIN) in interactive 3D WebGL using Next.js and Three.js.`;
    }

    // Wepsun
    if (q.includes("wepsun") || q.includes("lift") || q.includes("elevator") || q.includes("amc")) {
      return `Wepsun Engineering Solutions is an elevator AMC management platform built with React, Node.js, and PostgreSQL to coordinate field technician assignments, inspection checklists, and breakdown ticketing.`;
    }

    // Skills / Tech stack
    if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("languages")) {
      return `Vighnesh specializes across:
• Languages: Python, TypeScript, JavaScript, C++, C
• Frontend: React, Next.js, Tailwind CSS, HTML5, CSS3
• Backend: FastAPI, Node.js, Express.js
• Databases: PostgreSQL, MongoDB, Firebase
• AI & Tools: Generative AI, LLM Integration, Prompt Engineering, REST APIs, Git & GitHub.`;
    }

    // Education
    if (q.includes("education") || q.includes("college") || q.includes("study") || q.includes("degree") || q.includes("university")) {
      const edu = educationData[0];
      return `Vighnesh is pursuing his ${edu.degree} in ${edu.fieldOfStudy} at ${edu.institution}, Pune (${edu.startYear} - ${edu.endYear}). His coursework includes Data Structures & Algorithms, Operating Systems, Database Management Systems, and Artificial Intelligence.`;
    }

    // Hackathon / SIH / Achievements
    if (q.includes("hackathon") || q.includes("sih") || q.includes("achievement") || q.includes("award")) {
      return `Vighnesh was selected to participate in the prestigious Smart India Hackathon (SIH), a national-level initiative organized by the Govt. of India. He actively builds impactful software solutions and participates in competitive programming contests and technical workshops.`;
    }

    // Certifications
    if (q.includes("certif") || q.includes("pearson") || q.includes("nasscom") || q.includes("course") || q.includes("nptel")) {
      return `Vighnesh holds verified credentials including:
• 'Introduction to Python: Learn How to Program Today with Python' by Pearson
• 'AI Specialist - BFSI' Virtual Internship by NASSCOM
• 'C & C++ Programming' (Grade A+) by Imarticus Learning
• 'Digital Marketing in the AI Era' (84% Elite) by NPTEL
• 'Business Communication' (Grade A+) by Imarticus Learning
• VORTEXA 3.0 National Hackathon Certificate
You can inspect and view the full PDF documents directly in the Certifications section!`;
    }

    // Contact
    if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach") || q.includes("message")) {
      return `You can reach Vighnesh via:
• Email: ${profileData.email}
• LinkedIn: linkedin.com/in/vighneshkulkarni
• GitHub: github.com/vighneshkulkarni
Or simply use the contact form at the bottom of this portfolio!`;
    }

    // Resume
    if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
      return `You can download Vighnesh's official resume from the Resume section, or click the 'Download Resume' button in the Hero banner!`;
    }

    // Default polite response
    return `Vighnesh Kulkarni is a Computer Engineering student and AI & Full-Stack Developer specializing in building intelligent web systems, LLM guardrails (PromptShield), and scalable cloud applications. You can ask me specifically about his projects, skills, education, or contact info!`;
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponseText = generateAnswer(query);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: botResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open AI portfolio assistant"
            className="group flex items-center space-x-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 transition-all"
          >
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-semibold">Ask AI Assistant</span>
          </button>
        )}
      </div>

      {/* Chat Window Modal */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[400px] h-[550px] max-h-[85vh] rounded-3xl bg-[#0d121f] light:bg-white border border-white/15 light:border-slate-300 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-900/60 via-indigo-900/40 to-violet-900/60 border-b border-white/10 light:border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white light:text-slate-900">
                  Portfolio AI Assistant
                </h4>
                <p className="text-[11px] text-blue-300 light:text-blue-600 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Interactive & Ready</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 rounded-lg bg-slate-800/80 light:bg-slate-100 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs leading-relaxed">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-slate-900 light:bg-slate-100 text-slate-200 light:text-slate-800 border border-white/5 light:border-slate-200 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-slate-500 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2 p-2.5 rounded-2xl bg-slate-900 light:bg-slate-100 text-slate-400 w-fit">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
                <span className="text-[11px]">Thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Questions */}
          <div className="px-3 py-2 border-t border-white/5 light:border-slate-200 bg-slate-950/40 light:bg-slate-50 flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-medium bg-slate-900 light:bg-white text-slate-300 light:text-slate-700 hover:bg-blue-600 hover:text-white border border-white/5 light:border-slate-300 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-950 light:bg-white border-t border-white/10 light:border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                placeholder="Ask about Vighnesh's skills, projects..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-900 light:bg-slate-50 border border-white/10 light:border-slate-300 text-white light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}


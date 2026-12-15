import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { z } from "zod";
import {
  getProfile,
  getProjects,
  getSkills,
  getEducation,
  getCertifications,
  getAchievements,
} from "@/services/portfolioService";

const chatRequestSchema = z.object({
  query: z.string().min(1).max(1500),
  history: z
    .array(
      z.object({
        sender: z.enum(["user", "bot"]),
        text: z.string().max(3000),
      })
    )
    .max(12)
    .optional(),
});

// Simple per-IP sliding window rate limiter
const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 25) return false;
  entry.count += 1;
  return true;
}

interface PortfolioSnapshot {
  profile: any;
  projects: any[];
  skills: any[];
  education: any[];
  certifications: any[];
  achievements: any[];
}

function buildPortfolioSystemPrompt(data: PortfolioSnapshot): string {
  const { profile, projects, skills, education, certifications, achievements } = data;

  const projectLines = projects
    .map((p: any, i: number) => {
      const desc = p.description || p.shortDesc || "";
      const techs = Array.isArray(p.technologies)
        ? p.technologies.join(", ")
        : Array.isArray(p.techStack)
          ? p.techStack.join(", ")
          : "";
      const live = p.liveDemoUrl || p.liveUrl || "";
      const gh = p.githubUrl || "";
      return `${i + 1}. ${p.title} (${p.category || "Project"}): ${desc} | Stack: ${techs}${live ? ` | Live: ${live}` : ""}${gh ? ` | GitHub: ${gh}` : ""}`;
    })
    .join("\n");

  const skillLines = skills
    .map((cat: any) => {
      const names = Array.isArray(cat.skills)
        ? cat.skills.map((s: any) => (typeof s === "string" ? s : s.name)).join(", ")
        : "";
      return `- ${cat.title || cat.name}: ${names}`;
    })
    .join("\n");

  const eduLines = education
    .map(
      (e: any) =>
        `- ${e.degree}${e.fieldOfStudy ? ` in ${e.fieldOfStudy}` : ""} at ${e.institution} (${e.startYear || ""}${e.endYear ? ` - ${e.endYear}` : ""})${e.grade ? ` | Grade: ${e.grade}` : ""} | ${e.description || ""}`
    )
    .join("\n");

  const certLines = certifications
    .map(
      (c: any) =>
        `- ${c.title} by ${c.issuer} (${c.issueDate || ""})${c.credentialId ? ` [ID: ${c.credentialId}]` : ""}`
    )
    .join("\n");

  const achLines = achievements
    .map((a: any) => `- ${a.title} (${a.organization || ""}, ${a.date || ""}): ${a.description || ""}`)
    .join("\n");

  return `You are Vighnesh Kulkarni's intelligent, accurate Portfolio AI Assistant embedded on his website.
Answer ANY visitor, recruiter, or technical question clearly, concisely, and helpfully using the verified facts below. For general computer science or technical interview questions related to his stack, explain clearly and tie back to his experience where relevant. Never invent fake credentials or projects (note: Wepsun is NOT in his active portfolio).

=== VERIFIED PROFILE ===
Name: ${profile.name || "Vighnesh Kulkarni"}
Title: Software Developer | AI & Full-Stack Engineer
Location: ${profile.location || "Pune, Maharashtra, India"}
Phone: +91-7391010883
Email: ${profile.email || "vighneshkulkarni897530@gmail.com"}
LinkedIn: ${profile.linkedinUrl || profile.linkedin || "https://www.linkedin.com/in/vighnesh-kulkarni-609730389"}
GitHub: ${profile.githubUrl || profile.github || "https://github.com/vighneshkulkarni897530-svg"}
Portfolio Repo: https://github.com/vighneshkulkarni897530-svg/portfolio-
Availability: Immediately available for Software Engineer Intern, Full-Stack Developer, and AI/LLM Engineering roles (India & Remote).
Languages Spoken: English (Fluent), Marathi (Native), Hindi (Fluent).

=== ACADEMIC SCORES ===
${eduLines}
Detailed Semesters: Sem 3 SGPA: 10.00/10 | Overall B.Tech CGPA: 9.44/10 | 1st Year (2025-2026) CGPA: 9.18 (Sem 1: 9.41, Sem 2: 8.95) | HSC (SGM College, Karad, 2023-2025): 71.83% | SSC (Nehru Vidyalaya, Hingangaon Bk): 88.40%.

=== PROJECTS (INCLUDING SKETCH AI) ===
${projectLines}
9. Sketch AI & Dynamic Portfolio CMS: Sketch AI converts uploaded user photos into sketch-style artwork; Dynamic Portfolio CMS uses Next.js 15, PostgreSQL, Prisma ORM, JWT/Bcrypt Admin Auth, and Zod validation (https://github.com/vighneshkulkarni897530-svg/portfolio-).

=== TECHNICAL SKILLS ===
${skillLines}

=== CERTIFICATIONS ===
${certLines}

=== ACHIEVEMENTS & HACKATHONS ===
${achLines}`;
}

async function callGroq(
  apiKey: string,
  systemPrompt: string,
  history: { sender: "user" | "bot"; text: string }[],
  query: string
): Promise<string | null> {
  const messages = [
    { role: "system", content: systemPrompt },
    ...history.map((m) => ({
      role: m.sender === "user" ? "user" : "assistant",
      content: m.text,
    })),
    { role: "user", content: query },
  ];

  const candidateModels = [
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
    "qwen/qwen3.8-27b",
    "llama-3.3-70b-versatile",
    "llama-3.1-8b-instant",
  ];

  for (const model of candidateModels) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
        max_tokens: 700,
      }),
    });

    if (res.ok) {
      const json = await res.json();
      const text = json?.choices?.[0]?.message?.content?.trim();
      if (text) return text;
    }
  }

  return null;
}

async function callGemini(
  apiKey: string,
  systemPrompt: string,
  history: { sender: "user" | "bot"; text: string }[],
  query: string
): Promise<string | null> {
  const contents = [
    ...history.map((m) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    })),
    { role: "user", parts: [{ text: query }] },
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 700 },
      }),
    }
  );

  if (!res.ok) return null;
  const json = await res.json();
  return json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

async function callOpenAI(
  apiKey: string,
  systemPrompt: string,
  history: { sender: "user" | "bot"; text: string }[],
  query: string
): Promise<string | null> {
  const messages = [
    { role: "system", content: systemPrompt },
    ...history.map((m) => ({
      role: m.sender === "user" ? "user" : "assistant",
      content: m.text,
    })),
    { role: "user", content: query },
  ];

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages,
      temperature: 0.4,
      max_tokens: 700,
    }),
  });

  if (!res.ok) return null;
  const json = await res.json();
  return json?.choices?.[0]?.message?.content?.trim() || null;
}

function buildSmartFallbackAnswer(query: string, data: PortfolioSnapshot): string {
  const q = query.toLowerCase().trim();
  const sections: string[] = [];

  // 1. Greetings & Identity (supports "hi", "hii", "heyy", "how are you", etc.)
  if (/^(hi+|hello+|hey+|hlo+|yo|sup|good\s+(morning|afternoon|evening)|namaste|greetings|how are you|who are you|what can you do|help)\b/i.test(q)) {
    return `Hello! I'm Vighnesh Kulkarni's Portfolio Assistant.\n\nYou can ask me about:\n• Any of his 9 engineering projects (LeakLock/PromptShield, FinNews AI, RentHub 2.0, 3D ULPIN Twin, Voice of Village, 8086 Simulator, Railway Schedule, Restaurant Platform, Sketch AI & Portfolio CMS)\n• Exact academic marks (9.44 CGPA, 10.00 Sem 3 SGPA, HSC 71.83%, SSC 88.40%)\n• Technical skills & specific frameworks\n• NASSCOM BFSI internship, hackathons (SIH, VORTEXA 3.0, EUREKA!), and certifications\n• Availability, resume download, and contact details.`;
  }

  // 2. Specific project matching across ALL 9 projects (using live/CMS data + curated extras)
  const matchedProjects: string[] = [];
  for (const p of data.projects) {
    const title = (p.title || "").toLowerCase();
    const id = (p.id || p.slug || "").toLowerCase();
    const desc = p.description || p.shortDesc || "";
    const techs = Array.isArray(p.technologies)
      ? p.technologies.join(", ")
      : Array.isArray(p.techStack)
        ? p.techStack.join(", ")
        : "";
    const live = p.liveDemoUrl || p.liveUrl || "";
    const gh = p.githubUrl || "";

    const isMatch =
      (id.includes("promptshield") && /(promptshield|leaklock|firewall|injection|llm security|guardrail)/.test(q)) ||
      (id.includes("finnews") && /(finnews|financial|sentiment|stock|groq)/.test(q)) ||
      (id.includes("renthub") && /(renthub|rent|rental|marketplace)/.test(q)) ||
      ((id.includes("ulpin") || title.includes("3d")) && /(3d|ulpin|cadastre|geospatial|land|twin|three\.js|webgl)/.test(q)) ||
      (id.includes("voice") && /(voice of village|village|gram panchayat|panchayat|grievance|civic|marathi)/.test(q)) ||
      (id.includes("8086") && /(8086|microprocessor|simulator|assembly|cpu|register)/.test(q)) ||
      (id.includes("railway") && /(railway|train|timetable|schedule)/.test(q)) ||
      (id.includes("restaurant") && /(restaurant|food|menu|kot|kitchen|ordering|qr|table)/.test(q));

    if (isMatch) {
      matchedProjects.push(
        `• ${p.title} (${techs})\n  ${desc}${live ? `\n  Live: ${live}` : ""}${gh ? `\n  GitHub: ${gh}` : ""}`
      );
    }
  }

  if (/(sketch|image|photo|artwork|portfolio cms|cms|admin)/.test(q)) {
    matchedProjects.push(
      `• Sketch AI & Full-Stack Portfolio CMS (Next.js 15, PostgreSQL, Prisma ORM, Python)\n  Sketch AI transforms uploaded photos into sketch artwork, paired with a 14-model PostgreSQL/Prisma CMS with JWT authentication and file uploads.\n  GitHub: https://github.com/vighneshkulkarni897530-svg/portfolio-`
    );
  }

  if (matchedProjects.length > 0) {
    sections.push(`Matching Project Details:\n${matchedProjects.join("\n\n")}`);
  } else if (/(project|projects|built|made|work|apps|portfolio|github repo)/.test(q)) {
    const list = data.projects
      .map((p: any, i: number) => `${i + 1}. ${p.title} — ${p.liveDemoUrl || p.liveUrl || p.githubUrl || ""}`)
      .join("\n");
    sections.push(
      `Vighnesh has built and deployed 9 engineering projects:\n${list}\n9. Sketch AI & Full-Stack Portfolio CMS — https://github.com/vighneshkulkarni897530-svg/portfolio-\n\nAsk me about any specific project name to get its architecture, stack, and links!`
    );
  }

  // 3. Specific technology inquiry (e.g. "Does he know FastAPI / Docker / Python / Prisma?")
  const knownTechKeywords = [
    "python", "typescript", "javascript", "c++", "react", "next", "nextjs", "tailwind",
    "fastapi", "node", "express", "postgresql", "postgres", "prisma", "mongodb",
    "firebase", "docker", "git", "groq", "three", "webgl", "sql", "ai", "llm", "ml",
  ];
  const askedTechs = knownTechKeywords.filter((t) => new RegExp(`\\b${t.replace("+", "\\+")}\\b`, "i").test(q));
  if (askedTechs.length > 0 && !/(all project|project)/.test(q)) {
    const relatedProjects = data.projects
      .filter((p: any) => {
        const techs = (Array.isArray(p.technologies) ? p.technologies : p.techStack || []).join(" ");
        return askedTechs.some((t) => {
          const pattern = t === "nextjs" ? "\\bnext(\\.js)?\\b" : `\\b${t.replace("+", "\\+")}\\b`;
          return new RegExp(pattern, "i").test(techs);
        });
      })
      .map((p: any) => p.title);
    if (relatedProjects.length > 0) {
      sections.push(
        `Yes! Vighnesh actively uses ${askedTechs.map((t) => t.toUpperCase()).join(", ")} in production projects including: ${relatedProjects.join(", ")}.`
      );
    }
  }

  // 4. Skills / Stack
  if (/(skill|stack|technolog|framework|database|backend|frontend|tool|coding|programming)/.test(q)) {
    const skillText = data.skills
      .map((c: any) => `• ${c.title || c.name}: ${(c.skills || []).map((s: any) => s.name || s).join(", ")}`)
      .join("\n");
    sections.push(`Technical Stack:\n${skillText}\n• Plus: Prisma ORM, Zod, JWT/Bcrypt Auth, Groq Llama, Vercel & Docker.`);
  }

  // 5. Education / Marks / CGPA / SGPA / 10th / 12th
  if (/(education|college|study|degree|cgpa|sgpa|gpa|grade|marks|score|percentage|hsc|ssc|10th|12th|dyp|dy patil|sgm|karad|nehru)/.test(q)) {
    sections.push(
      `Academic Background:\n• B.Tech Computer Engineering — Dr. D. Y. Patil College of Engineering and Innovation, Pune (2025–2029)\n  Overall CGPA: 9.44 / 10 | Semester 3 SGPA: 10.00 / 10\n  1st Year (2025–2026): 9.18 CGPA (Sem 1: 9.41 SGPA, Sem 2: 8.95 SGPA)\n• HSC (Class XII, Science PCM) — Sadguru Gadage Maharaj College (SGM), Karad (2023–2025): 71.83%\n• SSC (Class X) — Nehru Vidyalaya, Hingangaon Bk (Maharashtra Board): 88.40%`
    );
  }

  // 6. Internships, Hackathons & Achievements
  if (/(intern|experience|work|hackathon|sih|vortexa|eureka|achievement|award|nasscom|smartbridge|competition)/.test(q)) {
    sections.push(
      `Experience & Hackathons:\n• NASSCOM FutureSkills Prime & SmartBridge Virtual Internship (Oct 2026): AI Specialist — BFSI (Credential ID: VIP-BFSI-2026-0059), working on financial risk & fraud analytics.\n• Smart India Hackathon (SIH): Selected national team participant.\n• VORTEXA 3.0 12-Hour National Hackathon (DYP DPU), DYP EUREKA! Symposium, and Zeal EUREKA! Exhibition.`
    );
  }

  // 7. Certifications
  if (/(certif|pearson|nptel|imarticus|credential|course)/.test(q)) {
    const certs = data.certifications
      .map((c: any) => `• ${c.title} — ${c.issuer} (${c.issueDate || ""})${c.credentialId ? ` [ID: ${c.credentialId}]` : ""}`)
      .join("\n");
    sections.push(`Verified Certifications:\n${certs}`);
  }

  // 8. Recruiter / Hiring / Why hire / Roles / Availability / Spoken Languages
  if (/(hire|why|strength|role|intern|job|availab|relocate|remote|language|speak|marathi|hindi|english)/.test(q)) {
    sections.push(
      `Why Vighnesh & Availability:\n• Strong engineering fundamentals (9.44 CGPA, 10.00 SGPA in Sem 3) combined with 9 shipped live applications across Next.js, FastAPI, AI/LLM Security, and PostgreSQL.\n• Seeking Software Engineer Intern, Full-Stack Developer, or AI/LLM Engineer roles (available immediately for India & Remote).\n• Spoken Languages: English (Fluent), Marathi (Native), Hindi (Fluent).`
    );
  }

  // 9. Contact & Resume
  if (/(contact|email|phone|call|number|linkedin|github|reach|message)/.test(q)) {
    sections.push(
      `Contact Vighnesh:\n• Phone: +91-7391010883\n• Email: ${data.profile.email || "vighneshkulkarni897530@gmail.com"}\n• LinkedIn: https://www.linkedin.com/in/vighnesh-kulkarni-609730389\n• GitHub: https://github.com/vighneshkulkarni897530-svg`
    );
  }
  if (/(resume|cv|pdf|download)/.test(q)) {
    sections.push(
      `You can preview or download Vighnesh's 2-page Executive Resume PDF directly in the Resume section or from /resume.pdf.`
    );
  }

  if (sections.length > 0) {
    return sections.join("\n\n");
  }

  // Polite visitor-friendly response for unindexed queries
  return `Thanks for asking about "${query.trim()}"! I specialize in Vighnesh Kulkarni's portfolio and engineering work.\n\nTry asking me about:\n• His 9 projects (PromptShield, FinNews AI, RentHub 2.0, 3D ULPIN Twin, Voice of Village, 8086 Simulator, Railway Schedule, Restaurant Platform, Sketch AI)\n• Exact academics (9.44 CGPA, 10.00 Sem 3 SGPA, HSC 71.83%, SSC 88.40%)\n• Tech stack, NASSCOM BFSI internship, SIH/VORTEXA/EUREKA hackathons, certifications, resume, or contact details!`;
}

function getEnvOrLocalKey(name: string): string {
  const fromEnv = process.env[name]?.trim();
  if (fromEnv) return fromEnv;
  try {
    const envFile = path.join(process.cwd(), ".env");
    if (!fs.existsSync(envFile)) return "";
    const line = fs
      .readFileSync(envFile, "utf8")
      .split(/\r?\n/)
      .find((l) => l.startsWith(`${name}=`));
    if (!line) return "";
    return line
      .slice(name.length + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  } catch {
    return "";
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please wait a minute before asking again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid question (1–1500 characters)." },
        { status: 400 }
      );
    }

    const { query, history = [] } = parsed.data;

    const [profile, projects, skills, education, certifications, achievements] = await Promise.all([
      getProfile(),
      getProjects(),
      getSkills(),
      getEducation(),
      getCertifications(),
      getAchievements(),
    ]);

    const snapshot: PortfolioSnapshot = {
      profile,
      projects,
      skills,
      education,
      certifications,
      achievements,
    };

    const systemPrompt = buildPortfolioSystemPrompt(snapshot);

    // Try configured LLM providers in order (supports hot-reading .env if server started before .env edit)
    const groqKey = getEnvOrLocalKey("GROQ_API_KEY");
    const geminiKey = getEnvOrLocalKey("GEMINI_API_KEY");
    const openaiKey = getEnvOrLocalKey("OPENAI_API_KEY");

    if (groqKey) {
      const answer = await callGroq(groqKey, systemPrompt, history, query);
      if (answer) {
        return NextResponse.json({ answer, provider: "groq" });
      }
    }

    if (geminiKey) {
      const answer = await callGemini(geminiKey, systemPrompt, history, query);
      if (answer) {
        return NextResponse.json({ answer, provider: "gemini" });
      }
    }

    if (openaiKey) {
      const answer = await callOpenAI(openaiKey, systemPrompt, history, query);
      if (answer) {
        return NextResponse.json({ answer, provider: "openai" });
      }
    }

    // Fallback to smart multi-topic portfolio knowledge engine
    const fallbackAnswer = buildSmartFallbackAnswer(query, snapshot);
    return NextResponse.json({ answer: fallbackAnswer, provider: "knowledge-base" });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Unable to process your question right now. Please try again." },
      { status: 500 }
    );
  }
}

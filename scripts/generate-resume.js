const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

function buildResumeHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Vighnesh Kulkarni - Software &amp; AI Developer Resume</title>
<style>
  @page {
    size: A4;
    margin: 8.5mm 11mm;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: "Segoe UI", "Inter", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    color: #111827;
    background: #ffffff;
    font-size: 8.85pt;
    line-height: 1.32;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a {
    color: #1e40af;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }

  /* Header */
  .header {
    text-align: center;
    border-bottom: 1.8px solid #1e3a8a;
    padding-bottom: 6px;
    margin-bottom: 7px;
  }
  .header h1 {
    font-size: 18pt;
    font-weight: 800;
    letter-spacing: 0.6px;
    color: #0f172a;
    line-height: 1.1;
  }
  .header .subtitle {
    font-size: 9.4pt;
    font-weight: 700;
    color: #1e40af;
    margin-top: 2px;
  }
  .header .contact-line {
    font-size: 8.1pt;
    color: #334155;
    margin-top: 3px;
  }
  .sep {
    color: #94a3b8;
    margin: 0 5px;
  }

  /* Sections */
  .section {
    margin-bottom: 6.5px;
  }
  .section-title {
    font-size: 9.2pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: #1e3a8a;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 1.5px;
    margin-bottom: 4px;
  }

  /* Summary */
  .summary {
    font-size: 8.65pt;
    color: #1f2937;
  }

  /* Education */
  .entry {
    margin-bottom: 4px;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .entry-title {
    font-weight: 700;
    font-size: 8.9pt;
    color: #0f172a;
  }
  .entry-meta-right {
    font-size: 8.1pt;
    font-weight: 600;
    color: #1e40af;
    white-space: nowrap;
  }
  .entry-sub {
    font-size: 8.35pt;
    color: #334155;
  }

  /* Skills */
  .skills-list {
    font-size: 8.55pt;
    color: #1f2937;
    line-height: 1.38;
  }
  .skill-row {
    margin-bottom: 1.5px;
  }
  .skill-row strong {
    color: #0f172a;
  }

  /* Projects & Experience */
  .proj-item {
    margin-bottom: 4.5px;
  }
  .proj-item:last-child {
    margin-bottom: 0;
  }
  .proj-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .proj-name {
    font-weight: 700;
    font-size: 8.85pt;
    color: #0f172a;
  }
  .proj-stack {
    font-weight: 600;
    font-size: 8pt;
    color: #334155;
  }
  .proj-links {
    font-size: 7.9pt;
    white-space: nowrap;
  }
  .bullets {
    margin-left: 14px;
    margin-top: 1.5px;
  }
  .bullets li {
    margin-bottom: 1px;
    font-size: 8.4pt;
    color: #1f2937;
  }
</style>
</head>
<body>

  <!-- HEADER -->
  <header class="header">
    <h1>VIGHNESH KULKARNI</h1>
    <div class="subtitle">Software Developer &bull; AI &amp; Full-Stack Engineer (B.Tech Computer Engineering)</div>
    <div class="contact-line">
      Pune, Maharashtra, India
      <span class="sep">|</span>
      <a href="tel:+917391010883">+91-7391010883</a>
      <span class="sep">|</span>
      <a href="mailto:vighneshkulkarni897530@gmail.com">vighneshkulkarni897530@gmail.com</a>
      <br />
      LinkedIn: <a href="https://www.linkedin.com/in/vighnesh-kulkarni-609730389">linkedin.com/in/vighnesh-kulkarni-609730389</a>
      <span class="sep">|</span>
      GitHub: <a href="https://github.com/vighneshkulkarni897530-svg">github.com/vighneshkulkarni897530-svg</a>
      <span class="sep">|</span>
      Portfolio: <a href="https://github.com/vighneshkulkarni897530-svg/portfolio-">Portfolio Source</a>
    </div>
  </header>

  <!-- PROFESSIONAL SUMMARY -->
  <section class="section">
    <div class="section-title">Professional Summary</div>
    <p class="summary">
      High-achieving Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Semester 3</strong>) specializing in full-stack web engineering, AI/LLM application development, and secure API design. Proven track record shipping production web applications with <strong>Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB</strong>. NASSCOM AI Specialist (BFSI) certified and Smart India Hackathon (SIH) participant focused on building reliable, scalable software products that solve real-world business and civic challenges.
    </p>
  </section>

  <!-- EDUCATION -->
  <section class="section">
    <div class="section-title">Education</div>
    <div class="entry">
      <div class="entry-row">
        <span class="entry-title">Dr. D. Y. Patil College of Engineering and Innovation, Pune — B.Tech in Computer Engineering</span>
        <span class="entry-meta-right">2025 – 2029 (Pursuing)</span>
      </div>
      <div class="entry-sub">
        <strong>CGPA: 9.44 / 10</strong> (Sem 3: <strong>10.00 SGPA</strong> &bull; First Year (2025–2026): <strong>9.18 CGPA</strong> [Sem 1: 9.41, Sem 2: 8.95]) | Coursework: DSA, OOP (C++, Java), DBMS &amp; SQL, OS, Networks &amp; Security
      </div>
    </div>
    <div class="entry">
      <div class="entry-row">
        <span class="entry-title">Sadguru Gadage Maharaj College (SGM), Karad — Higher Secondary Certificate (HSC, Science PCM)</span>
        <span class="entry-meta-right">2023 – 2025 | 71.83%</span>
      </div>
    </div>
    <div class="entry">
      <div class="entry-row">
        <span class="entry-title">Nehru Vidyalaya, Hingangaon Bk — Secondary School Certificate (SSC, Class X)</span>
        <span class="entry-meta-right">Maharashtra State Board | 88.40%</span>
      </div>
    </div>
  </section>

  <!-- TECHNICAL SKILLS -->
  <section class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skills-list">
      <div class="skill-row"><strong>Programming Languages:</strong> Python, TypeScript, JavaScript (ES6+), C++, C, SQL</div>
      <div class="skill-row"><strong>Frontend Development:</strong> React, Next.js (App Router, SSR/SSG), Tailwind CSS, HTML5, CSS3, Three.js / WebGL</div>
      <div class="skill-row"><strong>Backend &amp; APIs:</strong> FastAPI, Node.js, Express.js, REST APIs, Zod Validation, JWT &amp; Bcrypt Authentication</div>
      <div class="skill-row"><strong>Databases &amp; ORM:</strong> PostgreSQL, Prisma ORM, MongoDB, Firebase Firestore</div>
      <div class="skill-row"><strong>Frameworks, AI &amp; Tools:</strong> Framer Motion, Generative AI, Groq Llama Inference, Prompt Engineering, LLM Guardrails, Git, GitHub, VS Code, Vercel, Docker, Postman</div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section class="section">
    <div class="section-title">Engineering Projects</div>

    <div class="proj-item">
      <div class="proj-top">
        <div><span class="proj-name">LeakLock AI / PromptShield</span> <span class="proj-stack">— Next.js, TypeScript, FastAPI, Python, PostgreSQL (VORTEXA 3.0)</span></div>
        <div class="proj-links"><a href="https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/">Live Demo</a> &bull; <a href="https://github.com/vighneshkulkarni897530-svg/promptshield">GitHub</a></div>
      </div>
      <ul class="bullets">
        <li>Engineered an AI security firewall inspecting inbound LLM prompts and outbound responses to intercept prompt injections, jailbreaks, and PII/credential leakage before downstream execution, backed by PostgreSQL audit logging.</li>
      </ul>
    </div>

    <div class="proj-item">
      <div class="proj-top">
        <div><span class="proj-name">FinNews AI (Financial News Simplifier)</span> <span class="proj-stack">— React, TypeScript, FastAPI, Python, Groq AI</span></div>
        <div class="proj-links"><a href="https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/">Live Demo</a> &bull; <a href="https://github.com/vighneshkulkarni897530-svg/finnews-ai">GitHub</a></div>
      </div>
      <ul class="bullets">
        <li>Built a FastAPI + Groq Llama inference pipeline that converts complex financial articles and earnings filings into concise executive summaries, sentiment tags (Bullish/Bearish/Neutral), and jargon explanations.</li>
      </ul>
    </div>

    <div class="proj-item">
      <div class="proj-top">
        <div><span class="proj-name">RentHub 2.0 (Peer-to-Peer Rental Marketplace)</span> <span class="proj-stack">— Next.js, TypeScript, MongoDB, Node.js, Tailwind CSS</span></div>
        <div class="proj-links"><a href="https://rent-hub2-0.vercel.app/">Live Demo</a> &bull; <a href="https://github.com/vighneshkulkarni897530-svg/renthub">GitHub</a></div>
      </div>
      <ul class="bullets">
        <li>Architected a full-stack multi-vendor rental marketplace with searchable category catalogs, interactive date-range booking, deposit calculation, and end-to-end order lifecycle management.</li>
      </ul>
    </div>

    <div class="proj-item">
      <div class="proj-top">
        <div><span class="proj-name">Voice of Village &amp; Sketch AI</span> <span class="proj-stack">— Next.js, TypeScript, Node.js, Python / Image Processing</span></div>
        <div class="proj-links"><a href="https://voice-of-village123.vercel.app/">Voice of Village</a> &bull; <a href="https://github.com/vighneshkulkarni897530-svg/voice-of-village">GitHub</a></div>
      </div>
      <ul class="bullets">
        <li>Developed a bilingual (Marathi/English) civic grievance platform for Maharashtra Gram Panchayats with token tracking and SLAs, alongside <strong>Sketch AI</strong> to convert user-uploaded photos into sketch-style artwork.</li>
      </ul>
    </div>

    <div class="proj-item">
      <div class="proj-top">
        <div><span class="proj-name">3D ULPIN Twin, 8086 Simulator, Railway &amp; Restaurant Portals</span> <span class="proj-stack">— Next.js, Three.js, React, TS</span></div>
        <div class="proj-links"><a href="https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/">3D ULPIN</a> &bull; <a href="https://8086-microprocessor-architecture.vercel.app/">8086</a> &bull; <a href="https://railwaytrainschedule.vercel.app/">Railway</a> &bull; <a href="https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2">Restaurant</a></div>
      </div>
      <ul class="bullets">
        <li>Shipped four live production web apps: an interactive 3D WebGL cadastral land parcel twin mapped to ULPIN IDs, a visual Intel 8086 assembly/register simulator, a live train schedule tracker, and a QR table-ordering restaurant KOT portal.</li>
      </ul>
    </div>
  </section>

  <!-- PRACTICAL EXPERIENCE & HACKATHONS -->
  <section class="section">
    <div class="section-title">Practical Experience, Virtual Internships &amp; Hackathons</div>
    <ul class="bullets">
      <li><strong>AI Specialist — BFSI Virtual Internship | NASSCOM FutureSkills Prime &amp; SmartBridge (Oct 2026):</strong> Completed hands-on AI training applied to financial risk analytics and banking fraud detection workflows (ID: <em>VIP-BFSI-2026-0059</em>).</li>
      <li><strong>Smart India Hackathon (SIH) Participant | Ministry of Education &amp; AICTE:</strong> Collaborated in a multidisciplinary engineering team to design system APIs and scalable prototypes addressing national civic problem statements.</li>
      <li><strong>VORTEXA 3.0 12-Hour National Hackathon &amp; EUREKA! 2026 (DYP &amp; Zeal):</strong> Rapidly architected, deployed, and pitched full-stack and AI security prototypes to technical evaluation panels.</li>
    </ul>
  </section>

  <!-- CERTIFICATIONS & ADDITIONAL INFORMATION -->
  <section class="section" style="margin-bottom:0">
    <div class="section-title">Certifications &amp; Additional Information</div>
    <ul class="bullets">
      <li><strong>Certifications:</strong> C &amp; C++ Programming — Grade A+ (Imarticus Learning &amp; NSDC, May 2026) | Introduction to Python (Pearson &amp; LinkedIn Learning, Nov 2026) | Digital Marketing in the AI Era — 84% Elite (NPTEL &amp; IIT Madras, Sep 2026) | Business Communication — Grade A+ (Imarticus Learning &amp; NSDC, Jan 2026).</li>
      <li><strong>Soft Skills &amp; Languages:</strong> Problem Solving, Analytical Thinking, Teamwork, Technical Communication, Rapid Prototyping | Fluent in English, Marathi, and Hindi.</li>
    </ul>
  </section>

</body>
</html>`;
}

function generateResumePDF() {
  const chromePaths = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];

  const browserExe = chromePaths.find((p) => fs.existsSync(p));
  if (!browserExe) {
    throw new Error("Chrome or Edge executable not found for PDF rendering.");
  }

  const tempHtmlPath = path.join(os.tmpdir(), `vighnesh_resume_${Date.now()}.html`);
  const outputPdfPath = path.join(__dirname, "..", "public", "resume.pdf");

  const publicDir = path.dirname(outputPdfPath);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  fs.writeFileSync(tempHtmlPath, buildResumeHtml(), "utf-8");

  try {
    const fileUrl = `file:///${tempHtmlPath.replace(/\\/g, "/")}`;
    execFileSync(
      browserExe,
      [
        "--headless",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        `--print-to-pdf=${outputPdfPath}`,
        fileUrl,
      ],
      { stdio: "pipe" }
    );
    const stats = fs.statSync(outputPdfPath);
    console.log(`Generated ATS-ready resume PDF at ${outputPdfPath} (${stats.size} bytes)`);
  } finally {
    if (fs.existsSync(tempHtmlPath)) {
      fs.unlinkSync(tempHtmlPath);
    }
  }
}

generateResumePDF();

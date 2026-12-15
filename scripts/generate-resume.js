const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

function buildResumeHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Vighnesh Kulkarni - Software & AI Developer Resume</title>
<style>
  @page {
    size: A4;
    margin: 10mm 12mm;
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
    font-size: 9.2pt;
    line-height: 1.36;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a {
    color: #1d4ed8;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }

  /* Header */
  .header {
    border-bottom: 2px solid #1e293b;
    padding-bottom: 7px;
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 10px;
  }
  .header-left {
    flex-shrink: 0;
  }
  .header-left h1 {
    font-size: 18.5pt;
    font-weight: 800;
    letter-spacing: 0.4px;
    color: #0f172a;
    line-height: 1.1;
    white-space: nowrap;
  }
  .header-left .role {
    font-size: 9.8pt;
    font-weight: 700;
    color: #4338ca;
    margin-top: 2px;
    white-space: nowrap;
  }
  .header-right {
    text-align: right;
    font-size: 8.1pt;
    color: #334155;
    line-height: 1.45;
  }
  .header-right .sep {
    color: #94a3b8;
    margin: 0 4px;
  }

  /* Section Titles */
  .section {
    margin-bottom: 8px;
  }
  .section-title {
    font-size: 9.5pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: #0f172a;
    border-bottom: 1.2px solid #cbd5e1;
    padding-bottom: 2px;
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .section-title span.accent {
    color: #4338ca;
  }

  /* Summary */
  .summary-text {
    font-size: 8.9pt;
    color: #1f2937;
    text-align: justify;
  }

  /* Skills Grid */
  .skills-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.7pt;
  }
  .skills-table td {
    padding: 1.5px 0;
    vertical-align: top;
  }
  .skills-table td.cat {
    width: 132px;
    font-weight: 700;
    color: #0f172a;
  }
  .skills-table td.vals {
    color: #1f2937;
  }

  /* Projects */
  .project-item {
    margin-bottom: 6px;
  }
  .project-item:last-child {
    margin-bottom: 0;
  }
  .proj-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .proj-title {
    font-weight: 700;
    font-size: 9.3pt;
    color: #0f172a;
  }
  .proj-tech {
    font-weight: 600;
    font-size: 8.2pt;
    color: #4338ca;
  }
  .proj-links {
    font-size: 8.1pt;
    white-space: nowrap;
  }
  .bullets {
    margin-left: 14px;
    margin-top: 2px;
  }
  .bullets li {
    margin-bottom: 1.5px;
    color: #1f2937;
    font-size: 8.7pt;
  }
  .bullets li strong {
    color: #0f172a;
  }

  /* Two-Column Bottom Area for Education & Certifications/Achievements */
  .two-col {
    display: flex;
    gap: 16px;
  }
  .col-left {
    flex: 1.05;
  }
  .col-right {
    flex: 0.95;
  }

  .edu-item {
    margin-bottom: 5px;
  }
  .edu-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .edu-degree {
    font-weight: 700;
    font-size: 9pt;
    color: #0f172a;
  }
  .edu-date {
    font-size: 8.2pt;
    font-weight: 700;
    color: #4338ca;
  }
  .edu-inst {
    font-size: 8.5pt;
    color: #334155;
    font-weight: 600;
  }
  .edu-meta {
    font-size: 8.1pt;
    color: #475569;
    margin-top: 1px;
  }

  .compact-list {
    margin-left: 13px;
    font-size: 8.4pt;
    color: #1f2937;
  }
  .compact-list li {
    margin-bottom: 2px;
  }
</style>
</head>
<body>

  <!-- HEADER -->
  <header class="header">
    <div class="header-left">
      <h1>VIGHNESH KULKARNI</h1>
      <div class="role">AI &amp; Full-Stack Software Developer</div>
    </div>
    <div class="header-right">
      <div>Pune, Maharashtra, India <span class="sep">|</span> <a href="mailto:vighneshkulkarni897530@gmail.com">vighneshkulkarni897530@gmail.com</a></div>
      <div style="white-space: nowrap;">
        GitHub: <a href="https://github.com/vighneshkulkarni897530-svg">vighneshkulkarni897530-svg</a>
        <span class="sep">|</span>
        LinkedIn: <a href="https://www.linkedin.com/in/vighnesh-kulkarni-609730389">vighnesh-kulkarni</a>
      </div>
    </div>
  </header>

  <!-- PROFESSIONAL SUMMARY -->
  <section class="section">
    <div class="section-title"><span class="accent">Professional Summary</span></div>
    <p class="summary-text">
      Results-driven Computer Engineering undergraduate and Full-Stack / AI Developer experienced in designing, building, and deploying scalable web applications, REST APIs, and AI-powered systems. Proven ability to deliver production software with <strong>Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, and Prisma ORM</strong>—including real-time LLM prompt injection defense (&lt;85ms latency, 98.4% detection) and ultra-fast financial summarization pipelines. NASSCOM AI Specialist (BFSI) certified and Smart India Hackathon (SIH) participant seeking software engineering internships and full-stack developer roles.
    </p>
  </section>

  <!-- TECHNICAL SKILLS -->
  <section class="section">
    <div class="section-title"><span class="accent">Technical Skills</span></div>
    <table class="skills-table">
      <tr>
        <td class="cat">Languages:</td>
        <td class="vals">Python, TypeScript, JavaScript (ES6+), C++, C, SQL</td>
      </tr>
      <tr>
        <td class="cat">Frontend Engineering:</td>
        <td class="vals">React, Next.js (App Router, SSR/SSG), Tailwind CSS, Framer Motion, Three.js / WebGL, HTML5, CSS3</td>
      </tr>
      <tr>
        <td class="cat">Backend &amp; Security:</td>
        <td class="vals">FastAPI, Node.js, Express.js, REST APIs, Zod Validation, JWT &amp; Bcrypt Auth, LLM Prompt Guardrails</td>
      </tr>
      <tr>
        <td class="cat">Databases &amp; ORM:</td>
        <td class="vals">PostgreSQL, Prisma ORM, MongoDB, Firebase Firestore</td>
      </tr>
      <tr>
        <td class="cat">AI, Cloud &amp; DevOps:</td>
        <td class="vals">Generative AI, Groq Llama Inference, Prompt Engineering, Git, GitHub, Vercel, Docker, Postman</td>
      </tr>
    </table>
  </section>

  <!-- ENGINEERING PROJECTS -->
  <section class="section">
    <div class="section-title"><span class="accent">Key Engineering Projects</span></div>

    <div class="project-item">
      <div class="proj-header">
        <div>
          <span class="proj-title">LeakLock AI / PromptShield — LLM Security Firewall</span>
          <span class="proj-tech"> | Next.js, TypeScript, FastAPI, PostgreSQL</span>
        </div>
        <div class="proj-links">
          <a href="https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/">Live Demo</a> &bull;
          <a href="https://github.com/vighneshkulkarni897530-svg/promptshield">GitHub</a>
        </div>
      </div>
      <ul class="bullets">
        <li>Engineered an inbound/outbound LLM security gateway detecting prompt injections, jailbreaks, and PII/API-token leakage with <strong>98.4% threat detection rate</strong> and <strong>&lt;85ms inspection latency</strong>.</li>
        <li>Built a real-time security telemetry dashboard in Next.js/TypeScript backed by PostgreSQL audit logging and configurable enforcement rules for the VORTEXA 3.0 National Hackathon.</li>
      </ul>
    </div>

    <div class="project-item">
      <div class="proj-header">
        <div>
          <span class="proj-title">FinNews AI — Financial News &amp; Sentiment Engine</span>
          <span class="proj-tech"> | React, TypeScript, FastAPI, Python, Groq AI</span>
        </div>
        <div class="proj-links">
          <a href="https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/">Live Demo</a> &bull;
          <a href="https://github.com/vighneshkulkarni897530-svg/finnews-ai">GitHub</a>
        </div>
      </div>
      <ul class="bullets">
        <li>Architected a FastAPI microservice integrating Groq Llama inference to distill dense earnings reports into 3-bullet executive takeaways and Bullish/Bearish/Neutral sentiment tags in <strong>&lt;1.2 seconds</strong>.</li>
        <li>Reduced financial jargon complexity by <strong>70%</strong> and built an interactive contextual Q&amp;A reader UI deployed on Vercel.</li>
      </ul>
    </div>

    <div class="project-item">
      <div class="proj-header">
        <div>
          <span class="proj-title">RentHub 2.0 — Multi-Vendor Rental Marketplace</span>
          <span class="proj-tech"> | Next.js, TypeScript, MongoDB, Node.js</span>
        </div>
        <div class="proj-links">
          <a href="https://rent-hub2-0.vercel.app/">Live Demo</a> &bull;
          <a href="https://github.com/vighneshkulkarni897530-svg/renthub">GitHub</a>
        </div>
      </div>
      <ul class="bullets">
        <li>Developed a full-stack marketplace supporting vendor onboarding, calendar availability scheduling, deposit calculation, and end-to-end order lifecycle states with <strong>&lt;120ms search latency</strong>.</li>
      </ul>
    </div>

    <div class="project-item">
      <div class="proj-header">
        <div>
          <span class="proj-title">3D Cadastre ULPIN Twin &amp; Full-Stack Web Portals</span>
          <span class="proj-tech"> | Next.js, Three.js / WebGL, React</span>
        </div>
        <div class="proj-links">
          <a href="https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/">3D ULPIN</a> &bull;
          <a href="https://railwaytrainschedule.vercel.app/">Railway</a> &bull;
          <a href="https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2">Restaurant</a>
        </div>
      </div>
      <ul class="bullets">
        <li>Delivered a <strong>60 FPS 3D WebGL</strong> cadastral land parcel twin mapped to 14-digit ULPIN identifiers, a <strong>&lt;50ms</strong> live Railway Schedule lookup app, a Table-QR Restaurant KOT ordering portal, and an Intel 8086 CPU Visualizer.</li>
      </ul>
    </div>
  </section>

  <!-- TRAINING & HACKATHON EXPERIENCE -->
  <section class="section">
    <div class="section-title"><span class="accent">Industry Training, Hackathons &amp; Leadership</span></div>
    <ul class="compact-list">
      <li><strong>AI Specialist — BFSI Virtual Intern | NASSCOM FutureSkills Prime &amp; SmartBridge (Oct 2026):</strong> Applied machine learning and data analytics workflows to financial risk assessment and banking fraud detection scenarios (Credential: <em>VIP-BFSI-2026-0059</em>).</li>
      <li><strong>Smart India Hackathon (SIH) Participant | Ministry of Education &amp; AICTE:</strong> Engineered scalable civic-tech prototype (<em>Voice of Village</em>) with bilingual Marathi/English interface, role-based Panchayat dashboard, and SLA ticket tracking.</li>
      <li><strong>Competitive Hackathons &amp; Symposiums:</strong> Built and pitched real-time prototypes at <strong>VORTEXA 3.0 12-Hour National Hackathon</strong> (DYP DPU), <strong>DYP EUREKA! 2026</strong>, and <strong>Zeal EUREKA! 2026</strong> technical forums.</li>
    </ul>
  </section>

  <!-- BOTTOM 2-COLUMN SECTION: EDUCATION + CERTIFICATIONS -->
  <div class="two-col">
    <div class="col-left">
      <section class="section" style="margin-bottom:0">
        <div class="section-title"><span class="accent">Education</span></div>
        <div class="edu-item">
          <div class="edu-row">
            <span class="edu-degree">B.Tech in Computer Engineering</span>
            <span class="edu-date">2025 – Pursuing</span>
          </div>
          <div class="edu-inst">Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune</div>
          <div class="edu-meta">Coursework: DSA, OOP (C++/Java), DBMS &amp; SQL, OS, Computer Networks &amp; Security, AI &amp; ML.</div>
        </div>
        <div class="edu-item" style="margin-bottom:0">
          <div class="edu-row">
            <span class="edu-degree">Higher Secondary Certificate (HSC — PCM)</span>
            <span class="edu-date">2023 – 2025</span>
          </div>
          <div class="edu-inst">SGM College, Karad (Sadguru Gadage Maharaj College)</div>
          <div class="edu-meta">Grade: <strong>Distinction</strong> | Physics, Chemistry, Mathematics &amp; CS Foundations.</div>
        </div>
      </section>
    </div>

    <div class="col-right">
      <section class="section" style="margin-bottom:0">
        <div class="section-title"><span class="accent">Verified Certifications</span></div>
        <ul class="compact-list">
          <li><strong>C &amp; C++ Programming (Grade: A+)</strong> — Imarticus Learning &amp; NSDC (<em>May 2026</em>)</li>
          <li><strong>Introduction to Python</strong> — Pearson &amp; LinkedIn Learning (<em>Nov 2026</em>)</li>
          <li><strong>Digital Marketing in the AI Era (84% Elite)</strong> — NPTEL &amp; IIT Madras (<em>Sep 2026</em>)</li>
          <li><strong>Business Communication (Grade: A+)</strong> — Imarticus Learning &amp; NSDC (<em>Jan 2026</em>)</li>
        </ul>
      </section>
    </div>
  </div>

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

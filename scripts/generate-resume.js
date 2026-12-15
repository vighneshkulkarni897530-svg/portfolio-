const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

function buildResumeHtml(avatarBase64) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Vighnesh Kulkarni - Software &amp; AI Developer Resume (2 Pages)</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 210mm;
    font-family: "Segoe UI", "Inter", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    background: #ffffff;
    color: #1e293b;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a {
    color: inherit;
    text-decoration: none;
  }

  .page {
    display: flex;
    width: 210mm;
    height: 296.8mm;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .page:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  /* LEFT NAVY SIDEBAR */
  .sidebar {
    width: 34.5%;
    height: 296.8mm;
    background-color: #153063;
    color: #ffffff;
    padding: 24px 18px 20px 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }

  .avatar-container {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
  }
  .avatar-ring {
    width: 124px;
    height: 124px;
    border-radius: 50%;
    overflow: hidden;
    border: 3px solid rgba(255, 255, 255, 0.28);
    background: #0f234a;
  }
  .avatar-ring img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }

  .sb-section {
    margin-bottom: 18px;
  }
  .sb-section:last-child {
    margin-bottom: 0;
  }
  .sb-title {
    font-size: 10.8pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.9px;
    color: #ffffff;
    border-bottom: 1.5px solid rgba(255, 255, 255, 0.22);
    padding-bottom: 4px;
    margin-bottom: 9px;
  }

  /* Contact rows */
  .contact-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 7.4pt;
    line-height: 1.35;
    color: #e2e8f0;
    overflow-wrap: break-word;
  }
  .contact-icon {
    width: 12px;
    height: 12px;
    flex-shrink: 0;
    margin-top: 2px;
    color: #93c5fd;
  }

  /* Education blocks in sidebar */
  .sb-edu-item {
    margin-bottom: 13px;
  }
  .sb-edu-item:last-child {
    margin-bottom: 0;
  }
  .sb-edu-year {
    font-size: 8pt;
    font-weight: 700;
    color: #bfdbfe;
  }
  .sb-edu-inst {
    font-size: 8.4pt;
    font-weight: 800;
    text-transform: uppercase;
    color: #ffffff;
    line-height: 1.28;
    margin-top: 2px;
  }
  .sb-edu-bullets {
    margin-left: 13px;
    margin-top: 4px;
    font-size: 7.8pt;
    color: #e2e8f0;
    line-height: 1.38;
  }
  .sb-edu-bullets li {
    margin-bottom: 2px;
  }

  /* Sidebar Lists */
  .sb-list {
    margin-left: 13px;
    font-size: 8pt;
    color: #e2e8f0;
    line-height: 1.42;
  }
  .sb-list li {
    margin-bottom: 4.5px;
  }
  .sb-list strong {
    color: #ffffff;
  }

  .sb-badge-box {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 6px;
    padding: 9px 10px;
    font-size: 7.8pt;
    line-height: 1.42;
    color: #e2e8f0;
  }
  .sb-badge-box strong {
    color: #ffffff;
    display: block;
    margin-bottom: 2px;
  }

  /* RIGHT MAIN CONTENT */
  .main {
    width: 65.5%;
    height: 296.8mm;
    background: #ffffff;
    padding: 26px 24px 20px 24px;
    display: flex;
    flex-direction: column;
  }

  .main-header {
    margin-bottom: 16px;
  }
  .main-header h1 {
    font-size: 22pt;
    font-weight: 900;
    letter-spacing: 0.6px;
    color: #153063;
    text-transform: uppercase;
    line-height: 1.08;
  }
  .main-header .role-subtitle {
    font-size: 10pt;
    font-weight: 600;
    letter-spacing: 1px;
    color: #334155;
    text-transform: uppercase;
    margin-top: 4px;
  }
  .header-rule {
    width: 54px;
    height: 3px;
    background: #153063;
    margin-top: 8px;
  }

  .main-section {
    margin-bottom: 15px;
  }
  .main-section:last-child {
    margin-bottom: 0;
  }
  .main-section-title {
    font-size: 10.6pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.7px;
    color: #0f172a;
    border-bottom: 1.2px solid #e2e8f0;
    padding-bottom: 3px;
    margin-bottom: 8px;
  }

  .profile-text {
    font-size: 8.6pt;
    line-height: 1.46;
    color: #334155;
  }

  /* Timeline Experience & Projects */
  .timeline {
    position: relative;
    padding-left: 16px;
    margin-left: 4px;
  }
  .timeline::before {
    content: "";
    position: absolute;
    left: 3.5px;
    top: 5px;
    bottom: 6px;
    width: 1.5px;
    background: #153063;
  }

  .tl-item {
    position: relative;
    margin-bottom: 11px;
  }
  .tl-item:last-child {
    margin-bottom: 0;
  }
  .tl-dot {
    position: absolute;
    left: -16px;
    top: 3.5px;
    width: 8.5px;
    height: 8.5px;
    border-radius: 50%;
    background: #153063;
  }
  .tl-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .tl-title {
    font-size: 9.2pt;
    font-weight: 800;
    color: #0f172a;
  }
  .tl-date {
    font-size: 7.9pt;
    font-weight: 700;
    color: #153063;
    white-space: nowrap;
  }
  .tl-sub {
    font-size: 8pt;
    font-weight: 600;
    color: #153063;
    margin-top: 1px;
  }
  .tl-urls {
    font-size: 7.3pt;
    color: #1e40af;
    margin-top: 2px;
    margin-bottom: 3px;
    line-height: 1.35;
    word-break: break-all;
  }
  .tl-urls strong {
    color: #334155;
  }
  .tl-urls a:hover {
    text-decoration: underline;
  }
  .tl-bullets {
    margin-left: 14px;
    font-size: 8.1pt;
    line-height: 1.38;
    color: #334155;
  }
  .tl-bullets li {
    margin-bottom: 2px;
  }

  /* Bottom 2-column Certifications Grid */
  .cert-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px 14px;
    margin-top: 4px;
  }
  .cert-card {
    border-left: 2.5px solid #153063;
    padding-left: 8px;
  }
  .cert-item-title {
    font-size: 8.2pt;
    font-weight: 700;
    color: #0f172a;
  }
  .cert-item-sub {
    font-size: 7.5pt;
    color: #475569;
    margin-top: 1px;
  }

  .page-tag {
    font-size: 7.2pt;
    color: #94a3b8;
    text-align: right;
    margin-top: auto;
    padding-top: 6px;
  }
  .sb-page-tag {
    font-size: 7.2pt;
    color: rgba(255, 255, 255, 0.45);
    margin-top: auto;
    padding-top: 6px;
  }
</style>
</head>
<body>

  <!-- ======================== PAGE 1 ======================== -->
  <div class="page">
    <aside class="sidebar">
      <div class="avatar-container">
        <div class="avatar-ring">
          ${avatarBase64 ? `<img src="${avatarBase64}" alt="Vighnesh Kulkarni" />` : ""}
        </div>
      </div>

      <!-- CONTACT -->
      <div class="sb-section">
        <div class="sb-title">Contact</div>

        <div class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>
          <a href="tel:+917391010883">+91-7391010883</a>
        </div>

        <div class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          <a href="mailto:vighneshkulkarni897530@gmail.com">vighneshkulkarni897530@gmail.com</a>
        </div>

        <div class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>
          <span>Pune, Maharashtra, India</span>
        </div>

        <div class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
          <a href="https://www.linkedin.com/in/vighnesh-kulkarni-609730389">linkedin.com/in/vighnesh-kulkarni-609730389</a>
        </div>

        <div class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/></svg>
          <a href="https://github.com/vighneshkulkarni897530-svg">github.com/vighneshkulkarni897530-svg</a>
        </div>

        <div class="contact-item" style="margin-bottom:0">
          <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
          <a href="https://github.com/vighneshkulkarni897530-svg/portfolio-">github.com/vighneshkulkarni897530-svg/portfolio-</a>
        </div>
      </div>

      <!-- EDUCATION -->
      <div class="sb-section">
        <div class="sb-title">Education</div>

        <div class="sb-edu-item">
          <div class="sb-edu-year">2025 – 2029 (Pursuing)</div>
          <div class="sb-edu-inst">Dr. D. Y. Patil College of Engineering and Innovation, Pune</div>
          <ul class="sb-edu-bullets">
            <li>B.Tech Computer Engineering</li>
            <li><strong>CGPA: 9.44 / 10</strong> (Sem 3: <strong>10.00 SGPA</strong>)</li>
            <li>1st Yr (2025–2026): <strong>9.18 CGPA</strong></li>
            <li>Sem 1: 9.41 SGPA &bull; Sem 2: 8.95 SGPA</li>
          </ul>
        </div>

        <div class="sb-edu-item">
          <div class="sb-edu-year">2023 – 2025</div>
          <div class="sb-edu-inst">Sadguru Gadage Maharaj College (SGM), Karad</div>
          <ul class="sb-edu-bullets">
            <li>HSC (Class XII, Science PCM)</li>
            <li>Maharashtra Board &bull; <strong>71.83%</strong></li>
          </ul>
        </div>

        <div class="sb-edu-item">
          <div class="sb-edu-year">Maharashtra State Board</div>
          <div class="sb-edu-inst">Nehru Vidyalaya, Hingangaon Bk</div>
          <ul class="sb-edu-bullets">
            <li>SSC (Class X) &bull; Score: <strong>88.40%</strong></li>
          </ul>
        </div>
      </div>

      <!-- LANGUAGES -->
      <div class="sb-section">
        <div class="sb-title">Languages</div>
        <ul class="sb-list">
          <li><strong>English:</strong> Fluent</li>
          <li><strong>Marathi:</strong> Native</li>
          <li><strong>Hindi:</strong> Fluent</li>
        </ul>
      </div>

      <div class="sb-page-tag">Page 1 of 2</div>
    </aside>

    <main class="main">
      <div class="main-header">
        <h1>Vighnesh Kulkarni</h1>
        <div class="role-subtitle">Software Developer &bull; AI &amp; Full-Stack Engineer</div>
        <div class="header-rule"></div>
      </div>

      <!-- PROFILE -->
      <div class="main-section">
        <div class="main-section-title">Career Profile</div>
        <p class="profile-text">
          High-achieving Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Semester 3</strong>) specializing in full-stack software engineering, AI/LLM integration, and secure backend architecture. Experienced in taking products from system design to production deployment using <strong>Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB</strong>. NASSCOM AI Specialist (BFSI) certified and Smart India Hackathon (SIH) participant seeking software developer internships and engineering placements.
        </p>
      </div>

      <!-- ENGINEERING PROJECTS PART 1 -->
      <div class="main-section">
        <div class="main-section-title">Engineering Projects (Production &amp; Portfolio Systems)</div>

        <div class="timeline">
          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">1. LeakLock AI / PromptShield — LLM Security Firewall</span>
              <span class="tl-date">VORTEXA 3.0</span>
            </div>
            <div class="tl-sub">Next.js, TypeScript, FastAPI, Python, PostgreSQL, Tailwind CSS</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/">https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/promptshield">https://github.com/vighneshkulkarni897530-svg/promptshield</a>
            </div>
            <ul class="tl-bullets">
              <li>Architected an inbound/outbound LLM safeguard gateway inspecting prompts and model outputs to intercept prompt injections, jailbreaks, and PII/API-token exposure.</li>
              <li>Built a real-time security dashboard backed by PostgreSQL audit logging and configurable enforcement rules.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">2. FinNews AI — Financial News Simplifier &amp; Sentiment Analyzer</span>
              <span class="tl-date">AI &amp; FinTech</span>
            </div>
            <div class="tl-sub">React, TypeScript, FastAPI, Python, Groq AI, Tailwind CSS</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/">https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/finnews-ai">https://github.com/vighneshkulkarni897530-svg/finnews-ai</a>
            </div>
            <ul class="tl-bullets">
              <li>Engineered a FastAPI microservice integrating Groq Llama inference to distill dense financial filings into 3-bullet summaries, jargon definitions, and Bullish/Bearish/Neutral sentiment indicators.</li>
              <li>Designed a contextual Q&amp;A article reader interface deployed on Vercel for retail market analysis.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">3. RentHub 2.0 — Multi-Vendor Rental Marketplace</span>
              <span class="tl-date">Full-Stack</span>
            </div>
            <div class="tl-sub">Next.js, TypeScript, MongoDB, Node.js, Tailwind CSS</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://rent-hub2-0.vercel.app/">https://rent-hub2-0.vercel.app/</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/renthub">https://github.com/vighneshkulkarni897530-svg/renthub</a>
            </div>
            <ul class="tl-bullets">
              <li>Built a full-stack marketplace connecting local equipment owners and renters with vendor onboarding, multi-category filtering, availability calendar booking, and security deposit calculation.</li>
              <li>Implemented MongoDB schemas tracking complete booking states from request to inspection.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">4. 3D Cadastre &amp; ULPIN Digital Twin</span>
              <span class="tl-date">3D &amp; Geospatial</span>
            </div>
            <div class="tl-sub">Next.js, TypeScript, Three.js / WebGL, Tailwind CSS</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/">https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/3d-digital-twin-ulpin">https://github.com/vighneshkulkarni897530-svg/3d-digital-twin-ulpin</a>
            </div>
            <ul class="tl-bullets">
              <li>Developed an interactive 3D WebGL land parcel modeling viewport mapped to 14-digit ULPIN cadastral identifiers with real-time orbit/pan inspection and spatial attribute overlays.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="page-tag">Vighnesh Kulkarni &bull; Resume &bull; Page 1 of 2</div>
    </main>
  </div>

  <!-- ======================== PAGE 2 ======================== -->
  <div class="page">
    <aside class="sidebar">
      <!-- TECHNICAL SKILLS -->
      <div class="sb-section">
        <div class="sb-title">Technical Skills</div>
        <ul class="sb-list">
          <li><strong>Languages:</strong> Python, TypeScript, JavaScript (ES6+), C++, C, SQL</li>
          <li><strong>Frontend:</strong> React, Next.js (App Router, SSR/SSG), Tailwind CSS, Framer Motion, HTML5, CSS3, Three.js / WebGL</li>
          <li><strong>Backend &amp; APIs:</strong> FastAPI, Node.js, Express.js, REST APIs, Zod Validation, JWT &amp; Bcrypt Authentication</li>
          <li><strong>Databases &amp; ORM:</strong> PostgreSQL, Prisma ORM, MongoDB, Firebase Firestore</li>
          <li><strong>AI &amp; Security:</strong> Generative AI, Groq Llama Inference, Prompt Engineering, LLM Guardrails</li>
          <li><strong>Developer Tools:</strong> Git, GitHub, Visual Studio Code, Vercel, Docker, Postman</li>
        </ul>
      </div>

      <!-- CORE COMPETENCIES & SOFT SKILLS -->
      <div class="sb-section">
        <div class="sb-title">Core Competencies</div>
        <ul class="sb-list">
          <li>Data Structures &amp; Algorithms</li>
          <li>Object-Oriented Programming (C++, Java, Python)</li>
          <li>Database Systems &amp; Query Design</li>
          <li>Operating Systems &amp; Networking</li>
          <li>Problem Solving &amp; Analytical Thinking</li>
          <li>Teamwork &amp; Technical Communication</li>
          <li>Time Management &amp; Rapid Learning</li>
        </ul>
      </div>

      <!-- RELEVANT COURSEWORK -->
      <div class="sb-section">
        <div class="sb-title">Key Coursework</div>
        <ul class="sb-list">
          <li>Data Structures &amp; Algorithms (DSA)</li>
          <li>Object-Oriented Programming</li>
          <li>Database Management Systems (DBMS)</li>
          <li>Operating Systems Architecture</li>
          <li>Computer Networks &amp; Security</li>
          <li>Artificial Intelligence &amp; ML</li>
        </ul>
      </div>

      <!-- TARGET ROLES -->
      <div class="sb-section">
        <div class="sb-title">Availability</div>
        <div class="sb-badge-box">
          <strong>Target Roles</strong>
          Software Engineer Intern, Full-Stack Developer, AI / LLM Application Engineer.<br /><br />
          Available immediately for Summer/Winter internships, part-time engineering collaborations, and campus placements across India &amp; Remote.
        </div>
      </div>

      <div class="sb-page-tag">Page 2 of 2</div>
    </aside>

    <main class="main">
      <!-- ENGINEERING PROJECTS PART 2 -->
      <div class="main-section">
        <div class="main-section-title">Engineering Projects (Continued)</div>

        <div class="timeline">
          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">5. Voice of Village (Gram Panchayat Grievance Portal)</span>
              <span class="tl-date">Civic Governance</span>
            </div>
            <div class="tl-sub">Next.js, TypeScript, Tailwind CSS, Node.js</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://voice-of-village123.vercel.app/">https://voice-of-village123.vercel.app/</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/voice-of-village">https://github.com/vighneshkulkarni897530-svg/voice-of-village</a>
            </div>
            <ul class="tl-bullets">
              <li>Created a bilingual (Marathi &amp; English) civic grievance redressal portal empowering rural residents to file geo-tagged infrastructure complaints and track status via unique tokens and SLAs.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">6. 8086 Microprocessor Architecture Simulator</span>
              <span class="tl-date">Systems Simulator</span>
            </div>
            <div class="tl-sub">React, TypeScript, Tailwind CSS, WebAssembly</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://8086-microprocessor-architecture.vercel.app/">https://8086-microprocessor-architecture.vercel.app/</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/8086-microprocessor-architecture">https://github.com/vighneshkulkarni897530-svg/8086-microprocessor-architecture</a>
            </div>
            <ul class="tl-bullets">
              <li>Built an educational CPU visualizer modeling Intel 8086 Execution/Bus units, general-purpose &amp; segment registers, status flags, and step-by-step assembly execution.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">7. Railway Train Schedule System</span>
              <span class="tl-date">Transit Web App</span>
            </div>
            <div class="tl-sub">React, TypeScript, Tailwind CSS, Vercel</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://railwaytrainschedule.vercel.app/">https://railwaytrainschedule.vercel.app/</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/railwaytrainschedule">https://github.com/vighneshkulkarni897530-svg/railwaytrainschedule</a>
            </div>
            <ul class="tl-bullets">
              <li>Developed a mobile-first transit timetable application featuring instant search by train number/station, intermediate stop timelines, and platform assignments.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">8. Restaurant Management &amp; Ordering Platform</span>
              <span class="tl-date">Hospitality Portal</span>
            </div>
            <div class="tl-sub">React, TypeScript, Tailwind CSS, Vercel</div>
            <div class="tl-urls">
              <strong>Live:</strong> <a href="https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2">https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2</a><br />
              <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/restaurant-frontend">https://github.com/vighneshkulkarni897530-svg/restaurant-frontend</a>
            </div>
            <ul class="tl-bullets">
              <li>Engineered a table-QR digital menu, live cart &amp; billing engine, item customization controls, and Kitchen Order Ticket (KOT) operational dashboard.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">9. Sketch AI &amp; Dynamic Full-Stack Portfolio CMS</span>
              <span class="tl-date">AI &amp; CMS Architecture</span>
            </div>
            <div class="tl-sub">Next.js 15, PostgreSQL, Prisma ORM, Python / AI Image Processing</div>
            <div class="tl-urls">
              <strong>Portfolio Repo:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/portfolio-">https://github.com/vighneshkulkarni897530-svg/portfolio-</a>
            </div>
            <ul class="tl-bullets">
              <li>Created <strong>Sketch AI</strong> converting uploaded photos into sketch-style artwork, plus a 14-model PostgreSQL/Prisma portfolio CMS with JWT admin authentication and multipart file uploads.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- INTERNSHIPS, HACKATHONS & LEADERSHIP -->
      <div class="main-section">
        <div class="main-section-title">Practical Experience, Virtual Internships &amp; Hackathons</div>

        <div class="timeline">
          <div class="tl-item" style="margin-bottom:8px">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">NASSCOM FutureSkills Prime &amp; SmartBridge — AI Specialist (BFSI)</span>
              <span class="tl-date">Oct 2026</span>
            </div>
            <ul class="tl-bullets">
              <li>Completed Virtual Internship applying machine learning and data analytics workflows to financial risk assessment and banking fraud detection scenarios (Credential ID: <strong>VIP-BFSI-2026-0059</strong>).</li>
            </ul>
          </div>

          <div class="tl-item" style="margin-bottom:8px">
            <span class="tl-dot"></span>
            <div class="tl-header">
              <span class="tl-title">Smart India Hackathon (SIH), VORTEXA 3.0 &amp; EUREKA! 2026</span>
              <span class="tl-date">2024 – 2026</span>
            </div>
            <ul class="tl-bullets">
              <li>Selected team participant in <strong>Smart India Hackathon (SIH)</strong>, <strong>VORTEXA 3.0 12-Hour National Hackathon</strong> (DYP DPU), <strong>DYP EUREKA!</strong>, and <strong>Zeal EUREKA!</strong>—designing APIs and pitching working software prototypes.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- CERTIFICATIONS -->
      <div class="main-section" style="margin-bottom:0">
        <div class="main-section-title">Verified Certifications</div>
        <div class="cert-grid">
          <div class="cert-card">
            <div class="cert-item-title">C &amp; C++ Programming (Grade: A+)</div>
            <div class="cert-item-sub">Imarticus Learning &amp; NSDC &bull; May 2026 (ID: MJGGG4U60KBK)</div>
          </div>
          <div class="cert-card">
            <div class="cert-item-title">Introduction to Python</div>
            <div class="cert-item-sub">Pearson &amp; LinkedIn Learning &bull; Nov 2026</div>
          </div>
          <div class="cert-card">
            <div class="cert-item-title">Digital Marketing in AI Era (84% Elite)</div>
            <div class="cert-item-sub">NPTEL &amp; IIT Madras &bull; Sep 2026 (ID: NPTEL26MG139S587502034)</div>
          </div>
          <div class="cert-card">
            <div class="cert-item-title">Business Communication (Grade: A+)</div>
            <div class="cert-item-sub">Imarticus Learning &amp; NSDC &bull; Jan 2026 (ID: 1EHUQA4YMMXAG)</div>
          </div>
        </div>
      </div>

      <div class="page-tag">Vighnesh Kulkarni &bull; Resume &bull; Page 2 of 2</div>
    </main>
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

  const avatarPath = path.join(__dirname, "..", "public", "images", "profile.jpg");
  let avatarBase64 = "";
  if (fs.existsSync(avatarPath)) {
    const imgBuf = fs.readFileSync(avatarPath);
    avatarBase64 = `data:image/jpeg;base64,${imgBuf.toString("base64")}`;
  }

  const tempHtmlPath = path.join(os.tmpdir(), `vighnesh_resume_${Date.now()}.html`);
  const outputPdfPath = path.join(__dirname, "..", "public", "resume.pdf");

  const publicDir = path.dirname(outputPdfPath);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  fs.writeFileSync(tempHtmlPath, buildResumeHtml(avatarBase64), "utf-8");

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
    console.log(`Generated 2-page sidebar resume PDF at ${outputPdfPath} (${stats.size} bytes)`);
  } finally {
    if (fs.existsSync(tempHtmlPath)) {
      fs.unlinkSync(tempHtmlPath);
    }
  }
}

generateResumePDF();

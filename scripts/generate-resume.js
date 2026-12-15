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

  /* LEFT EXECUTIVE NAVY SIDEBAR */
  .sidebar {
    width: 34.5%;
    height: 296.8mm;
    background-color: #0f2547;
    color: #ffffff;
    padding: 20px 16px 14px 18px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .sb-top {
    display: flex;
    flex-direction: column;
    gap: 13px;
  }

  .avatar-container {
    display: flex;
    justify-content: center;
    margin-bottom: 2px;
  }
  .avatar-ring {
    width: 110px;
    height: 110px;
    border-radius: 50%;
    overflow: hidden;
    border: 3px solid rgba(255, 255, 255, 0.3);
    background: #0a1933;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  }
  .avatar-ring img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }

  .sb-section {
    margin-bottom: 0;
  }
  .sb-title {
    font-size: 9.6pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.9px;
    color: #ffffff;
    border-bottom: 1.5px solid rgba(147, 197, 253, 0.35);
    padding-bottom: 3px;
    margin-bottom: 7px;
  }

  /* Contact rows */
  .contact-item {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    margin-bottom: 6px;
    font-size: 7.2pt;
    line-height: 1.32;
    color: #e2e8f0;
  }
  .contact-item:last-child {
    margin-bottom: 0;
  }
  .contact-item a, .contact-item span {
    overflow-wrap: anywhere;
  }
  .contact-icon {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
    margin-top: 1.5px;
    color: #93c5fd;
  }

  /* Education blocks in sidebar */
  .sb-edu-item {
    margin-bottom: 10px;
  }
  .sb-edu-item:last-child {
    margin-bottom: 0;
  }
  .sb-edu-year {
    font-size: 7.4pt;
    font-weight: 700;
    color: #93c5fd;
  }
  .sb-edu-inst {
    font-size: 7.9pt;
    font-weight: 800;
    text-transform: uppercase;
    color: #ffffff;
    line-height: 1.24;
    margin-top: 1.5px;
  }
  .sb-edu-bullets {
    margin-left: 13px;
    margin-top: 3px;
    font-size: 7.4pt;
    color: #e2e8f0;
    line-height: 1.32;
    list-style-type: disc;
  }
  .sb-edu-bullets li {
    margin-bottom: 1.5px;
  }

  /* Sidebar Lists */
  .sb-list {
    margin-left: 13px;
    font-size: 7.5pt;
    color: #e2e8f0;
    line-height: 1.36;
    list-style-type: disc;
  }
  .sb-list li {
    margin-bottom: 3.5px;
  }
  .sb-list li:last-child {
    margin-bottom: 0;
  }
  .sb-list strong {
    color: #ffffff;
  }

  .sb-lang-row {
    display: flex;
    justify-content: space-between;
    font-size: 7.5pt;
    color: #e2e8f0;
    margin-bottom: 3px;
    border-bottom: 1px dashed rgba(255, 255, 255, 0.12);
    padding-bottom: 2px;
  }
  .sb-lang-row:last-child {
    margin-bottom: 0;
    border-bottom: none;
    padding-bottom: 0;
  }
  .sb-lang-row strong {
    color: #ffffff;
  }

  .sb-badge-box {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(147, 197, 253, 0.25);
    border-radius: 5px;
    padding: 8px 9px;
    font-size: 7.4pt;
    line-height: 1.38;
    color: #e2e8f0;
  }
  .sb-badge-box strong {
    color: #ffffff;
    display: block;
    margin-bottom: 2px;
    font-size: 7.7pt;
  }

  .sb-page-tag {
    font-size: 7pt;
    color: rgba(255, 255, 255, 0.48);
    padding-top: 6px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  /* RIGHT WHITE MAIN CONTENT */
  .main {
    width: 65.5%;
    height: 296.8mm;
    background: #ffffff;
    padding: 22px 22px 14px 22px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .main-body {
    display: flex;
    flex-direction: column;
    gap: 11px;
  }

  .main-header {
    padding-bottom: 10px;
    border-bottom: 2px solid #0f2547;
  }
  .main-header h1 {
    font-size: 21pt;
    font-weight: 900;
    letter-spacing: 0.6px;
    color: #0f2547;
    text-transform: uppercase;
    line-height: 1.05;
  }
  .main-header .role-subtitle {
    font-size: 9.2pt;
    font-weight: 700;
    letter-spacing: 1px;
    color: #334155;
    text-transform: uppercase;
    margin-top: 4px;
  }

  .main-section {
    margin-bottom: 0;
  }
  .main-section-title {
    font-size: 9.8pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: #0f2547;
    border-bottom: 1.2px solid #cbd5e1;
    padding-bottom: 3px;
    margin-bottom: 8px;
  }

  .profile-text {
    font-size: 8.2pt;
    line-height: 1.44;
    color: #334155;
  }

  /* Timeline Experience & Projects */
  .timeline {
    position: relative;
    padding-left: 15px;
    margin-left: 3px;
  }
  .timeline::before {
    content: "";
    position: absolute;
    left: 3.5px;
    top: 5px;
    bottom: 6px;
    width: 1.5px;
    background: #cbd5e1;
  }

  .tl-item {
    position: relative;
    margin-bottom: 8.5px;
  }
  .tl-item:last-child {
    margin-bottom: 0;
  }
  .tl-dot {
    position: absolute;
    left: -15px;
    top: 3.5px;
    width: 8.5px;
    height: 8.5px;
    border-radius: 50%;
    background: #ffffff;
    border: 2px solid #0f2547;
  }
  .tl-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .tl-title {
    font-size: 8.8pt;
    font-weight: 800;
    color: #0f172a;
  }
  .tl-date {
    font-size: 7.3pt;
    font-weight: 700;
    color: #0f2547;
    background: #eef2ff;
    padding: 1px 6px;
    border-radius: 3px;
    white-space: nowrap;
  }
  .tl-sub {
    font-size: 7.7pt;
    font-weight: 600;
    color: #1e40af;
    margin-top: 1.5px;
  }
  .tl-urls {
    font-size: 7pt;
    color: #1d4ed8;
    margin-top: 2px;
    margin-bottom: 3px;
    line-height: 1.32;
    overflow-wrap: anywhere;
  }
  .tl-urls strong {
    color: #475569;
  }
  .tl-urls a:hover {
    text-decoration: underline;
  }
  .tl-bullets {
    margin-left: 13px;
    font-size: 7.8pt;
    line-height: 1.36;
    color: #334155;
    list-style-type: disc;
  }
  .tl-bullets li {
    margin-bottom: 1.8px;
  }
  .tl-bullets li:last-child {
    margin-bottom: 0;
  }

  /* Bottom 2-column Certifications Grid */
  .cert-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px 12px;
    margin-top: 2px;
  }
  .cert-card {
    border-left: 2.5px solid #0f2547;
    padding: 2px 0 2px 8px;
    background: #f8fafc;
  }
  .cert-item-title {
    font-size: 7.8pt;
    font-weight: 700;
    color: #0f172a;
  }
  .cert-item-sub {
    font-size: 7pt;
    color: #475569;
    margin-top: 1px;
    line-height: 1.28;
  }
  .cert-item-url {
    font-size: 6.6pt;
    color: #1d4ed8;
    overflow-wrap: anywhere;
    margin-top: 1px;
  }

  .page-tag {
    font-size: 7pt;
    color: #64748b;
    display: flex;
    justify-content: space-between;
    padding-top: 6px;
    border-top: 1px solid #e2e8f0;
  }
</style>
</head>
<body>

  <!-- ======================== PAGE 1 ======================== -->
  <div class="page">
    <aside class="sidebar">
      <div class="sb-top">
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

          <div class="contact-item">
            <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
            <a href="https://github.com/vighneshkulkarni897530-svg/portfolio-">github.com/<wbr>vighneshkulkarni897530-svg/<wbr>portfolio-</a>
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
              <li>Maharashtra State Board &bull; <strong>71.83%</strong></li>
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

        <!-- TECHNICAL SKILLS ON PAGE 1 -->
        <div class="sb-section">
          <div class="sb-title">Technical Skills</div>
          <ul class="sb-list">
            <li><strong>Languages:</strong> Python, TypeScript, JavaScript (ES6+), C++, C, SQL</li>
            <li><strong>Frontend:</strong> React, Next.js (App Router, SSR), Tailwind CSS, Framer Motion, Three.js / WebGL</li>
            <li><strong>Backend:</strong> FastAPI, Node.js, Express.js, REST APIs, Zod, JWT &amp; Bcrypt Auth</li>
            <li><strong>Databases:</strong> PostgreSQL, Prisma ORM, MongoDB, Firebase Firestore</li>
            <li><strong>AI &amp; Security:</strong> Generative AI, Groq Llama Inference, Prompt Guardrails</li>
            <li><strong>Tools:</strong> Git, GitHub, VS Code, Vercel, Docker, Postman</li>
          </ul>
        </div>

        <!-- LANGUAGES -->
        <div class="sb-section">
          <div class="sb-title">Languages</div>
          <div class="sb-lang-row"><strong>English</strong><span>Fluent (Professional)</span></div>
          <div class="sb-lang-row"><strong>Marathi</strong><span>Native</span></div>
          <div class="sb-lang-row"><strong>Hindi</strong><span>Fluent</span></div>
        </div>
      </div>

      <div class="sb-page-tag">Page 1 of 2 &bull; Vighnesh Kulkarni</div>
    </aside>

    <main class="main">
      <div class="main-body">
        <div class="main-header">
          <h1>Vighnesh Kulkarni</h1>
          <div class="role-subtitle">Software Developer &bull; AI &amp; Full-Stack Engineer</div>
        </div>

        <!-- PROFILE -->
        <div class="main-section">
          <div class="main-section-title">Career Summary</div>
          <p class="profile-text">
            High-achieving Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Semester 3</strong>) specializing in full-stack web engineering, AI/LLM security, and scalable backend APIs. Proven track record shipping 9 production web and AI applications from system design to deployment using <strong>Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB</strong>. NASSCOM AI Specialist (BFSI) certified virtual intern and Smart India Hackathon (SIH) participant seeking Software Engineer Intern and Full-Stack Developer opportunities.
          </p>
        </div>

        <!-- ENGINEERING PROJECTS PART 1 -->
        <div class="main-section">
          <div class="main-section-title">Engineering Projects (1 of 2 — AI, FinTech &amp; Cloud Systems)</div>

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
                <li>Architected a bidirectional LLM safeguard gateway inspecting inbound prompts and outbound responses to block prompt injections, jailbreaks, and PII/API-token leaks in real time.</li>
                <li>Built a telemetry dashboard backed by PostgreSQL audit logging, risk scoring rules, and FastAPI webhook handlers for enterprise policy enforcement.</li>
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
                <li>Engineered a low-latency FastAPI service integrating Groq Llama inference to distill dense financial filings into 3-bullet summaries, jargon definitions, and Bullish/Bearish/Neutral sentiment tags.</li>
                <li>Designed an interactive contextual Q&amp;A article reader deployed on Vercel enabling retail investors to query earnings impacts instantaneously.</li>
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
                <li>Built a peer-to-peer rental platform connecting local equipment owners and renters with vendor onboarding, multi-category filtering, availability calendar booking, and deposit calculation.</li>
                <li>Implemented indexed MongoDB document schemas and RESTful API routes managing end-to-end order lifecycles from request to return inspection.</li>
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
                <li>Developed an interactive 3D WebGL land parcel modeling engine mapped to 14-digit ULPIN cadastral identifiers with volumetric floor-wise vertical extrusion.</li>
                <li>Implemented smooth orbit/pan viewport controls, spatial metadata overlays, and search lookup supporting smart urban governance visualization.</li>
              </ul>
            </div>

            <div class="tl-item">
              <span class="tl-dot"></span>
              <div class="tl-header">
                <span class="tl-title">5. Voice of Village (Gram Panchayat Grievance Portal)</span>
                <span class="tl-date">Civic Tech</span>
              </div>
              <div class="tl-sub">Next.js, TypeScript, Tailwind CSS, Node.js</div>
              <div class="tl-urls">
                <strong>Live:</strong> <a href="https://voice-of-village123.vercel.app/">https://voice-of-village123.vercel.app/</a><br />
                <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/voice-of-village">https://github.com/vighneshkulkarni897530-svg/voice-of-village</a>
              </div>
              <ul class="tl-bullets">
                <li>Created a bilingual (Marathi &amp; English) civic grievance redressal portal enabling rural citizens to file geo-tagged infrastructure complaints and track status via unique tokens.</li>
                <li>Implemented Gram Panchayat admin workflows with SLA escalation statuses and transparent resolution history.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="page-tag">
        <span>Vighnesh Kulkarni &bull; Software &amp; AI Developer</span>
        <span>Page 1 of 2</span>
      </div>
    </main>
  </div>

  <!-- ======================== PAGE 2 ======================== -->
  <div class="page">
    <aside class="sidebar">
      <div class="sb-top">
        <!-- CORE COMPETENCIES -->
        <div class="sb-section">
          <div class="sb-title">Core Competencies</div>
          <ul class="sb-list">
            <li>Data Structures &amp; Algorithms (DSA)</li>
            <li>Object-Oriented Programming (C++, Python, Java)</li>
            <li>Relational &amp; NoSQL Database Schema Design</li>
            <li>RESTful API Design &amp; Authentication Security</li>
            <li>LLM Guardrails &amp; Prompt Evaluation</li>
            <li>Responsive UI Engineering &amp; Animation</li>
            <li>Production Cloud Deployment (Vercel &amp; Git)</li>
          </ul>
        </div>

        <!-- RELEVANT COURSEWORK -->
        <div class="sb-section">
          <div class="sb-title">Academic Coursework</div>
          <ul class="sb-list">
            <li>Data Structures &amp; Algorithms</li>
            <li>Object-Oriented Programming &amp; Design</li>
            <li>Database Management Systems (DBMS &amp; SQL)</li>
            <li>Operating Systems &amp; Computer Architecture</li>
            <li>Computer Networks &amp; Cyber Security</li>
            <li>Artificial Intelligence &amp; Machine Learning</li>
            <li>Software Engineering &amp; Testing</li>
          </ul>
        </div>

        <!-- HACKATHONS & HONORS -->
        <div class="sb-section">
          <div class="sb-title">Hackathons &amp; Honors</div>
          <ul class="sb-list">
            <li><strong>Smart India Hackathon (SIH):</strong> Selected National Team Participant</li>
            <li><strong>VORTEXA 3.0 (DYP DPU):</strong> 12-Hour National Hackathon</li>
            <li><strong>DYP EUREKA! 2026:</strong> Engineering Project Symposium</li>
            <li><strong>Zeal EUREKA! 2026:</strong> Inter-College Tech Exhibition</li>
            <li><strong>Academic Merit:</strong> Perfect 10.00 SGPA (Sem 3) &amp; 9.44 CGPA</li>
          </ul>
        </div>

        <!-- SOFT SKILLS -->
        <div class="sb-section">
          <div class="sb-title">Professional Strengths</div>
          <ul class="sb-list">
            <li>Structured Analytical Problem Solving</li>
            <li>Agile Collaboration &amp; Hackathon Teamwork</li>
            <li>Technical Documentation &amp; Presenting</li>
            <li>Fast Self-Learning &amp; Ownership</li>
          </ul>
        </div>

        <!-- TARGET ROLES -->
        <div class="sb-section">
          <div class="sb-title">Career Availability</div>
          <div class="sb-badge-box">
            <strong>Target Roles</strong>
            Software Engineer Intern, Full-Stack Developer, AI / LLM Application Engineer.<br /><br />
            Available immediately for Summer/Winter internships, remote engineering roles, and campus placements across India.
          </div>
        </div>
      </div>

      <div class="sb-page-tag">Page 2 of 2 &bull; Vighnesh Kulkarni</div>
    </aside>

    <main class="main">
      <div class="main-body">
        <!-- ENGINEERING PROJECTS PART 2 -->
        <div class="main-section">
          <div class="main-section-title">Engineering Projects (2 of 2 — Systems, Hospitality &amp; Full-Stack Apps)</div>

          <div class="timeline">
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
                <li>Built an interactive CPU visualizer modeling Intel 8086 Execution Unit (EU) &amp; Bus Interface Unit (BIU) data pipelines, general-purpose/segment registers, and flag states.</li>
                <li>Engineered step-by-step assembly instruction execution tracing for MOV, ADD, and memory addressing modes.</li>
              </ul>
            </div>

            <div class="tl-item">
              <span class="tl-dot"></span>
              <div class="tl-header">
                <span class="tl-title">7. Railway Train Schedule System</span>
                <span class="tl-date">Transit App</span>
              </div>
              <div class="tl-sub">React, TypeScript, Tailwind CSS, Vercel</div>
              <div class="tl-urls">
                <strong>Live:</strong> <a href="https://railwaytrainschedule.vercel.app/">https://railwaytrainschedule.vercel.app/</a><br />
                <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/railwaytrainschedule">https://github.com/vighneshkulkarni897530-svg/railwaytrainschedule</a>
              </div>
              <ul class="tl-bullets">
                <li>Developed a mobile-first railway timetable application featuring instant search by train number or station, intermediate stop timelines, and platform assignments.</li>
                <li>Structured responsive route visualization views optimized for commuter lookup speed on mobile viewports.</li>
              </ul>
            </div>

            <div class="tl-item">
              <span class="tl-dot"></span>
              <div class="tl-header">
                <span class="tl-title">8. Restaurant Management &amp; Ordering Platform</span>
                <span class="tl-date">Hospitality SaaS</span>
              </div>
              <div class="tl-sub">React, TypeScript, Tailwind CSS, Vercel</div>
              <div class="tl-urls">
                <strong>Live:</strong> <a href="https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2">https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2</a><br />
                <strong>GitHub:</strong> <a href="https://github.com/vighneshkulkarni897530-svg/restaurant-frontend">https://github.com/vighneshkulkarni897530-svg/restaurant-frontend</a>
              </div>
              <ul class="tl-bullets">
                <li>Engineered a table-QR digital menu system with live shopping cart, variant customization controls, and automated GST/billing calculations.</li>
                <li>Implemented a real-time Kitchen Order Ticket (KOT) operational dashboard streamlining front-of-house to kitchen coordination.</li>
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
                <li>Built <strong>Sketch AI</strong> to transform uploaded user photographs into clean pencil-sketch artwork via computer-vision and image-processing pipelines.</li>
                <li>Architected a 14-model PostgreSQL + Prisma CMS with JWT/Bcrypt admin authentication, multipart certificate/resume uploads, and Zod API validation.</li>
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
                <li>Delivered analytical reports evaluating anomaly classification models on BFSI transaction datasets.</li>
              </ul>
            </div>

            <div class="tl-item" style="margin-bottom:8px">
              <span class="tl-dot"></span>
              <div class="tl-header">
                <span class="tl-title">Smart India Hackathon (SIH) — National Software Hackathon</span>
                <span class="tl-date">2024 – 2026</span>
              </div>
              <ul class="tl-bullets">
                <li>Collaborated in a multidisciplinary engineering team tackling Ministry of Education &amp; AICTE national problem statements under strict rapid-prototyping timelines.</li>
                <li>Contributed full-stack system architecture, REST API integration, and technical jury demonstration.</li>
              </ul>
            </div>

            <div class="tl-item" style="margin-bottom:0">
              <span class="tl-dot"></span>
              <div class="tl-header">
                <span class="tl-title">VORTEXA 3.0, DYP EUREKA! &amp; Zeal EUREKA! Technical Competitions</span>
                <span class="tl-date">2026</span>
              </div>
              <ul class="tl-bullets">
                <li>Engineered and pitched live software prototypes at <strong>VORTEXA 3.0 12-Hour National Hackathon</strong> (DYP DPU), <strong>DYP EUREKA! Symposium</strong>, and <strong>Zeal EUREKA!</strong> collegiate tech exhibitions.</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- CERTIFICATIONS -->
        <div class="main-section">
          <div class="main-section-title">Verified Certifications &amp; Academic Credentials</div>
          <div class="cert-grid">
            <div class="cert-card">
              <div class="cert-item-title">C &amp; C++ Programming (Grade: A+)</div>
              <div class="cert-item-sub">Imarticus Learning &amp; NSDC &bull; May 2026 &bull; ID: MJGGG4U60KBK</div>
            </div>
            <div class="cert-card">
              <div class="cert-item-title">Introduction to Python Programming</div>
              <div class="cert-item-sub">Pearson &amp; LinkedIn Learning &bull; Nov 2026</div>
              <div class="cert-item-url">linkedin.com/learning/certificates/41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0</div>
            </div>
            <div class="cert-card">
              <div class="cert-item-title">Digital Marketing in AI Era (84% Elite)</div>
              <div class="cert-item-sub">NPTEL &amp; IIT Madras &bull; Sep 2026 &bull; ID: NPTEL26MG139S587502034</div>
            </div>
            <div class="cert-card">
              <div class="cert-item-title">Business Communication (Grade: A+)</div>
              <div class="cert-item-sub">Imarticus Learning &amp; NSDC &bull; Jan 2026 &bull; ID: 1EHUQA4YMMXAG</div>
            </div>
          </div>
        </div>
      </div>

      <div class="page-tag">
        <span>Vighnesh Kulkarni &bull; Software &amp; AI Developer</span>
        <span>Page 2 of 2</span>
      </div>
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

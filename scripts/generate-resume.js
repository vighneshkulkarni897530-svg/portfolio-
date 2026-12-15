const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

function buildResumeHtml(avatarBase64) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Vighnesh Kulkarni - Software &amp; AI Developer Resume</title>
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
    height: 297mm;
    font-family: "Segoe UI", "Inter", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    background: #ffffff;
    color: #1e293b;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    overflow: hidden;
  }
  a {
    color: inherit;
    text-decoration: none;
  }

  .page-wrapper {
    display: flex;
    width: 210mm;
    height: 297mm;
  }

  /* LEFT NAVY SIDEBAR */
  .sidebar {
    width: 34.5%;
    height: 297mm;
    background-color: #153063;
    color: #ffffff;
    padding: 22px 18px 18px 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }

  .avatar-container {
    display: flex;
    justify-content: center;
    margin-bottom: 18px;
  }
  .avatar-ring {
    width: 118px;
    height: 118px;
    border-radius: 50%;
    overflow: hidden;
    border: 3px solid rgba(255, 255, 255, 0.25);
    background: #0f234a;
  }
  .avatar-ring img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }

  .sb-section {
    margin-bottom: 14px;
  }
  .sb-section:last-child {
    margin-bottom: 0;
  }
  .sb-title {
    font-size: 10.5pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.9px;
    color: #ffffff;
    margin-bottom: 7px;
  }

  /* Contact rows */
  .contact-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 6px;
    font-size: 7.9pt;
    line-height: 1.32;
    color: #e2e8f0;
    word-break: break-word;
  }
  .contact-icon {
    width: 12px;
    height: 12px;
    flex-shrink: 0;
    margin-top: 1.5px;
    color: #ffffff;
  }

  /* Education blocks in sidebar */
  .sb-edu-item {
    margin-bottom: 9px;
  }
  .sb-edu-item:last-child {
    margin-bottom: 0;
  }
  .sb-edu-year {
    font-size: 7.8pt;
    font-weight: 700;
    color: #bfdbfe;
  }
  .sb-edu-inst {
    font-size: 8.1pt;
    font-weight: 800;
    text-transform: uppercase;
    color: #ffffff;
    line-height: 1.25;
    margin-top: 1px;
  }
  .sb-edu-bullets {
    margin-left: 12px;
    margin-top: 2px;
    font-size: 7.7pt;
    color: #e2e8f0;
    line-height: 1.3;
  }
  .sb-edu-bullets li {
    margin-bottom: 1.5px;
  }

  /* Sidebar Skills & Languages */
  .sb-list {
    margin-left: 12px;
    font-size: 7.7pt;
    color: #e2e8f0;
    line-height: 1.34;
  }
  .sb-list li {
    margin-bottom: 2.5px;
  }
  .sb-list strong {
    color: #ffffff;
  }

  /* RIGHT MAIN CONTENT */
  .main {
    width: 65.5%;
    height: 297mm;
    background: #ffffff;
    padding: 26px 24px 18px 24px;
    display: flex;
    flex-direction: column;
  }

  .main-header {
    margin-bottom: 14px;
  }
  .main-header h1 {
    font-size: 21pt;
    font-weight: 900;
    letter-spacing: 0.6px;
    color: #153063;
    text-transform: uppercase;
    line-height: 1.08;
  }
  .main-header .role-subtitle {
    font-size: 10pt;
    font-weight: 500;
    letter-spacing: 1px;
    color: #334155;
    text-transform: uppercase;
    margin-top: 4px;
  }
  .header-rule {
    width: 48px;
    height: 2.5px;
    background: #153063;
    margin-top: 8px;
  }

  .main-section {
    margin-bottom: 12px;
  }
  .main-section-title {
    font-size: 10.5pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.7px;
    color: #0f172a;
    margin-bottom: 6px;
  }

  .profile-text {
    font-size: 8.3pt;
    line-height: 1.42;
    color: #334155;
    text-align: left;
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
    margin-bottom: 8.5px;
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
  .tl-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 6px;
  }
  .tl-company {
    font-size: 8.8pt;
    font-weight: 800;
    color: #0f172a;
  }
  .tl-links {
    font-size: 7.6pt;
    font-weight: 700;
    color: #153063;
    white-space: nowrap;
  }
  .tl-links a:hover {
    text-decoration: underline;
  }
  .tl-role {
    font-size: 8pt;
    font-weight: 600;
    color: #153063;
    margin-bottom: 2px;
  }
  .tl-bullets {
    margin-left: 13px;
    font-size: 7.95pt;
    line-height: 1.34;
    color: #334155;
  }
  .tl-bullets li {
    margin-bottom: 1.5px;
  }

  /* Bottom 2-column Certifications Grid matching REFERENCE block */
  .cert-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 14px;
    margin-top: 2px;
  }
  .cert-item-title {
    font-size: 8.2pt;
    font-weight: 700;
    color: #0f172a;
  }
  .cert-item-sub {
    font-size: 7.6pt;
    color: #475569;
  }
</style>
</head>
<body>
  <div class="page-wrapper">
    <!-- LEFT NAVY SIDEBAR -->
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
          <a href="https://www.linkedin.com/in/vighnesh-kulkarni-609730389">linkedin.com/in/vighnesh-kulkarni</a>
        </div>

        <div class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/></svg>
          <a href="https://github.com/vighneshkulkarni897530-svg">github.com/vighneshkulkarni897530-svg</a>
        </div>
      </div>

      <!-- EDUCATION -->
      <div class="sb-section">
        <div class="sb-title">Education</div>

        <div class="sb-edu-item">
          <div class="sb-edu-year">2025 – 2029 (Pursuing)</div>
          <div class="sb-edu-inst">Dr. D. Y. Patil College of Eng. &amp; Innovation, Pune</div>
          <ul class="sb-edu-bullets">
            <li>B.Tech Computer Engineering</li>
            <li><strong>CGPA: 9.44 / 10</strong> (Sem 3: <strong>10.00 SGPA</strong>)</li>
            <li>1st Yr: 9.18 (Sem 1: 9.41, Sem 2: 8.95)</li>
          </ul>
        </div>

        <div class="sb-edu-item">
          <div class="sb-edu-year">2023 – 2025</div>
          <div class="sb-edu-inst">Sadguru Gadage Maharaj College, Karad</div>
          <ul class="sb-edu-bullets">
            <li>HSC (Class XII, Science PCM)</li>
            <li>Percentage: <strong>71.83%</strong></li>
          </ul>
        </div>

        <div class="sb-edu-item">
          <div class="sb-edu-year">SSC Board</div>
          <div class="sb-edu-inst">Nehru Vidyalaya, Hingangaon Bk</div>
          <ul class="sb-edu-bullets">
            <li>SSC (Class X) &bull; Score: <strong>88.40%</strong></li>
          </ul>
        </div>
      </div>

      <!-- SKILLS -->
      <div class="sb-section">
        <div class="sb-title">Skills</div>
        <ul class="sb-list">
          <li><strong>Languages:</strong> Python, TypeScript, JS, C++, C, SQL</li>
          <li><strong>Frontend:</strong> React, Next.js, Tailwind CSS, HTML5, CSS3, Three.js</li>
          <li><strong>Backend:</strong> FastAPI, Node.js, Express, REST APIs, Zod, JWT Auth</li>
          <li><strong>Databases:</strong> PostgreSQL, Prisma ORM, MongoDB, Firebase</li>
          <li><strong>AI &amp; Tools:</strong> Generative AI, Groq AI, Prompt Guardrails, Git, GitHub, VS Code, Docker, Vercel</li>
          <li><strong>Core &amp; Soft:</strong> DSA, OOP, Problem Solving, Teamwork, Leadership</li>
        </ul>
      </div>

      <!-- LANGUAGES -->
      <div class="sb-section">
        <div class="sb-title">Languages</div>
        <ul class="sb-list">
          <li>English (Fluent)</li>
          <li>Marathi (Native)</li>
          <li>Hindi (Fluent)</li>
        </ul>
      </div>
    </aside>

    <!-- RIGHT MAIN CONTENT -->
    <main class="main">
      <div class="main-header">
        <h1>Vighnesh Kulkarni</h1>
        <div class="role-subtitle">Software Developer &bull; AI &amp; Full-Stack Engineer</div>
        <div class="header-rule"></div>
      </div>

      <!-- PROFILE -->
      <div class="main-section">
        <div class="main-section-title">Profile</div>
        <p class="profile-text">
          Motivated Computer Engineering undergraduate (<strong>9.44 CGPA</strong>, <strong>10.00 SGPA in Sem 3</strong>) specializing in full-stack web development, AI/LLM integration, and secure API design. Proven experience building production applications with Next.js, React, TypeScript, FastAPI, Python, PostgreSQL, Prisma ORM, and MongoDB. NASSCOM AI Specialist (BFSI) certified and Smart India Hackathon participant ready to deliver scalable engineering impact.
        </p>
      </div>

      <!-- ENGINEERING PROJECTS & EXPERIENCE TIMELINE -->
      <div class="main-section">
        <div class="main-section-title">Engineering Projects &amp; Experience</div>

        <div class="timeline">
          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-top">
              <span class="tl-company">LeakLock AI / PromptShield</span>
              <span class="tl-links">
                <a href="https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/">Live Demo</a> &bull;
                <a href="https://github.com/vighneshkulkarni897530-svg/promptshield">GitHub</a>
              </span>
            </div>
            <div class="tl-role">AI Security Gateway &bull; Next.js, TypeScript, FastAPI, Python, PostgreSQL</div>
            <ul class="tl-bullets">
              <li>Built a real-time LLM security firewall inspecting inbound prompts and outputs to prevent prompt injection, jailbreaks, and sensitive data/PII exposure, backed by PostgreSQL audit trails.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-top">
              <span class="tl-company">FinNews AI — Financial News Simplifier</span>
              <span class="tl-links">
                <a href="https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/">Live Demo</a> &bull;
                <a href="https://github.com/vighneshkulkarni897530-svg/finnews-ai">GitHub</a>
              </span>
            </div>
            <div class="tl-role">AI FinTech Platform &bull; React, TypeScript, FastAPI, Python, Groq AI</div>
            <ul class="tl-bullets">
              <li>Engineered a FastAPI + Groq Llama inference pipeline converting complex financial reports into concise bullet takeaways, Bullish/Bearish/Neutral sentiment tags, and contextual explanations.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-top">
              <span class="tl-company">RentHub 2.0 — P2P Rental Marketplace</span>
              <span class="tl-links">
                <a href="https://rent-hub2-0.vercel.app/">Live Demo</a> &bull;
                <a href="https://github.com/vighneshkulkarni897530-svg/renthub">GitHub</a>
              </span>
            </div>
            <div class="tl-role">Full-Stack Marketplace &bull; Next.js, TypeScript, MongoDB, Node.js</div>
            <ul class="tl-bullets">
              <li>Developed multi-vendor shop onboarding, searchable inventory catalogs, date-range slot booking, security deposit calculation, and end-to-end order lifecycle management.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-top">
              <span class="tl-company">Voice of Village &amp; Sketch AI</span>
              <span class="tl-links">
                <a href="https://voice-of-village123.vercel.app/">Voice of Village</a> &bull;
                <a href="https://github.com/vighneshkulkarni897530-svg/voice-of-village">GitHub</a>
              </span>
            </div>
            <div class="tl-role">Civic Governance &amp; AI Image Processing &bull; Next.js, TypeScript, Python</div>
            <ul class="tl-bullets">
              <li>Created a bilingual (Marathi/English) Gram Panchayat grievance portal with tracking tokens and SLAs, alongside <strong>Sketch AI</strong> to convert user-uploaded photos into sketch-style artwork.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-top">
              <span class="tl-company">3D ULPIN Twin, 8086 Simulator, Railway &amp; Restaurant Portals</span>
              <span class="tl-links">
                <a href="https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/">ULPIN</a> &bull;
                <a href="https://8086-microprocessor-architecture.vercel.app/">8086</a> &bull;
                <a href="https://railwaytrainschedule.vercel.app/">Railway</a> &bull;
                <a href="https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2">Restaurant</a>
              </span>
            </div>
            <div class="tl-role">Deployed Web Applications &bull; Next.js, Three.js / WebGL, React, TS</div>
            <ul class="tl-bullets">
              <li>Shipped four live production web systems: 3D WebGL land parcel modeling mapped to ULPIN IDs, Intel 8086 assembly/register visualizer, train timetable tracker, and QR table restaurant KOT portal.</li>
            </ul>
          </div>

          <div class="tl-item">
            <span class="tl-dot"></span>
            <div class="tl-top">
              <span class="tl-company">NASSCOM BFSI Virtual Intern &amp; Hackathons (SIH / VORTEXA 3.0)</span>
              <span class="tl-links">Oct 2026</span>
            </div>
            <div class="tl-role">NASSCOM FutureSkills Prime, Ministry of Education, DYP &amp; Zeal EUREKA!</div>
            <ul class="tl-bullets">
              <li>Completed NASSCOM AI Specialist BFSI risk analytics &amp; fraud detection training (ID: VIP-BFSI-2026-0059); built &amp; pitched live prototypes across SIH, VORTEXA 3.0 12-Hour Hackathon, and EUREKA! 2026.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- CERTIFICATIONS (2-COLUMN FOOTER GRID MATCHING REFERENCE) -->
      <div class="main-section" style="margin-bottom:0">
        <div class="main-section-title">Certifications</div>
        <div class="cert-grid">
          <div>
            <div class="cert-item-title">C &amp; C++ Programming (Grade A+)</div>
            <div class="cert-item-sub">Imarticus Learning &amp; NSDC &bull; May 2026</div>
          </div>
          <div>
            <div class="cert-item-title">Introduction to Python</div>
            <div class="cert-item-sub">Pearson &amp; LinkedIn Learning &bull; Nov 2026</div>
          </div>
          <div>
            <div class="cert-item-title">Digital Marketing in AI Era (84% Elite)</div>
            <div class="cert-item-sub">NPTEL &amp; IIT Madras &bull; Sep 2026</div>
          </div>
          <div>
            <div class="cert-item-title">Business Communication (Grade A+)</div>
            <div class="cert-item-sub">Imarticus Learning &amp; NSDC &bull; Jan 2026</div>
          </div>
        </div>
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
    console.log(`Generated sidebar resume PDF at ${outputPdfPath} (${stats.size} bytes)`);
  } finally {
    if (fs.existsSync(tempHtmlPath)) {
      fs.unlinkSync(tempHtmlPath);
    }
  }
}

generateResumePDF();

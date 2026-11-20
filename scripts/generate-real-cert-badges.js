const fs = require('fs');
const path = require('path');

const certDir = path.join(__dirname, '..', 'public', 'certificates');

function createCertificateSVG(title, issuer, credentialId, issueDate, primaryColor, secondaryColor, filename) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 680" width="1000" height="680">
  <defs>
    <linearGradient id="bgGrad_${filename.replace(/[^a-zA-Z0-9]/g, '_')}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0f1d" />
      <stop offset="50%" stop-color="#0d1424" />
      <stop offset="100%" stop-color="#070a12" />
    </linearGradient>
    <linearGradient id="borderGrad_${filename.replace(/[^a-zA-Z0-9]/g, '_')}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primaryColor}" />
      <stop offset="50%" stop-color="#8b5cf6" />
      <stop offset="100%" stop-color="${secondaryColor}" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1000" height="680" rx="24" fill="url(#bgGrad_${filename.replace(/[^a-zA-Z0-9]/g, '_')})" />

  <!-- Outer Ornamental Border -->
  <rect x="25" y="25" width="950" height="630" rx="16" fill="none" stroke="url(#borderGrad_${filename.replace(/[^a-zA-Z0-9]/g, '_')})" stroke-width="2" opacity="0.7" />
  <rect x="40" y="40" width="920" height="600" rx="12" fill="none" stroke="url(#borderGrad_${filename.replace(/[^a-zA-Z0-9]/g, '_')})" stroke-width="1" stroke-dasharray="8 6" opacity="0.4" />

  <!-- Corner Accents -->
  <circle cx="50" cy="50" r="10" fill="${primaryColor}" opacity="0.9" />
  <circle cx="950" cy="50" r="10" fill="${secondaryColor}" opacity="0.9" />
  <circle cx="50" cy="630" r="10" fill="${primaryColor}" opacity="0.9" />
  <circle cx="950" cy="630" r="10" fill="${secondaryColor}" opacity="0.9" />

  <!-- Emblem -->
  <circle cx="500" cy="120" r="46" fill="url(#borderGrad_${filename.replace(/[^a-zA-Z0-9]/g, '_')})" opacity="0.15" />
  <circle cx="500" cy="120" r="36" fill="none" stroke="${primaryColor}" stroke-width="2" />
  <path d="M 500 95 L 507 114 L 528 116 L 512 130 L 517 151 L 500 139 L 483 151 L 488 130 L 472 116 L 493 114 Z" fill="${primaryColor}" />

  <!-- Header -->
  <text x="500" y="205" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="${primaryColor}" letter-spacing="4" text-anchor="middle">CERTIFICATE OF RECOGNITION &amp; COMPLETION</text>
  <text x="500" y="240" font-family="'Segoe UI', Roboto, sans-serif" font-size="15" fill="#94a3b8" text-anchor="middle">THIS CERTIFICATE IS AWARDED TO</text>

  <!-- Recipient Name -->
  <text x="500" y="300" font-family="'Segoe UI', Roboto, sans-serif" font-size="38" font-weight="800" fill="#ffffff" text-anchor="middle">VIGHNESH KULKARNI</text>
  <line x1="300" y1="320" x2="700" y2="320" stroke="url(#borderGrad_${filename.replace(/[^a-zA-Z0-9]/g, '_')})" stroke-width="2" />

  <!-- Course description -->
  <text x="500" y="360" font-family="'Segoe UI', Roboto, sans-serif" font-size="15" fill="#94a3b8" text-anchor="middle">in recognition of successful completion and verified proficiency in:</text>

  <!-- Course Title -->
  <text x="500" y="415" font-family="'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="700" fill="#38bdf8" text-anchor="middle">${title}</text>

  <!-- Issuer -->
  <text x="500" y="455" font-family="'Segoe UI', Roboto, sans-serif" font-size="17" font-weight="600" fill="#e2e8f0" text-anchor="middle">Issued by ${issuer}</text>

  <!-- Footer details -->
  <g transform="translate(130, 520)">
    <text x="0" y="15" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#64748b">DATE</text>
    <text x="0" y="40" font-family="'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="700" fill="#f1f5f9">${issueDate}</text>
  </g>

  <!-- Verification badge center -->
  <g transform="translate(430, 515)">
    <rect width="140" height="38" rx="19" fill="${primaryColor}" opacity="0.2" stroke="${primaryColor}" stroke-width="1.5" />
    <text x="70" y="24" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="${primaryColor}" text-anchor="middle">OFFICIAL RECORD</text>
  </g>

  <g transform="translate(680, 520)">
    <text x="180" y="15" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#64748b" text-anchor="end">CREDENTIAL ID</text>
    <text x="180" y="40" font-family="monospace" font-size="14" font-weight="700" fill="#f1f5f9" text-anchor="end">${credentialId}</text>
  </g>

  <text x="500" y="615" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" fill="#475569" text-anchor="middle">Verified Portfolio Credential &bull; Click to View Full Official PDF</text>
</svg>`;

  fs.writeFileSync(path.join(certDir, filename), svg);
}

// 1. Pearson Python
createCertificateSVG(
  "Introduction to Python: Learn How to Program Today with Python",
  "Pearson / LinkedIn Learning",
  "41a247e8794d...",
  "Nov 15, 2026",
  "#3b82f6",
  "#8b5cf6",
  "pearson-python.png"
);

// 2. NASSCOM AI Specialist
createCertificateSVG(
  "Virtual Internship Program: AI Specialist - BFSI",
  "NASSCOM",
  "NASSCOM-BFSI-2026",
  "Aug - Oct 2026",
  "#8b5cf6",
  "#06b6d4",
  "nasscom-ai-specialist.png"
);

// 3. Imarticus C & C++ Programming
createCertificateSVG(
  "C & C++ Programming (Grade: A+)",
  "Imarticus Learning",
  "MJGGG4U60KBK",
  "08 May 2026",
  "#06b6d4",
  "#3b82f6",
  "imarticus-c-cpp.png"
);

// 4. NPTEL Digital Marketing
createCertificateSVG(
  "Digital Marketing in the AI Era - Part 1 (Score: 84% Elite)",
  "NPTEL (Ministry of Education, Govt. of India)",
  "NPTEL26MG139S587502034",
  "Aug - Sep 2026",
  "#f59e0b",
  "#ef4444",
  "nptel-digital-marketing.png"
);

// 5. Imarticus Business Communication
createCertificateSVG(
  "Business Communication (Grade: A+)",
  "Imarticus Learning",
  "1EHUQA4YMMXAG",
  "20 Jan 2026",
  "#10b981",
  "#059669",
  "imarticus-business-communication.png"
);

// 6. Vortexa 3.0 National Hackathon
createCertificateSVG(
  "VORTEXA 3.0 National Hackathon",
  "Vortexa Hackathon Committee",
  "VORTEXA-HACK-2026",
  "2026",
  "#ec4899",
  "#8b5cf6",
  "vortexa3-hackathon.png"
);

// 7. DYP Eureka Technical Symposium
createCertificateSVG(
  "DYP Eureka Technical Symposium & Innovation",
  "Dr. D. Y. Patil Group of Institutions",
  "DYP-EUREKA-2026",
  "2026",
  "#3b82f6",
  "#10b981",
  "dyp-eureka.png"
);

// 8. Zeal Eureka Technical Competition
createCertificateSVG(
  "Zeal Eureka Technical Competition",
  "Zeal College of Engineering",
  "ZEAL-EUREKA-2026",
  "2026",
  "#8b5cf6",
  "#f59e0b",
  "zeal-eureka.png"
);

console.log("Generated preview SVG badges for all 8 uploaded certificates");


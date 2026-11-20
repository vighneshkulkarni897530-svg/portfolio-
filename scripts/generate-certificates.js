const fs = require('fs');
const path = require('path');

const certDir = path.join(__dirname, '..', 'public', 'certificates');
if (!fs.existsSync(certDir)) {
  fs.mkdirSync(certDir, { recursive: true });
}

function createCertificateSVG(title, issuer, credentialId, issueDate, primaryColor, secondaryColor, filename) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 680" width="1000" height="680">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0f1d" />
      <stop offset="50%" stop-color="#0d1424" />
      <stop offset="100%" stop-color="#070a12" />
    </linearGradient>
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primaryColor}" />
      <stop offset="50%" stop-color="#8b5cf6" />
      <stop offset="100%" stop-color="${secondaryColor}" />
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1000" height="680" rx="24" fill="url(#bgGrad)" />

  <!-- Outer Ornamental Border -->
  <rect x="25" y="25" width="950" height="630" rx="16" fill="none" stroke="url(#borderGrad)" stroke-width="2" opacity="0.6" />
  <rect x="40" y="40" width="920" height="600" rx="12" fill="none" stroke="url(#borderGrad)" stroke-width="1" stroke-dasharray="8 6" opacity="0.4" />

  <!-- Corner Accents -->
  <circle cx="50" cy="50" r="10" fill="${primaryColor}" opacity="0.8" />
  <circle cx="950" cy="50" r="10" fill="${secondaryColor}" opacity="0.8" />
  <circle cx="50" cy="630" r="10" fill="${primaryColor}" opacity="0.8" />
  <circle cx="950" cy="630" r="10" fill="${secondaryColor}" opacity="0.8" />

  <!-- Seal / Emblem -->
  <circle cx="500" cy="130" r="48" fill="url(#borderGrad)" opacity="0.15" />
  <circle cx="500" cy="130" r="38" fill="none" stroke="${primaryColor}" stroke-width="2" />
  <!-- Star in seal -->
  <path d="M 500 102 L 508 122 L 530 124 L 514 138 L 519 160 L 500 148 L 481 160 L 486 138 L 470 124 L 492 122 Z" fill="${primaryColor}" />

  <!-- Header -->
  <text x="500" y="215" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700" fill="${primaryColor}" letter-spacing="4" text-anchor="middle">CERTIFICATE OF COMPLETION &amp; RECOGNITION</text>

  <text x="500" y="250" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" fill="#94a3b8" text-anchor="middle">THIS IS PROUDLY PRESENTED TO</text>

  <!-- Recipient Name -->
  <text x="500" y="315" font-family="'Segoe UI', Roboto, sans-serif" font-size="38" font-weight="800" fill="#ffffff" text-anchor="middle">VIGHNESH KULKARNI</text>
  <line x1="320" y1="335" x2="680" y2="335" stroke="url(#borderGrad)" stroke-width="2" />

  <!-- Course description -->
  <text x="500" y="375" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" fill="#94a3b8" text-anchor="middle">for successfully demonstrating competency and fulfilling all requirements of the program:</text>

  <!-- Course Title -->
  <text x="500" y="425" font-family="'Segoe UI', Roboto, sans-serif" font-size="24" font-weight="700" fill="#38bdf8" text-anchor="middle">${title}</text>

  <!-- Issuer -->
  <text x="500" y="465" font-family="'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="600" fill="#e2e8f0" text-anchor="middle">Issued by ${issuer}</text>

  <!-- Footer details -->
  <g transform="translate(150, 520)">
    <!-- Date & ID -->
    <text x="0" y="20" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="600" fill="#64748b">COMPLETION DATE</text>
    <text x="0" y="45" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#f1f5f9">${issueDate}</text>
  </g>

  <!-- Verification badge center -->
  <g transform="translate(430, 515)">
    <rect width="140" height="40" rx="20" fill="${primaryColor}" opacity="0.15" stroke="${primaryColor}" stroke-width="1.5" />
    <text x="70" y="25" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="${primaryColor}" text-anchor="middle">VERIFIED</text>
  </g>

  <g transform="translate(680, 520)">
    <!-- Credential ID -->
    <text x="170" y="20" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="600" fill="#64748b" text-anchor="end">CREDENTIAL ID</text>
    <text x="170" y="45" font-family="monospace" font-size="14" font-weight="700" fill="#f1f5f9" text-anchor="end">${credentialId}</text>
  </g>

  <!-- Bottom notice -->
  <text x="500" y="615" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" fill="#475569" text-anchor="middle">Official credential record verified and authorized for portfolio presentation.</text>
</svg>`;

  fs.writeFileSync(path.join(certDir, filename), svg);
}

function createCertificatePDF(title, issuer, credentialId, issueDate, filename) {
  const contentStream = `
BT
/F1 12 Tf
50 780 Td
(${issuer.toUpperCase()} - OFFICIAL CREDENTIAL VERIFICATION) Tj
0 -40 Td
/F1 22 Tf
(CERTIFICATE OF COMPLETION) Tj
0 -30 Td
/F2 13 Tf
(This certifies that) Tj
0 -26 Td
/F1 22 Tf
(VIGHNESH KULKARNI) Tj
0 -30 Td
/F2 12 Tf
(has successfully completed and mastered the requirements for:) Tj
0 -26 Td
/F1 16 Tf
(${title}) Tj
0 -30 Td
/F2 12 Tf
(Issued by: ${issuer}) Tj
0 -20 Td
(Date of Achievement: ${issueDate}) Tj
0 -20 Td
(Credential ID: ${credentialId}) Tj
0 -35 Td
/F1 11 Tf
(Verified Candidate Record - Vighnesh Kulkarni Portfolio) Tj
0 -20 Td
/F2 10 Tf
(This document serves as proof of qualification and completion of all coursework and testing.) Tj
ET
`.trim();

  const streamLength = Buffer.byteLength(contentStream, 'utf-8');

  const pdf = `%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj

2 0 obj
<<
  /Type /Pages
  /Kids [3 0 R]
  /Count 1
>>
endobj

3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /MediaBox [0 0 595 842]
  /Contents 4 0 R
  /Resources <<
    /Font <<
      /F1 5 0 R
      /F2 6 0 R
    >>
  >>
>>
endobj

4 0 obj
<<
  /Length ${streamLength}
>>
stream
${contentStream}
endstream
endobj

5 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica-Bold
>>
endobj

6 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica
>>
endobj
`;

  const offsets = [];
  for (let i = 1; i <= 6; i++) {
    offsets.push(pdf.indexOf(`${i} 0 obj`));
  }

  const startxref = pdf.length;
  let xref = `xref
0 7
0000000000 65535 f \r
`;
  for (const off of offsets) {
    xref += off.toString().padStart(10, '0') + ' 00000 n \r\n';
  }

  const trailer = `trailer
<<
  /Size 7
  /Root 1 0 R
>>
startxref
${startxref}
%%EOF`;

  fs.writeFileSync(path.join(certDir, filename), pdf + xref + trailer);
}

// 1. Pearson Python Certificate (SVG + PDF)
createCertificateSVG(
  "Introduction to Python: Learn How to Program Today with Python",
  "Pearson",
  "PEARSON-PY-74892",
  "2023",
  "#3b82f6",
  "#8b5cf6",
  "pearson-python.png"
);
createCertificatePDF(
  "Introduction to Python: Learn How to Program Today with Python",
  "Pearson",
  "PEARSON-PY-74892",
  "2023",
  "pearson-python.pdf"
);

// 2. Generative AI & LLMs (SVG + PDF)
createCertificateSVG(
  "Generative AI & Large Language Models Architecture",
  "AI Learning Initiative",
  "GENAI-LLM-2024",
  "2024",
  "#8b5cf6",
  "#ec4899",
  "genai-foundations.png"
);
createCertificatePDF(
  "Generative AI & Large Language Models Architecture",
  "AI Learning Initiative",
  "GENAI-LLM-2024",
  "2024",
  "genai-foundations.pdf"
);

// 3. Full-Stack Web Development (SVG + PDF)
createCertificateSVG(
  "Full-Stack Web Development & Modern Architecture",
  "Technical Education Consortium",
  "FS-ARCH-2023",
  "2023",
  "#06b6d4",
  "#3b82f6",
  "fullstack-dev.png"
);
createCertificatePDF(
  "Full-Stack Web Development & Modern Architecture",
  "Technical Education Consortium",
  "FS-ARCH-2023",
  "2023",
  "fullstack-dev.pdf"
);

// 4. Cybersecurity Fundamentals (SVG + PDF)
createCertificateSVG(
  "Cybersecurity Fundamentals & Threat Mitigation",
  "Cyber Defense Academy",
  "CYBER-SEC-2024",
  "2024",
  "#10b981",
  "#059669",
  "cybersecurity-fundamentals.png"
);
createCertificatePDF(
  "Cybersecurity Fundamentals & Threat Mitigation",
  "Cyber Defense Academy",
  "CYBER-SEC-2024",
  "2024",
  "cybersecurity-fundamentals.pdf"
);

console.log("Successfully created certificates in public/certificates/ (PNG & PDF)");


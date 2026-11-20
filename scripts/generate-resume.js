const fs = require('fs');
const path = require('path');

function createResumePDF() {
  const contentStream = `
BT
/F1 22 Tf
50 750 Td
(VIGHNESH KULKARNI) Tj
0 -24 Td
/F2 12 Tf
(Building Intelligent Solutions Through Code, AI & Innovation.) Tj
0 -20 Td
/F2 10 Tf
(Pune, Maharashtra, India | vighnesh.kulkarni@example.com | github.com/vighneshkulkarni) Tj
0 -30 Td
/F1 14 Tf
(EDUCATION) Tj
0 -16 Td
/F1 11 Tf
(Dr. D. Y. Patil College of Engineering and Innovation, Pune) Tj
0 -14 Td
/F2 10 Tf
(Bachelor of Engineering (B.E.) in Computer Engineering | 2022 - 2026) Tj
0 -14 Td
(Relevant Coursework: Data Structures & Algorithms, OS, DBMS, Networks, AI & ML, OOP) Tj
0 -26 Td
/F1 14 Tf
(TECHNICAL SKILLS) Tj
0 -16 Td
/F2 10 Tf
(Languages: Python, TypeScript, JavaScript, C++, C, SQL) Tj
0 -14 Td
(Frontend: React, Next.js (App Router), Tailwind CSS, HTML5, CSS3) Tj
0 -14 Td
(Backend: FastAPI, Node.js, Express.js, REST APIs) Tj
0 -14 Td
(Databases: PostgreSQL, MongoDB, Firebase) Tj
0 -14 Td
(AI & Tools: Generative AI, LLM Integration, Prompt Engineering, Git, GitHub) Tj
0 -26 Td
/F1 14 Tf
(KEY PROJECTS) Tj
0 -16 Td
/F1 11 Tf
(PromptShield - AI-Powered LLM Security & Injection Defense) Tj
0 -14 Td
/F2 10 Tf
(- Architected real-time defense against prompt injection, jailbreaks, and PII disclosure.) Tj
0 -13 Td
(- Built using FastAPI, Python, React, TypeScript, and PostgreSQL with <85ms latency.) Tj
0 -18 Td
/F1 11 Tf
(RentHub - Peer-to-Peer Rental Marketplace) Tj
0 -14 Td
/F2 10 Tf
(- Scalable rental platform with booking workflows, deposit management, and catalog indexing.) Tj
0 -13 Td
(- Built using Next.js, TypeScript, and MongoDB.) Tj
0 -18 Td
/F1 11 Tf
(FinNews AI - Financial News Simplification Platform) Tj
0 -14 Td
/F2 10 Tf
(- High-speed news ingestion summarizing complex financial filings via Groq AI Llama inference.) Tj
0 -18 Td
/F1 11 Tf
(3D Digital Twin / ULPIN - Geospatial Land Parcel Visualization) Tj
0 -14 Td
/F2 10 Tf
(- Interactive 3D WebGL cadastre rendering mapped to 14-digit ULPIN parcel numbers.) Tj
0 -26 Td
/F1 14 Tf
(ACHIEVEMENTS & CERTIFICATIONS) Tj
0 -16 Td
/F2 10 Tf
(- Smart India Hackathon (SIH) Participant - Ministry of Education Govt. of India) Tj
0 -14 Td
(- Introduction to Python: Learn How to Program Today with Python - Pearson / LinkedIn) Tj
0 -14 Td
(- AI Specialist - BFSI Virtual Internship Certificate - NASSCOM) Tj
0 -14 Td
(- C & C++ Programming (Grade A+) - Imarticus Learning) Tj
0 -14 Td
(- Digital Marketing in the AI Era (84% Elite) - NPTEL / Ministry of Education) Tj
0 -14 Td
(- VORTEXA 3.0 National Hackathon & DYP / Zeal Eureka Technical Competitions) Tj
ET
`.trim();

  const streamLength = Buffer.byteLength(contentStream, 'utf-8');

  let pdf = `%PDF-1.4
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

  // Compute xref offsets accurately
  const lines = pdf.split('\n');
  const offsets = [];
  let currentOffset = 0;

  for (let i = 1; i <= 6; i++) {
    const objHeader = `${i} 0 obj`;
    const index = pdf.indexOf(objHeader);
    offsets.push(index);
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

  const finalPdf = pdf + xref + trailer;

  const publicDir = path.join(__dirname, '..', 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  fs.writeFileSync(path.join(publicDir, 'resume.pdf'), finalPdf);
  console.log('Successfully generated public/resume.pdf');
}

createResumePDF();


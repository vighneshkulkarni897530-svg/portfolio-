const fs = require('fs');
const path = require('path');

const certDir = path.join(__dirname, '..', 'public', 'images', 'certificates');
fs.mkdirSync(certDir, { recursive: true });

function createSvgBadge(title, issuer, color1, color2, filename) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="400" height="250">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color1}" />
      <stop offset="100%" stop-color="${color2}" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" rx="16" fill="#0d121f" stroke="${color1}" stroke-width="2" />
  <circle cx="200" cy="80" r="40" fill="url(#grad)" opacity="0.2" />
  <path d="M 200 55 L 210 75 L 232 78 L 216 93 L 220 115 L 200 104 L 180 115 L 184 93 L 168 78 L 190 75 Z" fill="${color1}" />
  <text x="200" y="150" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#ffffff" text-anchor="middle">${title}</text>
  <text x="200" y="180" font-family="Arial, sans-serif" font-size="13" fill="#94a3b8" text-anchor="middle">${issuer}</text>
  <rect x="140" y="205" width="120" height="24" rx="12" fill="${color1}" opacity="0.2" />
  <text x="200" y="221" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="${color1}" text-anchor="middle">VERIFIED CREDENTIAL</text>
</svg>`;
  fs.writeFileSync(path.join(certDir, filename), svg);
}

// Generate certificates
createSvgBadge("Introduction to Python", "Pearson", "#3b82f6", "#8b5cf6", "pearson-python.png");
createSvgBadge("Generative AI & LLMs", "AI Learning Initiative", "#8b5cf6", "#ec4899", "genai-foundations.png");
createSvgBadge("Full-Stack Web Architecture", "Tech Consortium", "#06b6d4", "#3b82f6", "fullstack-dev.png");
createSvgBadge("Cybersecurity Fundamentals", "Cyber Defense Academy", "#10b981", "#059669", "cybersecurity-fundamentals.png");

// Also profile avatar placeholder SVG
const imagesDir = path.join(__dirname, '..', 'public', 'images');
const profileSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <linearGradient id="pgrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3b82f6" />
      <stop offset="100%" stop-color="#8b5cf6" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" rx="32" fill="#0d121f" />
  <circle cx="100" cy="75" r="35" fill="url(#pgrad)" />
  <path d="M 40 170 C 40 130, 160 130, 160 170 Z" fill="url(#pgrad)" opacity="0.8" />
  <text x="100" y="190" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#60a5fa" text-anchor="middle">VK</text>
</svg>`;
fs.writeFileSync(path.join(imagesDir, "profile.jpg"), profileSvg);

console.log("Successfully generated certificate badges and profile placeholder");


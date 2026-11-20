export interface ProfileData {
  name: string;
  title: string;
  roles: string[];
  headline: string;
  shortBio: string;
  fullBio: string[];
  location: string;
  college: string;
  degree: string;
  graduationYear: string;
  email: string;
  github: string;
  linkedin: string;
  vercel: string;
  twitter?: string;
  resumeUrl: string;
  avatarUrl: string;
  statusText: string;
}

export const profileData: ProfileData = {
  name: "Vighnesh Kulkarni",
  title: "AI & Full-Stack Developer",
  roles: [
    "Computer Engineering Student",
    "AI & Full-Stack Developer",
    "Software Developer",
    "Cybersecurity Enthusiast",
    "Technology Innovator"
  ],
  headline: "Building Intelligent Solutions Through Code, AI & Innovation.",
  shortBio:
    "Passionate Computer Engineering student with a deep focus on crafting high-performance full-stack applications, AI integrations, and resilient cybersecurity solutions.",
  fullBio: [
    "I am a Computer Engineering student at Dr. D. Y. Patil College of Engineering and Innovation, Pune, dedicated to turning complex problems into elegant, scalable software.",
    "My journey bridges the gap between rigorous software engineering, modern full-stack development, and cutting-edge Artificial Intelligence. From architecting AI-powered security firewalls like PromptShield to building end-to-end web applications and 3D geospatial twins, I thrive on shipping practical, production-ready solutions.",
    "Driven by continuous learning, competitive hackathons, and technological innovation, I constantly explore emerging technologies in GenAI, backend systems, and secure application architecture."
  ],
  location: "Pune, Maharashtra, India",
  college: "Dr. D. Y. Patil College of Engineering and Innovation, Pune",
  degree: "Bachelor of Engineering in Computer Engineering",
  graduationYear: "2026",
  email: "vighnesh.kulkarni@example.com", // Editable placeholder
  github: "https://github.com/vighneshkulkarni", // Editable placeholder
  linkedin: "https://linkedin.com/in/vighneshkulkarni", // Editable placeholder
  vercel: "https://vercel.com/vb-developer", // Vercel Profile & Projects
  resumeUrl: "/resume.pdf", // Configurable resume file in public/
  avatarUrl: "/images/profile.jpg", // Configurable profile photo
  statusText: "Available for internships, full-time roles & innovative collaborations"
};


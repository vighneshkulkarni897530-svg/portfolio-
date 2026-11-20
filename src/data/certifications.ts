export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  verificationUrl: string; // Configurable link
  imageUrl: string; // Configurable image or fallback badge
  skills: string[];
  summary: string;
  featured: boolean;
}

export const certificationsData: CertificationItem[] = [
  {
    id: "pearson-python",
    title: "Introduction to Python: Learn How to Program Today with Python",
    issuer: "Pearson",
    issueDate: "2023",
    credentialId: "PEARSON-PY-VERIFIED",
    verificationUrl: "https://www.pearson.com/en-us/credentials/verify", // Editable placeholder
    imageUrl: "/images/certificates/pearson-python.png", // Configurable certificate image
    skills: ["Python", "Object-Oriented Programming", "Algorithmic Logic", "Data Structures"],
    summary:
      "Comprehensive certification verifying mastery of foundational and intermediate Python syntax, procedural logic, control flows, object-oriented concepts, and clean coding best practices.",
    featured: true
  },
  {
    id: "genai-llm-foundations",
    title: "Generative AI & Large Language Models Architecture",
    issuer: "AI Learning Initiative",
    issueDate: "2024",
    credentialId: "GENAI-LLM-2024",
    verificationUrl: "https://credentials.example.com/verify/genai", // Editable placeholder
    imageUrl: "/images/certificates/genai-foundations.png",
    skills: ["Generative AI", "Prompt Engineering", "LLM Integration", "Vector Databases"],
    summary:
      "Hands-on program covering Transformer architectures, context window management, few-shot prompting strategies, and secure application orchestration with modern LLMs.",
    featured: true
  },
  {
    id: "fullstack-modern-web",
    title: "Full-Stack Web Development & Modern Architecture",
    issuer: "Technical Education Consortium",
    issueDate: "2023",
    credentialId: "FS-ARCH-2023",
    verificationUrl: "https://credentials.example.com/verify/fullstack", // Editable placeholder
    imageUrl: "/images/certificates/fullstack-dev.png",
    skills: ["React", "TypeScript", "Node.js", "REST APIs", "PostgreSQL"],
    summary:
      "Advanced certification demonstrating competency in full-stack architecture, relational database design, secure REST API pipelines, and responsive React frontend systems.",
    featured: true
  },
  {
    id: "cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals & Threat Mitigation",
    issuer: "Cyber Defense Academy",
    issueDate: "2024",
    credentialId: "CYBER-SEC-2024",
    verificationUrl: "https://credentials.example.com/verify/cybersecurity", // Editable placeholder
    imageUrl: "/images/certificates/cybersecurity-fundamentals.png",
    skills: ["Application Security", "Threat Modeling", "Prompt Injection Defense", "OWASP Top 10"],
    summary:
      "Core training in application vulnerability analysis, threat modeling, injection prevention, cryptographic fundamentals, and security best practices for modern web applications.",
    featured: true
  }
];

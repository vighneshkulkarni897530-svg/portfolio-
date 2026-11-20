export interface CertificationItem {
  id: string;
  title: string;
  shortTitle?: string;
  issuer: string;
  issuerSubtitle?: string;
  issueDate: string;
  formattedDate?: string;
  expiryDate?: string;
  credentialId?: string;
  verificationUrl: string;
  certificateFile: string;
  pdfFile?: string;
  category: "python" | "ai-ml" | "web-dev" | "cybersecurity" | "hackathons" | "all";
  allCategories?: string[];
  iconType?: "python" | "ai" | "code" | "trophy" | "shield" | "google";
  skills: string[];
  summary: string;
  featured: boolean;
}

export const certificationsData: CertificationItem[] = [
  {
    id: "pearson-python",
    title: "Introduction to Python: Learn How to Program Today with Python",
    shortTitle: "Introduction to Python with Python",
    issuer: "Pearson",
    issuerSubtitle: "via Pearson & LinkedIn",
    issueDate: "Nov 2026",
    formattedDate: "Completed: Nov 2026",
    credentialId: "PY-2026-10472",
    verificationUrl: "https://www.linkedin.com/learning/certificates/41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0",
    certificateFile: "pearson-python.png",
    pdfFile: "pearson-python.pdf",
    category: "python",
    allCategories: ["python", "programming"],
    iconType: "python",
    skills: ["Python", "Object-Oriented Programming", "Algorithmic Logic", "Data Structures"],
    summary:
      "A comprehensive course on Python programming covering procedural logic, control flows, object-oriented concepts, and clean production architectures.",
    featured: true
  },
  {
    id: "google-ai-essentials",
    title: "Google AI Essentials",
    shortTitle: "Google AI Essentials",
    issuer: "Google",
    issuerSubtitle: "via Google Career Certificates",
    issueDate: "Feb 2025",
    formattedDate: "Completed: Feb 2025",
    credentialId: "GOOG-AI-2025",
    verificationUrl: "https://grow.google/certificates",
    certificateFile: "google-ai-essentials.png",
    pdfFile: "genai-foundations.pdf",
    category: "ai-ml",
    allCategories: ["ai-ml"],
    iconType: "google",
    skills: ["Generative AI", "Prompt Engineering", "AI Productivity", "LLM Integration"],
    summary:
      "Foundational credential in generative AI tools, prompt design methodologies, and responsible AI system integration.",
    featured: true
  },
  {
    id: "smart-india-hackathon",
    title: "Smart India Hackathon Participation",
    shortTitle: "Smart India Hackathon",
    issuer: "Ministry of Education",
    issuerSubtitle: "Govt. of India",
    issueDate: "2024",
    formattedDate: "Completed: 2024",
    credentialId: "SIH-2024-NAT",
    verificationUrl: "https://www.sih.gov.in",
    certificateFile: "smart-india-hackathon.png",
    pdfFile: "vortexa3-hackathon.pdf",
    category: "hackathons",
    allCategories: ["hackathons", "ai-ml"],
    iconType: "trophy",
    skills: ["National Hackathon", "System Prototyping", "Team Engineering", "Innovation"],
    summary:
      "Selected participant in the Smart India Hackathon (SIH), building functional software prototypes for national-scale engineering problem statements.",
    featured: true
  },
  {
    id: "nasscom-ai-specialist",
    title: "Virtual Internship Program: AI Specialist - BFSI",
    shortTitle: "AI Specialist - BFSI",
    issuer: "NASSCOM",
    issuerSubtitle: "via NASSCOM FutureSkills",
    issueDate: "Oct 2026",
    formattedDate: "Completed: Oct 2026",
    credentialId: "NASSCOM-BFSI-2026",
    verificationUrl: "https://www.nasscom.in",
    certificateFile: "nasscom-ai-specialist.png",
    pdfFile: "nasscom-ai-specialist.pdf",
    category: "ai-ml",
    allCategories: ["ai-ml"],
    iconType: "ai",
    skills: ["Artificial Intelligence", "BFSI Domain", "Risk & Fraud Detection", "Financial Analytics", "Machine Learning"],
    summary:
      "Industry-integrated virtual internship with hands-on exposure to AI in Financial Services, Risk & Fraud Detection, and Data Analytics for Banking, Financial Services, and Insurance.",
    featured: true
  },
  {
    id: "imarticus-c-cpp",
    title: "C & C++ Programming (Grade: A+)",
    shortTitle: "C & C++ Programming Mastery",
    issuer: "Imarticus Learning",
    issuerSubtitle: "via Imarticus Learning",
    issueDate: "May 2026",
    formattedDate: "Completed: May 2026",
    credentialId: "MJGGG4U60KBK",
    verificationUrl: "https://imarticus.org",
    certificateFile: "imarticus-c-cpp.png",
    pdfFile: "imarticus-c-cpp.pdf",
    category: "web-dev",
    allCategories: ["web-dev", "programming"],
    iconType: "code",
    skills: ["C", "C++", "Memory Management", "Object-Oriented Programming", "Data Structures"],
    summary:
      "Graduated with Grade A+ demonstrating advanced competency in C and C++ programming, memory allocation, object-oriented systems, and algorithmic problem solving.",
    featured: true
  },
  {
    id: "nptel-digital-marketing",
    title: "Digital Marketing in the AI Era - Part 1 (84% Elite)",
    shortTitle: "Digital Marketing in AI Era",
    issuer: "NPTEL (Ministry of Education)",
    issuerSubtitle: "via NPTEL & IIT",
    issueDate: "Sep 2026",
    formattedDate: "Completed: Sep 2026",
    credentialId: "NPTEL26MG139S587502034",
    verificationUrl: "https://nptel.ac.in",
    certificateFile: "nptel-digital-marketing.png",
    pdfFile: "nptel-digital-marketing.pdf",
    category: "ai-ml",
    allCategories: ["ai-ml", "web-dev"],
    iconType: "ai",
    skills: ["AI Marketing Tools", "Digital Strategy", "Conversion Analytics", "SEO & Distribution"],
    summary:
      "Achieved an Elite 84% score on an accredited curriculum examining artificial intelligence applications in digital strategy, algorithmic audience targeting, and analytics.",
    featured: true
  },
  {
    id: "imarticus-business-communication",
    title: "Business Communication (Grade: A+)",
    shortTitle: "Business Communication",
    issuer: "Imarticus Learning",
    issuerSubtitle: "via Imarticus Learning",
    issueDate: "Jan 2026",
    formattedDate: "Completed: Jan 2026",
    credentialId: "1EHUQA4YMMXAG",
    verificationUrl: "https://imarticus.org",
    certificateFile: "imarticus-business-communication.png",
    pdfFile: "imarticus-business-communication.pdf",
    category: "web-dev",
    allCategories: ["web-dev"],
    iconType: "code",
    skills: ["Professional Communication", "Technical Writing", "Presentation", "Executive Reporting"],
    summary:
      "Graduated with Grade A+ verifying professional business communication, technical documentation, public presentation strategies, and cross-functional engineering collaboration.",
    featured: false
  },
  {
    id: "vortexa3-hackathon",
    title: "VORTEXA 3.0 National Hackathon Participation",
    shortTitle: "VORTEXA 3.0 National Hackathon",
    issuer: "Vortexa Committee",
    issuerSubtitle: "via National Hackathon",
    issueDate: "Mar 2026",
    formattedDate: "Completed: Mar 2026",
    credentialId: "VORTEXA-3.0-HACK",
    verificationUrl: "https://vortexa.dev",
    certificateFile: "vortexa3-hackathon.png",
    pdfFile: "vortexa3-hackathon.pdf",
    category: "hackathons",
    allCategories: ["hackathons", "web-dev"],
    iconType: "trophy",
    skills: ["Hackathon Sprint", "Full-Stack Rapid Prototyping", "Team Leadership", "UI/UX"],
    summary:
      "Selected participant in the VORTEXA 3.0 national hackathon, collaborating to design, build, and pitch an end-to-end software prototype under stringent hackathon constraints.",
    featured: true
  },
  {
    id: "dyp-eureka",
    title: "DYP Eureka Technical Symposium",
    shortTitle: "DYP Eureka Technical Symposium",
    issuer: "Dr. D. Y. Patil Engineering",
    issuerSubtitle: "via Technical Symposium",
    issueDate: "Feb 2026",
    formattedDate: "Completed: Feb 2026",
    credentialId: "DYP-EUREKA-2026",
    verificationUrl: "https://dypatil.edu",
    certificateFile: "dyp-eureka.png",
    pdfFile: "dyp-eureka.pdf",
    category: "hackathons",
    allCategories: ["hackathons", "ai-ml"],
    iconType: "trophy",
    skills: ["Technical Presentation", "Innovation", "Engineering Design"],
    summary:
      "Certificate of recognition for presenting engineering innovations and AI software systems at the DYP Eureka technical symposium.",
    featured: false
  },
  {
    id: "zeal-eureka",
    title: "Zeal Eureka Technical Competition",
    shortTitle: "Zeal Eureka Competition",
    issuer: "Zeal College of Engineering",
    issuerSubtitle: "via State Level Competition",
    issueDate: "Apr 2026",
    formattedDate: "Completed: Apr 2026",
    credentialId: "ZEAL-EUREKA-2026",
    verificationUrl: "https://zeal.edu.in",
    certificateFile: "zeal-eureka.png",
    pdfFile: "zeal-eureka.pdf",
    category: "hackathons",
    allCategories: ["hackathons", "cybersecurity"],
    iconType: "trophy",
    skills: ["Project Exhibition", "Competition", "Applied Engineering"],
    summary:
      "Recognized for technical competition and applied system exhibition at the Zeal Eureka engineering forum.",
    featured: false
  },
  {
    id: "cybersecurity-fundamentals",
    title: "Cybersecurity & LLM Guardrails Defense",
    shortTitle: "Cybersecurity & Prompt Defense",
    issuer: "PromptShield Lab",
    issuerSubtitle: "via Cybersecurity Initiative",
    issueDate: "2026",
    formattedDate: "Completed: 2026",
    credentialId: "PS-CYBER-2026",
    verificationUrl: "https://github.com/vighneshkulkarni",
    certificateFile: "cybersecurity-fundamentals.png",
    pdfFile: "cybersecurity-fundamentals.pdf",
    category: "cybersecurity",
    allCategories: ["cybersecurity", "ai-ml"],
    iconType: "shield",
    skills: ["Prompt Injection Defense", "OWASP LLM Top 10", "Data Exfiltration Prevention", "Secure APIs"],
    summary:
      "Hands-on certification in defensive AI architectures, sanitization pipelines, and real-time prompt injection detection algorithms.",
    featured: true
  }
];

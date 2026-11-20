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
  category: "all" | "python" | "ai-ml" | "programming" | "hackathons";
  allCategories: string[];
  iconType?: "python" | "ai" | "code" | "trophy" | "shield";
  skills: string[];
  summary: string;
  featured: boolean;
}

export const certificationsData: CertificationItem[] = [
  {
    id: "pearson-python",
    title: "Introduction to Python: Learn How to Program Today with Python",
    shortTitle: "Introduction to Python with Python",
    issuer: "Pearson & LinkedIn Learning",
    issuerSubtitle: "via Pearson / LinkedIn",
    issueDate: "Nov 15, 2026",
    formattedDate: "Completed: 15 Nov 2026",
    credentialId: "41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0",
    verificationUrl: "https://www.linkedin.com/learning/certificates/41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0",
    certificateFile: "pearson-python.jpeg",
    category: "python",
    allCategories: ["python", "programming", "all"],
    iconType: "python",
    skills: ["Python", "Object-Oriented Programming", "Algorithmic Logic", "Data Structures"],
    summary:
      "Comprehensive certification verifying mastery of foundational and intermediate Python programming, procedural logic, control flows, data structures, and clean coding best practices.",
    featured: true
  },
  {
    id: "nasscom-ai-specialist",
    title: "Virtual Internship Program: AI Specialist - BFSI",
    shortTitle: "AI Specialist - BFSI",
    issuer: "NASSCOM FutureSkills Prime & SmartBridge",
    issuerSubtitle: "via NASSCOM & SmartBridge",
    issueDate: "October 23, 2026",
    formattedDate: "Completed: 23 Oct 2026",
    credentialId: "VIP-BFSI-2026-0059",
    verificationUrl: "https://www.nasscom.in",
    certificateFile: "nasscom-ai-specialist.jpeg",
    category: "ai-ml",
    allCategories: ["ai-ml", "all"],
    iconType: "ai",
    skills: ["Artificial Intelligence", "BFSI Domain", "Risk & Fraud Detection", "Financial Analytics", "Machine Learning"],
    summary:
      "Industry-integrated virtual internship with hands-on exposure to AI in Financial Services, Risk & Fraud Detection, and Data Analytics for Banking, Financial Services, and Insurance (BFSI).",
    featured: true
  },
  {
    id: "imarticus-c-cpp",
    title: "Certificate of Proficiency: C & C++ Programming (Grade: A+)",
    shortTitle: "C & C++ Programming (Grade A+)",
    issuer: "Imarticus Learning & NSDC",
    issuerSubtitle: "via Imarticus Learning",
    issueDate: "08 May 2026",
    formattedDate: "Completed: 08 May 2026",
    credentialId: "MJGGG4U60KBK",
    verificationUrl: "https://imarticus.org",
    certificateFile: "imarticus-c-cpp.jpeg",
    category: "programming",
    allCategories: ["programming", "all"],
    iconType: "code",
    skills: ["C", "C++", "Memory Management", "Object-Oriented Programming", "Data Structures"],
    summary:
      "Graduated with Grade A+ demonstrating advanced competency in C and C++ programming, pointers, memory allocation, object-oriented architectures, and algorithmic problem solving.",
    featured: true
  },
  {
    id: "nptel-digital-marketing",
    title: "Digital Marketing in the AI Era - Part 1 (84% Elite)",
    shortTitle: "Digital Marketing in AI Era (84% Elite)",
    issuer: "NPTEL & IIT Madras (Ministry of Education)",
    issuerSubtitle: "via NPTEL & IIT Madras",
    issueDate: "Aug - Sep 2026",
    formattedDate: "Completed: Sep 2026",
    credentialId: "NPTEL26MG139S587502034",
    verificationUrl: "https://nptel.ac.in",
    certificateFile: "nptel-digital-marketing.jpeg",
    category: "ai-ml",
    allCategories: ["ai-ml", "all"],
    iconType: "ai",
    skills: ["AI Marketing Tools", "Digital Strategy", "Conversion Analytics", "Audience Targeting"],
    summary:
      "Achieved an Elite 84% score on an accredited technical curriculum examining artificial intelligence applications in digital marketing, algorithmic audience targeting, and analytics.",
    featured: true
  },
  {
    id: "imarticus-business-communication",
    title: "Certificate of Proficiency: Business Communication (Grade: A+)",
    shortTitle: "Business Communication (Grade A+)",
    issuer: "Imarticus Learning & NSDC",
    issuerSubtitle: "via Imarticus Learning",
    issueDate: "20 January 2026",
    formattedDate: "Completed: 20 Jan 2026",
    credentialId: "1EHUQA4YMMXAG",
    verificationUrl: "https://imarticus.org",
    certificateFile: "imarticus-business-communication.jpeg",
    category: "programming",
    allCategories: ["programming", "all"],
    iconType: "code",
    skills: ["Professional Communication", "Technical Writing", "Presentation", "Executive Reporting"],
    summary:
      "Graduated with Grade A+ verifying professional business communication, technical documentation, public presentation strategies, and cross-functional engineering collaboration.",
    featured: false
  },
  {
    id: "vortexa3-hackathon",
    title: "VORTEXA 3.0 - 12-Hour Hackathon Certificate of Appreciation",
    shortTitle: "VORTEXA 3.0 National Hackathon",
    issuer: "Dr. D. Y. Patil Institute of Technology (DYP DPU)",
    issuerSubtitle: "via Dept of AI & Data Science",
    issueDate: "2026",
    formattedDate: "Completed: 2026",
    credentialId: "VORTEXA-3.0-HACK",
    verificationUrl: "https://vortexa.dev",
    certificateFile: "vortexa3-hackathon.jpeg",
    category: "hackathons",
    allCategories: ["hackathons", "ai-ml", "all"],
    iconType: "trophy",
    skills: ["12-Hour Hackathon Sprint", "AI Prototyping", "Team Engineering", "Innovation"],
    summary:
      "Selected participant in the VORTEXA 3.0 12-hour national hackathon, collaborating to design, build, and pitch an end-to-end prototype under stringent hackathon constraints.",
    featured: true
  },
  {
    id: "dyp-eureka",
    title: "EUREKA! Campus Round 2026 - Certificate of Participation",
    shortTitle: "DYP EUREKA! Campus Round 2026",
    issuer: "DY Patil College of Engineering & Innovation, Varale",
    issuerSubtitle: "via E-Cell DYPCOEI",
    issueDate: "14th August 2026",
    formattedDate: "Completed: 14 Aug 2026",
    credentialId: "DYP-EUREKA-2026",
    verificationUrl: "https://dypatil.edu",
    certificateFile: "dyp-eureka.jpeg",
    category: "hackathons",
    allCategories: ["hackathons", "all"],
    iconType: "trophy",
    skills: ["Technical Exhibition", "Project Pitching", "Engineering Innovation"],
    summary:
      "Certificate of recognition for active participation and project presentation at the EUREKA! Campus Round 2026 engineering and entrepreneurship symposium.",
    featured: false
  },
  {
    id: "zeal-eureka",
    title: "EUREKA! Campus Round 2026 - Road to Enterprise",
    shortTitle: "Zeal EUREKA! Campus Round 2026",
    issuer: "Zeal College of Engineering & Research, Induri, Pune",
    issuerSubtitle: "via ZCOER E-Cell",
    issueDate: "25th August 2026",
    formattedDate: "Completed: 25 Aug 2026",
    credentialId: "ZEAL-EUREKA-2026",
    verificationUrl: "https://zeal.edu.in",
    certificateFile: "zeal-eureka.jpeg",
    category: "hackathons",
    allCategories: ["hackathons", "all"],
    iconType: "trophy",
    skills: ["National Entrepreneurship Challenge", "Applied Technology", "Project Demonstration"],
    summary:
      "Certificate of participation for demonstrating enthusiasm and engineering innovation at the ZCOER E-Cell EUREKA! Campus Round 2026 forum.",
    featured: false
  }
];

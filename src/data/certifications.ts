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
  certificateFile: string; // PNG/SVG image for display
  pdfFile?: string; // Companion PDF file in public/certificates/
  skills: string[];
  summary: string;
  featured: boolean;
}

export const certificationsData: CertificationItem[] = [
  {
    id: "pearson-python",
    title: "Introduction to Python: Learn How to Program Today with Python",
    shortTitle: "Introduction to Python",
    issuer: "Pearson / LinkedIn Learning",
    issuerSubtitle: "via Pearson & LinkedIn",
    issueDate: "Nov 15, 2026",
    formattedDate: "15 November 2026",
    credentialId: "41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0",
    verificationUrl: "https://www.linkedin.com/learning/certificates/41a247e8794dd8b1df87bd096b8d683896fdc8fadf18ea23b64dac3f481fa1c0",
    certificateFile: "pearson-python.png",
    pdfFile: "pearson-python.pdf",
    skills: ["Python", "Object-Oriented Programming", "Algorithmic Logic", "Data Structures"],
    summary:
      "Comprehensive certification verifying mastery of foundational and intermediate Python programming, procedural logic, control flows, data structures, and clean coding best practices.",
    featured: true
  },
  {
    id: "nasscom-ai-specialist",
    title: "Virtual Internship Program: AI Specialist - BFSI",
    shortTitle: "AI Specialist - BFSI",
    issuer: "NASSCOM",
    issuerSubtitle: "via NASSCOM FutureSkills",
    issueDate: "Aug - Oct 2026",
    formattedDate: "28 October 2026",
    credentialId: "NASSCOM-BFSI-2026",
    verificationUrl: "https://www.nasscom.in",
    certificateFile: "nasscom-ai-specialist.png",
    pdfFile: "nasscom-ai-specialist.pdf",
    skills: ["Artificial Intelligence", "BFSI Domain", "Risk & Fraud Detection", "Financial Analytics", "Machine Learning"],
    summary:
      "Industry-integrated virtual internship with hands-on exposure to AI in Financial Services, Risk & Fraud Detection, and Data Analytics for Banking, Financial Services, and Insurance (BFSI).",
    featured: true
  },
  {
    id: "imarticus-c-cpp",
    title: "C & C++ Programming (Grade: A+)",
    shortTitle: "C & C++ Programming",
    issuer: "Imarticus Learning",
    issuerSubtitle: "via Imarticus Learning",
    issueDate: "08 May 2026",
    formattedDate: "08 May 2026",
    credentialId: "MJGGG4U60KBK",
    verificationUrl: "https://imarticus.org",
    certificateFile: "imarticus-c-cpp.png",
    pdfFile: "imarticus-c-cpp.pdf",
    skills: ["C", "C++", "Memory Management", "Object-Oriented Programming", "Data Structures"],
    summary:
      "Graduated with Grade A+ demonstrating advanced competency in C and C++ programming, pointers, memory allocation, object-oriented architectures, and algorithmic problem solving.",
    featured: true
  },
  {
    id: "nptel-digital-marketing",
    title: "Digital Marketing in the AI Era - Part 1 (84% Elite)",
    shortTitle: "Digital Marketing in AI Era",
    issuer: "NPTEL (Ministry of Education)",
    issuerSubtitle: "via NPTEL & IIT",
    issueDate: "Aug - Sep 2026",
    formattedDate: "25 September 2026",
    credentialId: "NPTEL26MG139S587502034",
    verificationUrl: "https://nptel.ac.in",
    certificateFile: "nptel-digital-marketing.png",
    pdfFile: "nptel-digital-marketing.pdf",
    skills: ["AI Marketing Tools", "Digital Strategy", "Conversion Analytics", "SEO & Distribution"],
    summary:
      "Achieved an Elite 84% score on an accredited technical curriculum examining artificial intelligence applications in digital marketing, algorithmic audience targeting, and analytics.",
    featured: true
  },
  {
    id: "imarticus-business-communication",
    title: "Business Communication (Grade: A+)",
    shortTitle: "Business Communication",
    issuer: "Imarticus Learning",
    issuerSubtitle: "via Imarticus Learning",
    issueDate: "20 Jan 2026",
    formattedDate: "20 January 2026",
    credentialId: "1EHUQA4YMMXAG",
    verificationUrl: "https://imarticus.org",
    certificateFile: "imarticus-business-communication.png",
    pdfFile: "imarticus-business-communication.pdf",
    skills: ["Professional Communication", "Technical Writing", "Presentation", "Executive Reporting"],
    summary:
      "Graduated with Grade A+ verifying professional business communication, technical documentation, public presentation strategies, and cross-functional engineering collaboration.",
    featured: true
  },
  {
    id: "vortexa3-hackathon",
    title: "VORTEXA 3.0 National Hackathon",
    shortTitle: "VORTEXA 3.0 Hackathon",
    issuer: "Vortexa Hackathon Committee",
    issuerSubtitle: "via National Hackathon",
    issueDate: "2026",
    formattedDate: "14 March 2026",
    credentialId: "VORTEXA-3.0-HACK",
    verificationUrl: "https://vortexa.dev",
    certificateFile: "vortexa3-hackathon.png",
    pdfFile: "vortexa3-hackathon.pdf",
    skills: ["Hackathon Sprint", "Full-Stack Rapid Prototyping", "Team Leadership", "UI/UX"],
    summary:
      "Selected participant in the VORTEXA 3.0 national hackathon, collaborating to design, build, and pitch an end-to-end software prototype under stringent hackathon constraints.",
    featured: true
  },
  {
    id: "dyp-eureka",
    title: "DYP Eureka Technical Symposium",
    shortTitle: "DYP Eureka Symposium",
    issuer: "Dr. D. Y. Patil Engineering",
    issuerSubtitle: "via Technical Symposium",
    issueDate: "2026",
    formattedDate: "18 February 2026",
    credentialId: "DYP-EUREKA-2026",
    verificationUrl: "https://dypatil.edu",
    certificateFile: "dyp-eureka.png",
    pdfFile: "dyp-eureka.pdf",
    skills: ["Technical Presentation", "Innovation", "Engineering Design"],
    summary:
      "Certificate of recognition for presenting engineering projects and technical innovations at the DYP Eureka technical symposium.",
    featured: false
  },
  {
    id: "zeal-eureka",
    title: "Zeal Eureka Technical Competition",
    shortTitle: "Zeal Eureka Competition",
    issuer: "Zeal College of Engineering",
    issuerSubtitle: "via State Level Competition",
    issueDate: "2026",
    formattedDate: "04 April 2026",
    credentialId: "ZEAL-EUREKA-2026",
    verificationUrl: "https://zeal.edu.in",
    certificateFile: "zeal-eureka.png",
    pdfFile: "zeal-eureka.pdf",
    skills: ["Project Exhibition", "Competition", "Applied Engineering"],
    summary:
      "Recognized for technical competition and project exhibition participation at Zeal Eureka engineering forum.",
    featured: false
  }
];

export interface AchievementItem {
  id: string;
  title: string;
  category: "Hackathon" | "Innovation" | "Competition" | "Workshop" | "Leadership";
  organization: string;
  date: string;
  description: string;
  highlights: string[];
  badgeText: string;
  verificationNote?: string;
  certificatePdf?: string; // Connected directly to the uploaded certificate PDF!
}

export const achievementsData: AchievementItem[] = [
  {
    id: "sih-participation",
    title: "Smart India Hackathon (SIH) Participant",
    category: "Hackathon",
    organization: "Ministry of Education & AICTE, Govt. of India",
    date: "2023 - 2024",
    description:
      "Selected to participate in the prestigious Smart India Hackathon, tackling complex real-world national problems through collaborative software engineering and rapid prototyping.",
    highlights: [
      "Collaborated in a multidisciplinary team to engineer a scalable digital solution under stringent time constraints",
      "Contributed to system design, API integrations, and intuitive frontend user interfaces",
      "Delivered a functional technical demonstration and presentation to industry and academic jury members"
    ],
    badgeText: "National Initiative",
    verificationNote: "Verified SIH Team Participation"
  },
  {
    id: "vortexa-hackathon",
    title: "VORTEXA 3.0 National Hackathon Participant",
    category: "Hackathon",
    organization: "Vortexa Hackathon Committee",
    date: "2026",
    description:
      "Participated in the competitive VORTEXA 3.0 national hackathon, developing practical software prototypes and pitching solutions to engineering judges.",
    highlights: [
      "Rapidly developed and pitched a functional application prototype under intensive hackathon timelines",
      "Integrated full-stack web technologies, modern responsive UX, and backend API endpoints",
      "Collaborated on feature prioritization and competitive software presentation"
    ],
    badgeText: "Hackathon Participant",
    verificationNote: "Certificate Uploaded in public/certificates/vortexa3-hackathon.pdf",
    certificatePdf: "/certificates/vortexa3-hackathon.pdf"
  },
  {
    id: "dyp-eureka-innovation",
    title: "DYP Eureka Technical Symposium & Project Competition",
    category: "Competition",
    organization: "Dr. D. Y. Patil Group of Institutions",
    date: "2026",
    description:
      "Selected participant at the DYP Eureka technical symposium, presenting engineering projects and technological innovations to collegiate panels.",
    highlights: [
      "Showcased technical projects focusing on computer engineering innovation and practical utility",
      "Engaged in technical evaluations and peer-to-peer design reviews with faculty and industry guests",
      "Awarded certificate of technical presentation and merit"
    ],
    badgeText: "Technical Symposium",
    verificationNote: "Certificate Uploaded in public/certificates/dyp-eureka.pdf",
    certificatePdf: "/certificates/dyp-eureka.pdf"
  },
  {
    id: "zeal-eureka-competition",
    title: "Zeal Eureka Technical Competition & Exhibition",
    category: "Competition",
    organization: "Zeal College of Engineering & Research",
    date: "2026",
    description:
      "Participated in the Zeal Eureka inter-college technical competition and project exhibition showcasing applied software engineering.",
    highlights: [
      "Exhibited engineering implementations and algorithmic problem solving",
      "Demonstrated system architecture, UI design, and responsive web paradigms",
      "Awarded official certificate of participation"
    ],
    badgeText: "Project Exhibition",
    verificationNote: "Certificate Uploaded in public/certificates/zeal-eureka.pdf",
    certificatePdf: "/certificates/zeal-eureka.pdf"
  },
  {
    id: "technical-innovation",
    title: "Innovative Engineering Project Deployments",
    category: "Innovation",
    organization: "Independent & Academic Research",
    date: "2023 - Present",
    description:
      "Designed and deployed impactful software platforms including PromptShield (LLM Security Firewall), RentHub (P2P Rental Marketplace), and FinNews AI (Financial Summarizer).",
    highlights: [
      "Pioneered defense mechanisms against prompt injection and LLM security vulnerabilities",
      "Engineered end-to-end full-stack architectures utilizing modern cloud and container paradigms",
      "Focused on real-world utility, user experience, and production-grade stability"
    ],
    badgeText: "Engineering Impact",
    verificationNote: "Active Open-Source & Portfolio Projects"
  },
  {
    id: "workshops-training",
    title: "NASSCOM & Advanced Industry Virtual Internships",
    category: "Workshop",
    organization: "NASSCOM & Academic Partners",
    date: "2026",
    description:
      "Completed intensive industry-aligned training including NASSCOM's AI Specialist - BFSI program covering machine learning, risk analytics, and fraud detection.",
    highlights: [
      "Hands-on immersion in AI for financial services and banking risk detection systems",
      "Mastered data analytics workflows for high-volume enterprise BFSI applications",
      "Awarded official certificate of completion from NASSCOM"
    ],
    badgeText: "Industry Certified",
    verificationNote: "Certificate Uploaded in public/certificates/nasscom-ai-specialist.pdf",
    certificatePdf: "/certificates/nasscom-ai-specialist.pdf"
  }
];

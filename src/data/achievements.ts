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
    id: "coding-competitions",
    title: "Collegiate & Online Coding Competitions",
    category: "Competition",
    organization: "Competitive Programming Platforms & Tech Fests",
    date: "2022 - Present",
    description:
      "Regularly engaged in algorithmic problem-solving contests, timed coding sprints, and collegiate technical symposiums focusing on Data Structures and Algorithms.",
    highlights: [
      "Solved diverse algorithmic challenges involving graph theory, dynamic programming, and optimization",
      "Demonstrated proficiency in Python, C++, and efficient algorithm design under time pressure",
      "Continuously honing competitive programming skills across platforms"
    ],
    badgeText: "Problem Solving",
    verificationNote: "Verified Collegiate Participation"
  },
  {
    id: "workshops-training",
    title: "Advanced Technical Workshops & Hands-on Seminars",
    category: "Workshop",
    organization: "Academic Institutions & Industry Experts",
    date: "2023 - 2024",
    description:
      "Attended rigorous workshops covering Artificial Intelligence, Full-Stack System Design, Cloud Deployments, and Modern Application Security practices.",
    highlights: [
      "Completed hands-on practical labs on Generative AI pipelines and LLM inference optimization",
      "Participated in deep-dive sessions on relational schema design and API performance tuning",
      "Engaged with senior software engineers and industry mentors to adopt enterprise best practices"
    ],
    badgeText: "Continuous Learning",
    verificationNote: "Verified Workshop Attendee"
  }
];


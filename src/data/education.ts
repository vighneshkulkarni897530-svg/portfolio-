export interface EducationItem {
  id: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  location: string;
  startYear: string;
  endYear?: string; // Editable (e.g. 2025 or blank if ongoing)
  grade?: string;
  description: string;
  relevantCoursework: string[];
  keyHighlights: string[];
  isCurrent: boolean;
}

export const educationData: EducationItem[] = [
  {
    id: "dypcoei-btech",
    degree: "Bachelor of Technology (B.Tech)",
    fieldOfStudy: "Computer Engineering",
    institution: "Dr. D. Y. Patil College of Engineering and Innovation",
    location: "Pune, Maharashtra, India",
    startYear: "2025",
    endYear: "2029",
    grade: "CGPA: 9.44 / 10 (Sem 3: 10.00 SGPA)",
    description:
      "B.Tech Computer Engineering student (9.44 CGPA; Sem 3: 10.00 SGPA; First Year 2025–2026: 9.18 CGPA [Sem 1: 9.41, Sem 2: 8.95]) specializing in algorithms, full-stack systems architecture, AI, and software security.",
    relevantCoursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (C++, Java)",
      "Database Management Systems & SQL",
      "Operating Systems & Systems Architecture",
      "Computer Networks & Security Protocols",
      "Artificial Intelligence & Machine Learning",
      "Software Engineering & Project Management"
    ],
    keyHighlights: [
      "Active participant in technical symposiums, hackathons, and open-source seminars",
      "Collaborated on practical engineering projects addressing real-world problem statements",
      "Engaged in collegiate developer communities fostering peer-to-peer coding sessions"
    ],
    isCurrent: true
  },
  {
    id: "hsc-sgm-college",
    degree: "Higher Secondary Certificate (HSC)",
    fieldOfStudy: "Science Stream (PCM)",
    institution: "SGM College, Karad (Sadguru Gadage Maharaj College)",
    location: "Karad, Maharashtra, India",
    startYear: "2023",
    endYear: "2025",
    grade: "71.83%",
    description: "Maharashtra State Board Higher Secondary Certificate in Physics, Chemistry, Mathematics, and Computer Science Foundations at Sadguru Gadage Maharaj College, Karad.",
    relevantCoursework: ["Advanced Mathematics", "Physics", "Chemistry", "Computer Science Foundations"],
    keyHighlights: ["Built strong analytical reasoning and mathematical foundation for computer algorithms"],
    isCurrent: false
  },
  {
    id: "ssc-nehru-vidyalaya",
    degree: "Secondary School Certificate (SSC - Class X)",
    fieldOfStudy: "General Science & Mathematics",
    institution: "Nehru Vidyalaya, Hingangaon Bk",
    location: "Hingangaon Bk, Maharashtra, India",
    startYear: "Maharashtra Board",
    endYear: "",
    grade: "88.40%",
    description: "Completed Secondary School Certificate (Class X) under Maharashtra State Board with 88.40% aggregate.",
    relevantCoursework: ["Mathematics", "Science & Technology", "English", "Logical Reasoning"],
    keyHighlights: ["Scored 88.40% in SSC Board Examinations"],
    isCurrent: false
  }
];


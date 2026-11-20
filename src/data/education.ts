export interface EducationItem {
  id: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string; // Editable (e.g. 2026)
  grade?: string;
  description: string;
  relevantCoursework: string[];
  keyHighlights: string[];
  isCurrent: boolean;
}

export const educationData: EducationItem[] = [
  {
    id: "dypcoei-be",
    degree: "Bachelor of Engineering (B.E.)",
    fieldOfStudy: "Computer Engineering",
    institution: "Dr. D. Y. Patil College of Engineering and Innovation",
    location: "Pune, Maharashtra, India",
    startYear: "2022",
    endYear: "2026",
    grade: "Pursuing",
    description:
      "Rigorous undergraduate curriculum concentrating on Computer Science principles, algorithms, full-stack systems architecture, artificial intelligence, and software security.",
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
    id: "hsc-school",
    degree: "Higher Secondary Certificate (HSC)",
    fieldOfStudy: "Science Stream (PCM)",
    institution: "Junior College of Science",
    location: "Maharashtra, India",
    startYear: "2020",
    endYear: "2022",
    grade: "Distinction",
    description: "Intensive academic training in Physics, Chemistry, and Advanced Mathematics.",
    relevantCoursework: ["Advanced Mathematics", "Physics", "Chemistry", "Computer Science Foundations"],
    keyHighlights: ["Built strong analytical reasoning and mathematical foundation for computer algorithms"],
    isCurrent: false
  }
];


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
    endYear: "",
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
    id: "hsc-sgm-college",
    degree: "Higher Secondary Certificate (HSC)",
    fieldOfStudy: "Science Stream (PCM)",
    institution: "SGM College, Karad (Sadguru Gadage Maharaj College)",
    location: "Karad, Maharashtra, India",
    startYear: "2023",
    endYear: "2025",
    grade: "Distinction",
    description: "Intensive academic training in Physics, Chemistry, and Advanced Mathematics.",
    relevantCoursework: ["Advanced Mathematics", "Physics", "Chemistry", "Computer Science Foundations"],
    keyHighlights: ["Built strong analytical reasoning and mathematical foundation for computer algorithms"],
    isCurrent: false
  }
];


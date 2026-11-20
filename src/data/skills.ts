export interface SkillItem {
  name: string;
  level: number; // Editable percentage 1-100
  experience?: string;
  iconName?: string;
  isHighlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description: "Core algorithmic problem solving, typed systems, and systems programming.",
    skills: [
      { name: "Python", level: 90, experience: "Primary language for AI, data scripts & FastAPI", isHighlight: true },
      { name: "TypeScript", level: 88, experience: "Type-safe full-stack Next.js and React architectures", isHighlight: true },
      { name: "JavaScript", level: 88, experience: "ES6+, asynchronous programming and modern web APIs", isHighlight: false },
      { name: "C++", level: 82, experience: "Object-oriented programming, algorithms & data structures", isHighlight: false },
      { name: "C", level: 80, experience: "Foundational memory management and systems concepts", isHighlight: false }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Responsive, accessible, and high-performance user interfaces.",
    skills: [
      { name: "React", level: 90, experience: "Component architectures, custom hooks, and state management", isHighlight: true },
      { name: "Next.js", level: 88, experience: "App Router, SSR, SSG, Server Actions & API endpoints", isHighlight: true },
      { name: "Tailwind CSS", level: 92, experience: "Utility-first responsive design, dark mode & animation styling", isHighlight: true },
      { name: "HTML", level: 95, experience: "Semantic HTML5, Web Accessibility (a11y) & SEO structures", isHighlight: false },
      { name: "CSS", level: 90, experience: "Flexbox, CSS Grid, keyframe animations & responsive layouts", isHighlight: false }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Scalable REST APIs, asynchronous workers, and secure server architectures.",
    skills: [
      { name: "FastAPI", level: 86, experience: "High-performance Python microservices & AI endpoints", isHighlight: true },
      { name: "Node.js", level: 85, experience: "Event-driven runtime for scalable microservices & APIs", isHighlight: true },
      { name: "Express.js", level: 84, experience: "RESTful routing, middleware pipelines & authentication", isHighlight: false }
    ]
  },
  {
    id: "database",
    title: "Databases & Storage",
    description: "Relational modeling, document stores, and cloud backend databases.",
    skills: [
      { name: "PostgreSQL", level: 85, experience: "Relational schema design, indexes, and complex SQL joins", isHighlight: true },
      { name: "MongoDB", level: 82, experience: "NoSQL document collections, aggregation pipelines & indexing", isHighlight: false },
      { name: "Firebase", level: 80, experience: "Firestore realtime collections, auth & cloud integration", isHighlight: false }
    ]
  },
  {
    id: "ai-development",
    title: "AI & Development Tools",
    description: "Generative AI orchestration, prompt engineering, version control, and APIs.",
    skills: [
      { name: "Generative AI", level: 88, experience: "Model integration, embeddings, and context-aware systems", isHighlight: true },
      { name: "LLM Integration", level: 87, experience: "OpenAI, Groq, Anthropic, and local model inference workflows", isHighlight: true },
      { name: "Prompt Engineering", level: 90, experience: "Few-shot prompting, system prompts, guardrails & evaluation", isHighlight: true },
      { name: "REST APIs", level: 92, experience: "OpenAPI specs, robust error handling, rate limiting & auth", isHighlight: false },
      { name: "Git", level: 88, experience: "Branching strategies, interactive rebasing, merge workflows", isHighlight: false },
      { name: "GitHub", level: 90, experience: "CI/CD actions, repo collaboration, issues and releases", isHighlight: false }
    ]
  }
];


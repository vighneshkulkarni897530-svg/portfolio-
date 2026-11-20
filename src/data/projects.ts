export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  problemStatement: string;
  solutionArchitecture: string[];
  keyFeatures: string[];
  technologies: string[];
  category: "AI & Cybersecurity" | "Full-Stack" | "AI & FinTech" | "3D & Geospatial";
  status: "Completed" | "In Progress";
  year: string;
  githubUrl?: string; // Configurable placeholder
  liveDemoUrl?: string; // Configurable placeholder
  featured: boolean;
  metrics?: { label: string; value: string }[];
}

export const projectsData: Project[] = [
  {
    id: "promptshield",
    title: "PromptShield",
    subtitle: "AI-Powered LLM Security & Injection Defense System",
    description:
      "Advanced cybersecurity safeguard system engineered to detect prompt injection, indirect instructions, adversarial jailbreaks, and unauthorized data disclosure in real time.",
    longDescription:
      "PromptShield acts as an intelligent security gateway for enterprise LLM applications. It analyzes inbound user prompts and outbound model generations to intercept adversarial exploits, token manipulation, system prompt leaks, and sensitive data exfiltration before malicious payloads reach mission-critical models.",
    problemStatement:
      "Modern Large Language Model applications are susceptible to prompt injection, indirect jailbreaks, and data extraction attacks that can override system prompts, execute unauthorized commands, or exfiltrate private credentials.",
    solutionArchitecture: [
      "Inbound Request Interceptor built with FastAPI microservices analyzing token patterns and semantic intent.",
      "Multi-stage classifier evaluating prompt vector embeddings against known jailbreak taxonomies.",
      "PostgreSQL relational store tracking security audit logs, incident heuristics, and risk-severity metrics.",
      "Modern React & TypeScript analytics portal displaying live threat telemetry, attack vectors, and inspection rules."
    ],
    keyFeatures: [
      "Real-time semantic prompt evaluation and jailbreak prevention",
      "Indirect prompt injection filtering from untrusted third-party contexts",
      "Automated Personally Identifiable Information (PII) and credential redaction",
      "Configurable defense sensitivity tiers and policy enforcement rules",
      "Forensic audit trail with full request/response risk classification"
    ],
    technologies: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Tailwind CSS"],
    category: "AI & Cybersecurity",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/promptshield", // Configurable placeholder
    liveDemoUrl: "https://promptshield-demo.vercel.app", // Configurable placeholder
    featured: true,
    metrics: [
      { label: "Threat Detection Rate", value: "98.4%" },
      { label: "Inspection Latency", value: "< 85ms" },
      { label: "Vulnerability Vectors", value: "12+ Types" }
    ]
  },
  {
    id: "renthub",
    title: "RentHub",
    subtitle: "Peer-to-Peer Temporary Product Rental Marketplace",
    description:
      "Comprehensive digital marketplace connecting asset owners with verified renters for temporary equipment, tools, and consumer product rentals.",
    longDescription:
      "RentHub eliminates the overhead of buying high-cost goods for short-term use. Built with a responsive Next.js frontend and a scalable MongoDB document database, it offers an end-to-end rental lifecycle including availability booking, identity verification, deposit escrow calculation, and automated agreement generation.",
    problemStatement:
      "Individuals and businesses frequently need specialized tools, cameras, and equipment for one-off occasions, yet existing platforms lack transparent pricing, deposit safety mechanisms, and intuitive booking timelines.",
    solutionArchitecture: [
      "Server-rendered Next.js App Router for optimized SEO indexability of rental catalog listings.",
      "TypeScript data schemas ensuring end-to-end type safety between frontend UI and API handlers.",
      "MongoDB document store supporting flexible item attributes, pricing tiers, and calendar date-range indexing.",
      "Modular components for real-time cost calculation, security deposits, and booking management."
    ],
    keyFeatures: [
      "Dynamic product catalog with multi-category filters, search, and geo-availability",
      "Interactive calendar booking widget with slot availability and instant rate calculation",
      "User profile ratings, owner badges, and verified rental history",
      "Order status workflow: Booking Request, Confirmed, Picked Up, Returned, and Inspected",
      "Responsive design tailored for seamless smartphone, tablet, and desktop experiences"
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Node.js"],
    category: "Full-Stack",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/renthub", // Configurable placeholder
    liveDemoUrl: "https://renthub-platform.vercel.app", // Configurable placeholder
    featured: true,
    metrics: [
      { label: "Search Response", value: "< 120ms" },
      { label: "Mobile Responsive", value: "100%" },
      { label: "Product Categories", value: "15+" }
    ]
  },
  {
    id: "wepsun-engineering",
    title: "Wepsun Engineering Solutions",
    subtitle: "Elevator AMC & Maintenance Operations Management Platform",
    description:
      "Enterprise lift maintenance and Annual Maintenance Contract (AMC) operations platform with technician dispatch, service checklists, and breakdown ticket reporting.",
    longDescription:
      "Wepsun Engineering Solutions streamlines field operations for elevator engineering firms. It transforms paper-based service cards and manual logs into a high-visibility digital platform, ensuring prompt fault dispatch, statutory compliance tracking, preventive maintenance cycles, and customer satisfaction.",
    problemStatement:
      "Commercial lift maintenance companies struggle with missed routine inspection schedules, delayed breakdown response times, and fragmented paper records between facility managers and field technicians.",
    solutionArchitecture: [
      "React-powered web portal providing dispatchers with live technician availability and task queues.",
      "Node.js & Express RESTful API server handling high-throughput ticket lifecycles and notifications.",
      "PostgreSQL relational database with normalized schema for client buildings, elevator serials, and AMC contracts.",
      "Automated service report generation delivering digital sign-off records to clients upon ticket closure."
    ],
    keyFeatures: [
      "Automated AMC renewal reminders and contract lifecycle tracker",
      "Smart technician assignment based on proximity, pending workloads, and skillset",
      "Mobile-friendly service inspection checklists with mandatory photo validation",
      "Breakdown complaint escalation engine with SLA countdown timer",
      "Executive analytics dashboard reporting Mean Time to Resolution (MTTR) and recurring defects"
    ],
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
    category: "Full-Stack",
    status: "Completed",
    year: "2023",
    githubUrl: "https://github.com/vighneshkulkarni/wepsun-engineering", // Configurable placeholder
    liveDemoUrl: "https://wepsun-engineering.vercel.app", // Configurable placeholder
    featured: true,
    metrics: [
      { label: "Field Ticket Tracking", value: "100% Digital" },
      { label: "SLA Compliance", value: "95%+" },
      { label: "AMC Record Accuracy", value: "99.9%" }
    ]
  },
  {
    id: "finnews-ai",
    title: "FinNews AI",
    subtitle: "AI-Driven Financial News & Market Intelligence Synthesizer",
    description:
      "Intelligent financial news simplification platform converting dense economic reports, filings, and earnings into clear, actionable, jargon-free market insights.",
    longDescription:
      "FinNews AI democratizes financial literacy for modern investors and students. Leveraging ultra-fast Groq AI inference and custom prompt-engineering pipelines, the system processes breaking financial publications and distills them into digestible bullet summaries, key takeaways, and market sentiment indicators.",
    problemStatement:
      "Financial news is saturated with complex jargon, opaque corporate language, and 50-page earnings filings, making it difficult for retail investors and beginners to extract meaningful takeaways quickly.",
    solutionArchitecture: [
      "FastAPI backend streaming news ingestion pipelines and orchestrating LLM prompt chains.",
      "Groq AI Llama integration delivering ultra-fast generation speeds (< 1 second summary turnaround).",
      "Carefully engineered prompt templates enforcing neutrality, plain English translation, and key fact extraction.",
      "Interactive reader UI with market impact tagging and follow-up contextual inquiry."
    ],
    keyFeatures: [
      "Automated jargon translation explaining terms like 'Quantitative Tightening' or 'EBITDA' in context",
      "Instant 3-bullet executive summary and key takeaways for every market headline",
      "Sentiment classification identifying Bullish, Bearish, or Neutral impact on specific tickers",
      "Interactive Q&A assistant to clarify financial concepts directly on the article",
      "Clean, distraction-free reading experience optimized for high-information density"
    ],
    technologies: ["Python", "FastAPI", "Groq AI", "React", "TypeScript", "Tailwind CSS"],
    category: "AI & FinTech",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/finnews-ai", // Configurable placeholder
    liveDemoUrl: "https://finnews-ai.vercel.app", // Configurable placeholder
    featured: true,
    metrics: [
      { label: "Summarization Speed", value: "< 1.2s" },
      { label: "Jargon Reduction", value: "70%" },
      { label: "Readability Score", value: "Grade 8 English" }
    ]
  },
  {
    id: "digital-twin-ulpin",
    title: "3D Digital Twin / ULPIN",
    subtitle: "Geospatial 3D Land & Property Visualization Platform",
    description:
      "Interactive 3D digital twin system visualizing geospatial land parcels, zoning data, and property boundaries mapped to Unique Land Parcel Identification Numbers (ULPIN).",
    longDescription:
      "This project bridges geographic data and 3D web graphics to enable modern land administration. By projecting cadastral parcel maps into an interactive 3D WebGL viewport, users and town planners can inspect terrain topography, zoning envelopes, parcel metrics, and infrastructure proximity in real time.",
    problemStatement:
      "Traditional 2D revenue cadastral maps fail to communicate vertical topography, structural density, and spatial relationships necessary for modern urban planning, land record verification, and infrastructure development.",
    solutionArchitecture: [
      "Next.js and TypeScript application providing responsive UI controls and spatial query interfaces.",
      "Interactive 3D rendering pipeline utilizing Three.js and WebGL for terrain and parcel extrusion.",
      "ULPIN mapping layer linking standardized 14-digit alpha-numeric land identifiers to coordinate polygons.",
      "Dynamic inspector overlay displaying land classification, perimeter boundaries, and soil metrics."
    ],
    keyFeatures: [
      "High-performance 3D parcel mesh rendering with orbit, pan, and tilt camera controls",
      "Interactive parcel selection with instant cadastral attribute inspector",
      "Layer toggling for topographic elevation, boundary lines, and zoning classifications",
      "Search by Unique Land Parcel Identification Number (ULPIN) or coordinate pair",
      "Responsive layout maintaining smooth 60 FPS viewport navigation"
    ],
    technologies: ["Next.js", "TypeScript", "Three.js / WebGL", "Tailwind CSS"],
    category: "3D & Geospatial",
    status: "In Progress",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/3d-digital-twin-ulpin", // Configurable placeholder
    liveDemoUrl: "https://digital-twin-ulpin.vercel.app", // Configurable placeholder
    featured: true,
    metrics: [
      { label: "Rendering Performance", value: "60 FPS" },
      { label: "Identifier Standard", value: "ULPIN Compliant" },
      { label: "Spatial Dimension", value: "Full 3D WebGL" }
    ]
  }
];


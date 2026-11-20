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
  image: string;
  githubUrl?: string;
  liveDemoUrl: string;
  supportsIframe?: boolean;
  featured: boolean;
  metrics?: { label: string; value: string }[];
}

export const projectsData: Project[] = [
  {
    id: "promptshield",
    title: "LeakLock AI / PromptShield",
    subtitle: "AI Security & Data Protection Platform (VORTEXA 3.0)",
    image: "/images/projects/promptshield.png",
    supportsIframe: true,
    description:
      "Advanced AI security safeguard platform built during the VORTEXA 3.0 National Hackathon to detect prompt injections, prevent indirect instructions, and mitigate sensitive data leakage.",
    longDescription:
      "LeakLock AI (PromptShield) acts as an intelligent security gateway for enterprise LLM workloads. It inspects inbound user prompts and outbound model generations in real time to intercept adversarial exploits, token manipulation, system prompt extraction, and sensitive data leakage before untrusted payloads compromise downstream applications.",
    problemStatement:
      "Modern Large Language Model applications are vulnerable to prompt injection, indirect instruction overriding, and data exfiltration, creating critical risks of unauthorized disclosures and compromised system instructions.",
    solutionArchitecture: [
      "Inbound Request Interceptor analyzing token sequences and intent heuristics in real time.",
      "Multi-stage classifier evaluating prompt vector embeddings against known jailbreak taxonomies.",
      "PostgreSQL relational store tracking security audit logs, incident heuristics, and risk-severity metrics.",
      "Modern Next.js & TypeScript security operations dashboard displaying live threat telemetry and policy rules."
    ],
    keyFeatures: [
      "Real-time semantic prompt evaluation and jailbreak prevention",
      "Indirect prompt injection filtering from third-party unstructured inputs",
      "Automated PII and API token masking and redaction",
      "Configurable defense sensitivity tiers and policy enforcement rules",
      "Forensic audit trail with full request/response risk classification"
    ],
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "Tailwind CSS"],
    category: "AI & Cybersecurity",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/promptshield",
    liveDemoUrl: "https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/",
    featured: true,
    metrics: [
      { label: "Threat Detection Rate", value: "98.4%" },
      { label: "Inspection Latency", value: "< 85ms" },
      { label: "Hackathon Track", value: "VORTEXA 3.0" }
    ]
  },
  {
    id: "finnews-ai",
    title: "FinNews AI",
    subtitle: "Financial News Simplifier & Sentiment Analyzer",
    image: "/images/projects/finnews-ai.png",
    supportsIframe: true,
    description:
      "AI-driven financial intelligence synthesizer converting dense economic reports, filings, and earnings into clear, jargon-free market takeaways with sentiment tracking.",
    longDescription:
      "FinNews AI democratizes market analysis for retail investors, analysts, and students. Leveraging high-speed AI inference and targeted prompt-engineering pipelines, the platform processes breaking economic announcements and summarizes them into digestible bullet points, key takeaways, and market sentiment indicators in seconds.",
    problemStatement:
      "Financial publications are saturated with corporate jargon and dense earnings reports, creating high barrier-to-entry for individual investors needing timely, actionable conclusions.",
    solutionArchitecture: [
      "Modern responsive Next.js frontend deployed on Vercel with streaming text summaries.",
      "FastAPI backend microservice managing news ingestion feeds and prompt chaining.",
      "Ultra-fast Groq Llama inference delivering sub-second distillation and sentiment labeling.",
      "Interactive reader UI with market impact tagging and follow-up conceptual inquiry."
    ],
    keyFeatures: [
      "Automated financial jargon translation explaining complex terms in context",
      "Instant 3-bullet executive summary and key takeaways for every market headline",
      "Sentiment classification identifying Bullish, Bearish, or Neutral impact",
      "Interactive reader assistant to clarify financial concepts directly on the article",
      "Clean, distraction-free reading experience optimized for high-information density"
    ],
    technologies: ["React", "TypeScript", "FastAPI", "Python", "Groq AI", "Tailwind CSS"],
    category: "AI & FinTech",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/finnews-ai",
    liveDemoUrl: "https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/",
    featured: true,
    metrics: [
      { label: "Summarization Speed", value: "< 1.2s" },
      { label: "Jargon Reduction", value: "70%" },
      { label: "Readability Score", value: "Grade 8 English" }
    ]
  },
  {
    id: "digital-twin-ulpin",
    title: "3D Cadastre & ULPIN Digital Twin",
    subtitle: "Smart Property Verification & Vertical 3D Land Modeling",
    image: "/images/projects/digital-twin-ulpin.png",
    supportsIframe: true,
    description:
      "Interactive 3D digital twin system visualizing geospatial land parcels, vertical property stratification, and cadastral boundaries mapped to Unique Land Parcel Identification Numbers.",
    longDescription:
      "This project bridges geographic data and 3D web graphics to enable modern land administration. By projecting cadastral parcel maps into an interactive 3D WebGL viewport, users and town planners can inspect terrain topography, zoning envelopes, parcel metrics, and infrastructure proximity in real time.",
    problemStatement:
      "Traditional 2D cadastral revenue maps cannot communicate vertical elevation, structural density, or 3D property tenure boundaries required for multi-level urban infrastructure.",
    solutionArchitecture: [
      "Interactive 3D rendering pipeline utilizing Three.js and WebGL for terrain and parcel extrusion.",
      "ULPIN mapping layer linking standardized 14-digit alpha-numeric land identifiers to coordinate polygons.",
      "Next.js and TypeScript application providing responsive UI controls and spatial query interfaces.",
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
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/3d-digital-twin-ulpin",
    liveDemoUrl: "https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/",
    featured: true,
    metrics: [
      { label: "Rendering Performance", value: "60 FPS" },
      { label: "Identifier Standard", value: "ULPIN Compliant" },
      { label: "Spatial Dimension", value: "Full 3D WebGL" }
    ]
  },
  {
    id: "renthub",
    title: "RentHub 2.0",
    subtitle: "Local Rental Marketplace & Multi-Vendor Shop Portal",
    image: "/images/projects/renthub.png",
    supportsIframe: true,
    description:
      "Full-stack digital rental marketplace connecting equipment owners and local shops with verified renters for short-term tool, gear, and product rentals.",
    longDescription:
      "RentHub 2.0 eliminates the overhead of buying high-cost goods for short-term use. Built with a responsive Next.js frontend and a scalable MongoDB document database, it offers an end-to-end rental lifecycle including availability booking, shop vendor onboarding, deposit escrow calculation, and automated agreement generation.",
    problemStatement:
      "Individuals and businesses frequently need specialized tools, cameras, and equipment for temporary jobs, but lack transparent local inventory, deposit safety mechanisms, and instant booking schedules.",
    solutionArchitecture: [
      "Server-rendered Next.js App Router for optimized SEO indexability of rental catalog listings.",
      "TypeScript data schemas ensuring end-to-end type safety between frontend UI and API handlers.",
      "MongoDB document store supporting flexible item attributes, pricing tiers, and calendar date-range indexing.",
      "Modular components for real-time cost calculation, security deposits, and booking management."
    ],
    keyFeatures: [
      "Dynamic product catalog with multi-category filters, search, and geo-availability",
      "Interactive calendar booking widget with slot availability and instant rate calculation",
      "Shop vendor portal for item management, booking requests, and turnover tracking",
      "Order status workflow: Booking Request, Confirmed, Picked Up, Returned, and Inspected",
      "Responsive design tailored for smartphone, tablet, and desktop viewports"
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Node.js"],
    category: "Full-Stack",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/renthub",
    liveDemoUrl: "https://rent-hub2-0.vercel.app/",
    featured: true,
    metrics: [
      { label: "Search Response", value: "< 120ms" },
      { label: "Mobile Responsive", value: "100%" },
      { label: "Platform Version", value: "v2.0 Production" }
    ]
  },
  {
    id: "microprocessor-8086",
    title: "8086 Microprocessor Architecture Simulator",
    subtitle: "Interactive Assembly Execution & CPU Architecture Visualizer",
    image: "/images/projects/microprocessor-8086.png",
    supportsIframe: true,
    description:
      "Interactive web-based educational simulator modeling the Intel 8086 microprocessor internal registers, memory segmentation, ALU operations, and assembly instruction cycles.",
    longDescription:
      "Engineered to help computer engineering students master computer architecture and assembly programming. The simulator visualizes the 8086 Execution Unit (EU) and Bus Interface Unit (BIU), allowing users to step through instructions, inspect General Purpose Registers (AX, BX, CX, DX), segment offsets, and status flags in real time.",
    problemStatement:
      "Computer engineering students frequently struggle to visualize how assembly opcodes modify internal CPU registers, flag bits, and segmented memory spaces during low-level execution.",
    solutionArchitecture: [
      "Custom assembly instruction tokenizer and parser executing supported 8086 mnemonics.",
      "Interactive register visualization matrix tracking high and low byte register values.",
      "Segmented memory visualizer mapping Logical Addresses to 20-bit Physical Addresses (Segment:Offset).",
      "Step-by-step clock cycle simulation detailing instruction fetch, decode, and execute stages."
    ],
    keyFeatures: [
      "Live register bank display (AX, BX, CX, DX, SI, DI, BP, SP, IP)",
      "Interactive Flag Register display with Zero, Sign, Carry, Overflow, and Parity bits",
      "Physical address calculation helper translating segment:offset addresses",
      "Code editor with preset assembly code examples and syntax validation",
      "Step-by-step and continuous execution modes with customizable execution speeds"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Web Assembly"],
    category: "Full-Stack",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/8086-microprocessor-architecture",
    liveDemoUrl: "https://8086-microprocessor-architecture.vercel.app/",
    featured: true,
    metrics: [
      { label: "Execution Mode", value: "Step & Run" },
      { label: "Registers Simulated", value: "14 Architecture" },
      { label: "Target Microprocessor", value: "Intel 8086" }
    ]
  },
  {
    id: "voice-of-village",
    title: "Voice of Village (Gram Panchayat Samasya Nivaran)",
    subtitle: "Civic Public Grievance Redressal & Rural Governance Portal",
    image: "/images/projects/voice-of-village.png",
    supportsIframe: true,
    description:
      "Civic governance platform built for Maharashtra Gram Panchayats enabling rural residents to submit public infrastructure grievances, track resolution stages, and receive verified administrative updates.",
    longDescription:
      "Voice of Village bridges the administrative gap between village citizens and local Gram Panchayat authorities. Residents can submit geo-tagged complaints regarding roads, water supply, electricity, and sanitation, while elected representatives and village officers track remediation progress on a centralized municipal dashboard.",
    problemStatement:
      "Rural citizens face severe friction reporting local public infrastructure defects due to paper-bound complaint processes and lack of resolution tracking transparency.",
    solutionArchitecture: [
      "Bilingual user interface (Marathi & English) optimized for mobile browser accessibility.",
      "Grievance classification engine categorizing issues into sanitation, water, power, and civil works.",
      "Role-based authorization portal for Panchayat administrators to triage and dispatch technicians.",
      "SMS and status tracking pipeline giving citizens real-time resolution visibility."
    ],
    keyFeatures: [
      "Citizen grievance submission form with photo attachment and location tagging",
      "Public tracking portal allowing tracking via unique grievance token IDs",
      "Gram Panchayat administrative portal with service level agreements (SLAs)",
      "Transparent resolution confirmation with photographic proof before ticket closure",
      "Responsive, lightweight design optimized for variable 3G/4G rural mobile connections"
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    category: "Full-Stack",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/voice-of-village",
    liveDemoUrl: "https://voice-of-village123.vercel.app/",
    featured: true,
    metrics: [
      { label: "Civic Initiative", value: "Gram Panchayat" },
      { label: "Bilingual UI", value: "Marathi / English" },
      { label: "Ticket Resolution", value: "Full Audit Trail" }
    ]
  },
  {
    id: "railway-train-schedule",
    title: "Railway Train Schedule System",
    subtitle: "Live Train Timetable & Transit Route Tracking Management",
    image: "/images/projects/railway-train-schedule.png",
    supportsIframe: true,
    description:
      "Interactive railway timetable and transit schedule management platform providing real-time route inspection, station stops, arrival/departure timelines, and platform assignments.",
    longDescription:
      "Engineered to provide commuters with instantaneous access to train schedules without clunky interfaces. Features searchable train station schedules, intermediate route halt tracking, delayed schedule notifications, and fast filtering across express and passenger services.",
    problemStatement:
      "Commuters require rapid, responsive lookup of train schedules and platform coordinates without navigating heavy transit portals loaded with third-party ads and latency.",
    solutionArchitecture: [
      "Client-side caching and indexed search algorithms for instantaneous route filtering.",
      "Responsive timetable grid presenting stations, platform numbers, and stoppage durations.",
      "Accessible dark/light UI designed for commuters on moving trains with limited bandwidth.",
      "Configurable transit data layer supporting schedule additions and timetable revisions."
    ],
    keyFeatures: [
      "Live train search by train number or station name with instant autocomplete",
      "Interactive route diagram showing upcoming stations and stoppage durations",
      "Platform number guide and terminal arrival/departure schedule calculations",
      "Speed-optimized client rendering with sub-50ms query latency",
      "Mobile-first responsive interface accessible on all smartphone screens"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    category: "Full-Stack",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/railwaytrainschedule",
    liveDemoUrl: "https://railwaytrainschedule.vercel.app/",
    featured: true,
    metrics: [
      { label: "Query Latency", value: "< 50ms" },
      { label: "Interface", value: "Mobile First" },
      { label: "Deployment", value: "Vercel Edge" }
    ]
  },
  {
    id: "restaurant-portal",
    title: "Restaurant Management & Ordering Platform",
    subtitle: "Full-Stack Food Ordering & Kitchen Operations Portal",
    image: "/images/projects/restaurant-portal.png",
    supportsIframe: false,
    description:
      "Modern restaurant ordering and dining management web application featuring digital menus, cart checkout, kitchen order tickets (KOT), and table reservations.",
    longDescription:
      "A complete hospitality platform facilitating table orders, takeaway requests, and kitchen dispatch. Designed with high-impact visuals, category navigation, real-time item customization, and seamless staff order management.",
    problemStatement:
      "Independent dining venues struggle with high commission aggregators and outdated paper order tickets, leading to kitchen order miscommunication and lost revenue.",
    solutionArchitecture: [
      "Dynamic menu catalog organized by dietary preference, courses, and daily chef specials.",
      "State-managed shopping cart with customizable modifiers, notes, and billing summary.",
      "Staff management portal for tracking live orders from placement to table delivery.",
      "Vercel serverless deployment for dependable high-traffic weekend performance."
    ],
    keyFeatures: [
      "Interactive digital menu with high-resolution food photography and category filtering",
      "Seamless item customization (spice level, add-ons, dietary preferences)",
      "Real-time order summary with tax, tip, and total calculation",
      "Clean customer checkout flow with table number selection",
      "Responsive layout optimized for tablet dining kiosks and mobile diners"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    category: "Full-Stack",
    status: "Completed",
    year: "2024",
    githubUrl: "https://github.com/vighneshkulkarni/restaurant-frontend",
    liveDemoUrl: "https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/",
    featured: true,
    metrics: [
      { label: "Order Flow", value: "End-to-End" },
      { label: "Deployment", value: "Vercel Production" },
      { label: "Menu Categories", value: "Multi-Course" }
    ]
  },
  {
    id: "wepsun-engineering",
    title: "Wepsun Engineering Solutions",
    subtitle: "Smart Lift Service Operations Portal (AMC & Maintenance)",
    image: "/images/projects/wepsun-engineering.png",
    supportsIframe: false,
    description:
      "Enterprise lift maintenance and Annual Maintenance Contract (AMC) management platform with technician dispatch, service checklists, and breakdown ticket reporting.",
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
      "Executive analytics dashboard reporting Mean Time to Resolution (MTTR)"
    ],
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
    category: "Full-Stack",
    status: "Completed",
    year: "2023",
    githubUrl: "https://github.com/vighneshkulkarni/wepsun-engineering",
    liveDemoUrl: "https://wepsun-am2ofsfwk-vb-developer.vercel.app/",
    featured: false,
    metrics: [
      { label: "Field Ticket Tracking", value: "100% Digital" },
      { label: "SLA Compliance", value: "95%+" },
      { label: "AMC Record Accuracy", value: "99.9%" }
    ]
  }
];

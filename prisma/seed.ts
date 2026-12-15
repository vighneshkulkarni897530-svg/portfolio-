import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // 1. Create Default Administrator
  const adminEmail = process.env.ADMIN_EMAIL || "admin@vighneshkulkarni.dev";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@Vighnesh2026!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash, name: "Vighnesh Kulkarni" },
    create: {
      email: adminEmail,
      name: "Vighnesh Kulkarni",
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });
  console.log(`✅ Admin user seeded: ${admin.email}`);

  // 2. Seed Profile Information
  const profile = await prisma.profile.upsert({
    where: { id: "default-profile" },
    update: {},
    create: {
      id: "default-profile",
      name: "Vighnesh Kulkarni",
      title: "AI & Full-Stack Developer",
      headline: "Building Intelligent Solutions Through Code, AI & Innovation",
      bio: "Passionate Computer Engineering student with a deep focus on crafting high-performance full-stack applications, AI integrations, and resilient cybersecurity solutions.",
      avatarUrl: "/images/profile.jpg",
      standingPhotoUrl: "/images/profile-standing.jpg",
      location: "Pune, Maharashtra, India",
      email: "vighneshkulkarni897530@gmail.com",
      phone: "+91 8975308975",
      statusText: "Available for Internships, full-time roles & innovative collaborations",
      roles: [
        "AI & Full-Stack Developer",
        "Cybersecurity Enthusiast",
        "Software Engineer",
        "System Architect",
      ],
      resumeUrl: "/resume.pdf",
      githubUrl: "https://github.com/vighneshkulkarni897530-svg",
      linkedinUrl: "https://www.linkedin.com/in/vighnesh-kulkarni-609730389",
    },
  });
  console.log(`✅ Profile seeded for: ${profile.name}`);

  // 3. Seed Skill Categories and Skills
  const categories = [
    {
      name: "Programming Languages",
      icon: "Code",
      order: 1,
      skills: [
        { name: "C++", proficiency: 90, featured: true, order: 1 },
        { name: "Java", proficiency: 85, featured: true, order: 2 },
        { name: "Python", proficiency: 88, featured: true, order: 3 },
        { name: "TypeScript", proficiency: 92, featured: true, order: 4 },
        { name: "JavaScript", proficiency: 90, featured: false, order: 5 },
      ],
    },
    {
      name: "Frontend Development",
      icon: "Layout",
      order: 2,
      skills: [
        { name: "Next.js", proficiency: 92, featured: true, order: 1 },
        { name: "React", proficiency: 94, featured: true, order: 2 },
        { name: "Tailwind CSS", proficiency: 95, featured: true, order: 3 },
        { name: "Framer Motion", proficiency: 86, featured: false, order: 4 },
        { name: "HTML5/CSS3", proficiency: 95, featured: false, order: 5 },
      ],
    },
    {
      name: "Backend & Systems",
      icon: "Server",
      order: 3,
      skills: [
        { name: "Node.js", proficiency: 88, featured: true, order: 1 },
        { name: "Express.js", proficiency: 87, featured: false, order: 2 },
        { name: "FastAPI", proficiency: 82, featured: true, order: 3 },
        { name: "REST APIs", proficiency: 92, featured: true, order: 4 },
      ],
    },
    {
      name: "Databases & Storage",
      icon: "Database",
      order: 4,
      skills: [
        { name: "PostgreSQL", proficiency: 88, featured: true, order: 1 },
        { name: "Prisma ORM", proficiency: 90, featured: true, order: 2 },
        { name: "MongoDB", proficiency: 84, featured: false, order: 3 },
        { name: "SQL", proficiency: 90, featured: false, order: 4 },
      ],
    },
    {
      name: "AI & Cybersecurity",
      icon: "Shield",
      order: 5,
      skills: [
        { name: "Groq Cloud API", proficiency: 90, featured: true, order: 1 },
        { name: "Prompt Engineering", proficiency: 92, featured: true, order: 2 },
        { name: "LLM Guardrails", proficiency: 85, featured: true, order: 3 },
        { name: "OWASP Top 10", proficiency: 84, featured: false, order: 4 },
      ],
    },
    {
      name: "Tools & DevOps",
      icon: "Terminal",
      order: 6,
      skills: [
        { name: "Git & GitHub", proficiency: 94, featured: true, order: 1 },
        { name: "Docker", proficiency: 80, featured: false, order: 2 },
        { name: "Postman", proficiency: 88, featured: false, order: 3 },
        { name: "Vercel", proficiency: 90, featured: false, order: 4 },
      ],
    },
  ];

  for (const cat of categories) {
    const createdCat = await prisma.skillCategory.upsert({
      where: { name: cat.name },
      update: { icon: cat.icon, order: cat.order },
      create: { name: cat.name, icon: cat.icon, order: cat.order },
    });

    for (const skill of cat.skills) {
      await prisma.skill.upsert({
        where: { id: `${createdCat.id}-${skill.name.toLowerCase().replace(/\s+/g, "-")}` },
        update: {
          proficiency: skill.proficiency,
          featured: skill.featured,
          order: skill.order,
        },
        create: {
          id: `${createdCat.id}-${skill.name.toLowerCase().replace(/\s+/g, "-")}`,
          name: skill.name,
          categoryId: createdCat.id,
          proficiency: skill.proficiency,
          featured: skill.featured,
          order: skill.order,
        },
      });
    }
  }
  console.log("✅ Skill categories and skills seeded");

  // 4. Seed Projects
  const projects = [
    {
      slug: "railway-train-schedule",
      title: "Railway Train Schedule System",
      subtitle: "Live Train Timetable & Transit Route Tracking Management",
      description: "Interactive railway timetable and transit schedule management platform providing real-time route inspection, station stops, and platform schedules.",
      longDescription: "A comprehensive railway operations and schedule inspection dashboard engineered with React and Next.js. Supports schedule search by train name and number, station timeline breakdown, route visualization, and platform allocations with sub-second transit lookups.",
      category: "Full-Stack",
      status: "Completed",
      liveUrl: "https://railwaytrainschedule.vercel.app/",
      githubUrl: "https://github.com/vighneshkulkarni897530-svg/Railway-Train-Schedule",
      featured: true,
      order: 1,
      tags: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      images: [
        { url: "/images/railway-preview.png", caption: "Live Railway Timetable Dashboard", isThumbnail: true, order: 1 },
      ],
    },
    {
      slug: "restaurant-management-ordering",
      title: "Restaurant Management & Ordering Platform",
      subtitle: "Full-Stack Food Ordering & Kitchen Operations Portal",
      description: "Modern restaurant ordering and dining management web application featuring digital menus, cart checkout, kitchen order tickets (KOT), and table-specific ordering.",
      longDescription: "Built to streamline table-side and online food ordering for multi-table restaurants. Integrates interactive digital categories, real-time cart order calculations, kitchen dispatch state, and responsive checkout experiences.",
      category: "Full-Stack",
      status: "Completed",
      liveUrl: "https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/menu?table=tbl_palms_02_b8e2",
      githubUrl: "https://github.com/vighneshkulkarni897530-svg/restaurant-frontend",
      featured: true,
      order: 2,
      tags: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      images: [
        { url: "/images/restaurant-preview.png", caption: "Digital Menu & Table Ordering Interface", isThumbnail: true, order: 1 },
      ],
    },
    {
      slug: "intel-8086-simulator",
      title: "Intel 8086 Microprocessor Simulator",
      subtitle: "Web-Based CPU Architecture & Instruction Visualizer",
      description: "Interactive browser-based microprocessor simulator modeling registers, memory segmentation, ALU operations, and assembly execution step-by-step.",
      longDescription: "Educational emulator recreating the execution cycle of the 16-bit 8086 architecture. Visualizes AX, BX, CX, DX general-purpose registers, pointer/index registers, segment registers (CS, DS, SS, ES), status flags, and step-by-step assembly trace.",
      category: "Web Applications",
      status: "Completed",
      liveUrl: "https://github.com/vighneshkulkarni897530-svg",
      githubUrl: "https://github.com/vighneshkulkarni897530-svg",
      featured: true,
      order: 3,
      tags: ["React", "TypeScript", "Tailwind CSS", "WebAssembly"],
      images: [
        { url: "/images/placeholder.svg", caption: "8086 CPU Visualizer", isThumbnail: true, order: 1 },
      ],
    },
    {
      slug: "grampanchayat-grievance-portal",
      title: "GramPanchayat Grievance Portal",
      subtitle: "Civic Governance & Citizen Service Management Platform",
      description: "Civic governance platform built for rural panchayats enabling citizens to submit public infrastructure grievances, track status, and view resolutions.",
      longDescription: "Decentralized community administration platform designed to bridge the gap between citizens and local governance representatives. Includes role-based citizen and officer workflows, grievance categorization, image attachment verification, and resolution timelines.",
      category: "Full-Stack",
      status: "Completed",
      liveUrl: "https://github.com/vighneshkulkarni897530-svg",
      githubUrl: "https://github.com/vighneshkulkarni897530-svg",
      featured: false,
      order: 4,
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
      images: [
        { url: "/images/placeholder.svg", caption: "Grievance Portal Dashboard", isThumbnail: true, order: 1 },
      ],
    },
  ];

  for (const proj of projects) {
    const createdProject = await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {
        title: proj.title,
        subtitle: proj.subtitle,
        description: proj.description,
        longDescription: proj.longDescription,
        category: proj.category,
        status: proj.status,
        liveUrl: proj.liveUrl,
        githubUrl: proj.githubUrl,
        featured: proj.featured,
        order: proj.order,
        tags: proj.tags,
      },
      create: {
        slug: proj.slug,
        title: proj.title,
        subtitle: proj.subtitle,
        description: proj.description,
        longDescription: proj.longDescription,
        category: proj.category,
        status: proj.status,
        liveUrl: proj.liveUrl,
        githubUrl: proj.githubUrl,
        featured: proj.featured,
        order: proj.order,
        tags: proj.tags,
      },
    });

    for (const img of proj.images) {
      await prisma.projectImage.create({
        data: {
          projectId: createdProject.id,
          url: img.url,
          caption: img.caption,
          isThumbnail: img.isThumbnail,
          order: img.order,
        },
      });
    }
  }
  console.log("✅ Projects seeded");

  // 5. Seed Education
  const educationItems = [
    {
      degree: "Bachelor of Technology (B.Tech)",
      institution: "Dr. D. Y. Patil College of Engineering and Innovation",
      location: "Pune, Maharashtra, India",
      period: "2025 - 2029",
      score: "CGPA: 9.44 / 10 (Sem 3: 10.00 SGPA)",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (C++, Java)",
        "Database Management Systems & SQL",
        "Operating Systems & Systems Architecture",
        "Computer Networks & Security Protocols",
        "Artificial Intelligence & Machine Learning",
      ],
      highlights: [
        "Specialization in Computer Engineering with focus on AI systems and secure full-stack development",
        "Smart India Hackathon (SIH) Internal Contender and active technical society contributor",
      ],
      order: 1,
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "SGM College Karad (Sadguru Gadage Maharaj College)",
      location: "Karad, Maharashtra, India",
      period: "2023 - 2025",
      score: "71.83%",
      coursework: [
        "Advanced Mathematics",
        "Physics",
        "Chemistry",
        "Computer Science Foundations",
      ],
      highlights: [
        "Intensive academic training in Science and Advanced Mathematics foundations",
        "Completed Higher Secondary Certificate with 71.83% from SGM College Karad",
      ],
      order: 2,
    },
    {
      degree: "Secondary School Certificate (SSC - Class X)",
      institution: "Nehru Vidyalaya, Hingangaon Bk",
      location: "Hingangaon Bk, Maharashtra, India",
      period: "Maharashtra Board",
      score: "88.40%",
      coursework: [
        "Mathematics",
        "Science & Technology",
        "English",
        "Logical Reasoning",
      ],
      highlights: [
        "Completed SSC Class X under Maharashtra State Board with 88.40% aggregate",
      ],
      order: 3,
    },
  ];

  for (const edu of educationItems) {
    await prisma.education.create({
      data: edu,
    });
  }
  console.log("✅ Education seeded");

  // 6. Seed Certifications
  const certs = [
    {
      title: "Java Programming Masterclass",
      issuer: "Infosys Springboard",
      issueDate: "2024",
      credentialId: "INF-JAV-2024",
      imageUrl: "/certificates/infosys-java.png",
      pdfUrl: "/certificates/infosys-java.pdf",
      skills: ["Java", "OOP", "Collections", "Multithreading"],
      order: 1,
    },
    {
      title: "SQL & Relational Databases",
      issuer: "HackerRank",
      issueDate: "2024",
      credentialId: "HR-SQL-ADV-902",
      imageUrl: "/certificates/hackerrank-sql.png",
      pdfUrl: "/certificates/hackerrank-sql.pdf",
      skills: ["SQL", "Complex Joins", "Aggregations", "Query Optimization"],
      order: 2,
    },
    {
      title: "Cybersecurity Essentials",
      issuer: "Cisco Networking Academy",
      issueDate: "2023",
      credentialId: "CISCO-CYB-789",
      imageUrl: "/certificates/cisco-cyber.png",
      pdfUrl: "/certificates/cisco-cyber.pdf",
      skills: ["Network Security", "Cryptography", "Threat Defense"],
      order: 3,
    },
  ];

  for (const c of certs) {
    await prisma.certification.create({
      data: c,
    });
  }
  console.log("✅ Certifications seeded");

  // 7. Seed Achievements
  const achievements = [
    {
      title: "Smart India Hackathon (SIH) College Contender",
      organization: "Ministry of Education & AICTE",
      date: "2024",
      rank: "Top 5 Institute Finalist",
      description: "Selected among top college teams for proposing an automated grievance resolution and monitoring system for local civic administration.",
      order: 1,
    },
    {
      title: "Algorithmic Problem Solving Milestone",
      organization: "LeetCode & HackerRank",
      date: "2024",
      rank: "5-Star Gold Badge",
      description: "Solved 300+ algorithmic challenges spanning binary search, dynamic programming, trees, and graph algorithms.",
      order: 2,
    },
  ];

  for (const ach of achievements) {
    await prisma.achievement.create({
      data: ach,
    });
  }
  console.log("✅ Achievements seeded");

  // 8. Seed Default Active Resume
  await prisma.resume.upsert({
    where: { id: "default-resume" },
    update: {},
    create: {
      id: "default-resume",
      filename: "Vighnesh_Kulkarni_Resume_2026.pdf",
      url: "/resume.pdf",
      fileSize: 450000,
      mimeType: "application/pdf",
      active: true,
    },
  });
  console.log("✅ Default active resume seeded");

  // 9. Seed Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "default-settings" },
    update: {},
    create: {
      id: "default-settings",
      siteTitle: "Vighnesh Kulkarni | Developer Portfolio",
      siteDescription: "AI & Full-Stack Developer specializing in high-performance web applications, machine learning integrations, and cybersecurity.",
      metaKeywords: ["Vighnesh Kulkarni", "Portfolio", "Software Engineer", "Next.js", "Full-Stack Developer", "Cybersecurity", "Pune"],
      theme: "dark",
      enableBlog: true,
      enableAiChat: true,
      maintenanceMode: false,
    },
  });
  console.log("✅ Site settings seeded");

  // 10. Seed Initial Blog Post
  await prisma.blogPost.upsert({
    where: { slug: "building-production-full-stack-nextjs-portfolio" },
    update: {},
    create: {
      slug: "building-production-full-stack-nextjs-portfolio",
      title: "Architecting a Resilient Full-Stack Portfolio with Next.js 15, PostgreSQL & Prisma",
      excerpt: "Deep dive into architecting a dynamic developer portfolio featuring real-time PostgreSQL persistence, secure admin CMS, and hybrid SSR fallback mechanisms.",
      content: `## Introduction

When building a personal portfolio in 2026, static mockups are no longer sufficient to demonstrate production engineering competence. A modern portfolio should be a living, breathing full-stack system equipped with:

- **Type-safe Database Persistence**: Normalized PostgreSQL schemas backed by Prisma ORM.
- **Role-Based CMS**: Authenticated administrative dashboard with CRUD operations for projects, skills, education, and credentials.
- **Fail-safe Fallback Architecture**: Automatic degradation to high-performance cached datasets when the database is offline or unprovisioned.
- **Edge-Ready Security**: HttpOnly session cookies signed with HMAC-SHA256, server-side Zod payload validation, and request rate limiting.

## Database Normalization with Prisma

Rather than flattening data into unversioned JSON files, we normalized every entity into relational models:
- \`Project\` with one-to-many \`ProjectImage\` relations.
- \`SkillCategory\` grouping individual \`Skill\` records.
- Complete audit trails with \`createdAt\` and \`updatedAt\` timestamps.

## Conclusion

By treating our personal portfolio as an enterprise-grade web application, we demonstrate concrete architecture, security, and full-stack execution.`,
      coverImage: "/images/railway-preview.png",
      tags: ["Next.js", "PostgreSQL", "Prisma", "TypeScript", "Architecture"],
      published: true,
      publishedAt: new Date(),
      readTime: "5 min read",
    },
  });
  console.log("✅ Initial blog post seeded");

  console.log("🎉 All database entities seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

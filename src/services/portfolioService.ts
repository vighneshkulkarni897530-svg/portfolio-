import prisma from "@/lib/prisma";
import { profileData as fallbackProfile } from "@/data/profile";
import { projectsData as fallbackProjects } from "@/data/projects";
import { skillCategories as fallbackSkills } from "@/data/skills";
import { certificationsData as fallbackCerts } from "@/data/certifications";
import { educationData as fallbackEducation } from "@/data/education";
import { achievementsData as fallbackAchievements } from "@/data/achievements";

/**
 * Service layer providing unified access to PostgreSQL via Prisma
 * with resilient fallback to curated baseline data.
 */

export async function getProfile() {
  try {
    const profile = await prisma.profile.findFirst();
    if (profile) return profile;
  } catch (error) {
    console.warn("Falling back to baseline profile data:", (error as Error).message);
  }
  return fallbackProfile;
}

export async function getProjects(options?: { featuredOnly?: boolean; category?: string }) {
  try {
    const where: Record<string, unknown> = {};
    if (options?.featuredOnly) where.featured = true;
    if (options?.category && options.category !== "All") where.category = options.category;

    const projects = await prisma.project.findMany({
      where,
      include: { images: { orderBy: { order: "asc" } } },
      orderBy: { order: "asc" },
    });

    if (projects && projects.length > 0) return projects;
  } catch (error) {
    console.warn("Falling back to baseline projects data:", (error as Error).message);
  }

  // Fallback
  let filtered = [...fallbackProjects];
  if (options?.featuredOnly) filtered = filtered.filter((p) => p.featured);
  if (options?.category && options.category !== "All") {
    filtered = filtered.filter((p) => p.category === options.category);
  }
  return filtered;
}

export async function getProjectBySlug(slug: string) {
  try {
    const project = await prisma.project.findUnique({
      where: { slug },
      include: { images: { orderBy: { order: "asc" } } },
    });
    if (project) return project;
  } catch (error) {
    console.warn(`Falling back for project slug ${slug}:`, (error as Error).message);
  }

  const fallback = fallbackProjects.find((p) => p.id === slug || p.slug === slug);
  return fallback || null;
}

export async function getSkills() {
  try {
    const categories = await prisma.skillCategory.findMany({
      include: { skills: { orderBy: { order: "asc" } } },
      orderBy: { order: "asc" },
    });
    if (categories && categories.length > 0) return categories;
  } catch (error) {
    console.warn("Falling back to baseline skills data:", (error as Error).message);
  }
  return fallbackSkills;
}

export async function getCertifications() {
  try {
    const certs = await prisma.certification.findMany({
      orderBy: { order: "asc" },
    });
    if (certs && certs.length > 0) return certs;
  } catch (error) {
    console.warn("Falling back to baseline certifications data:", (error as Error).message);
  }
  return fallbackCerts;
}

export async function getEducation() {
  try {
    const edu = await prisma.education.findMany({
      orderBy: { order: "asc" },
    });
    if (edu && edu.length > 0) return edu;
  } catch (error) {
    console.warn("Falling back to baseline education data:", (error as Error).message);
  }
  return fallbackEducation;
}

export async function getAchievements() {
  try {
    const ach = await prisma.achievement.findMany({
      orderBy: { order: "asc" },
    });
    if (ach && ach.length > 0) return ach;
  } catch (error) {
    console.warn("Falling back to baseline achievements data:", (error as Error).message);
  }
  return fallbackAchievements;
}

export async function getActiveResume() {
  try {
    const resume = await prisma.resume.findFirst({
      where: { active: true },
      orderBy: { updatedAt: "desc" },
    });
    if (resume) return resume;
  } catch (error) {
    console.warn("Falling back to baseline resume:", (error as Error).message);
  }
  return {
    filename: "Vighnesh_Kulkarni_Resume_2026.pdf",
    url: "/resume.pdf",
    fileSize: 450000,
    active: true,
  };
}

export async function getBlogPosts(publishedOnly = true) {
  try {
    return await prisma.blogPost.findMany({
      where: publishedOnly ? { published: true } : undefined,
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.warn("Falling back for blog posts:", (error as Error).message);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string) {
  try {
    return await prisma.blogPost.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.warn(`Falling back for blog post slug ${slug}:`, (error as Error).message);
    return null;
  }
}

export async function getSiteSettings() {
  try {
    const settings = await prisma.siteSettings.findFirst();
    if (settings) return settings;
  } catch (error) {
    console.warn("Falling back to default site settings:", (error as Error).message);
  }
  return {
    siteTitle: "Vighnesh Kulkarni | Developer Portfolio",
    siteDescription: "AI & Full-Stack Developer specializing in high-performance web applications, machine learning integrations, and cybersecurity.",
    metaKeywords: ["portfolio", "full-stack", "cybersecurity", "ai", "nextjs"],
    theme: "dark",
    enableBlog: true,
    enableAiChat: true,
    maintenanceMode: false,
  };
}

export async function getAdminMetrics() {
  try {
    const [
      projectCount,
      skillCount,
      certCount,
      unreadMessageCount,
      totalMessageCount,
      blogCount,
      recentMessages,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.skill.count(),
      prisma.certification.count(),
      prisma.contactMessage.count({ where: { read: false } }),
      prisma.contactMessage.count(),
      prisma.blogPost.count(),
      prisma.contactMessage.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return {
      projectCount,
      skillCount,
      certCount,
      unreadMessageCount,
      totalMessageCount,
      blogCount,
      recentMessages,
    };
  } catch {
    return {
      projectCount: fallbackProjects.length,
      skillCount: 24,
      certCount: fallbackCerts.length,
      unreadMessageCount: 0,
      totalMessageCount: 0,
      blogCount: 1,
      recentMessages: [],
    };
  }
}

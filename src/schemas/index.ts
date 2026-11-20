import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const ProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  title: z.string().min(1, "Title is required"),
  headline: z.string().optional().nullable(),
  bio: z.string().min(1, "Bio is required"),
  avatarUrl: z.string().min(1, "Avatar URL is required"),
  standingPhotoUrl: z.string().optional().nullable(),
  location: z.string().min(1, "Location is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional().nullable(),
  statusText: z.string().default("Available for Roles & Internships"),
  roles: z.array(z.string()).default([]),
  resumeUrl: z.string().default("/resume.pdf"),
  githubUrl: z.string().url("Invalid GitHub URL"),
  linkedinUrl: z.string().url("Invalid LinkedIn URL"),
  leetcodeUrl: z.string().optional().nullable(),
  xUrl: z.string().optional().nullable(),
});

export const ProjectImageSchema = z.object({
  url: z.string().min(1, "Image URL is required"),
  caption: z.string().optional().nullable(),
  isThumbnail: z.boolean().default(false),
  order: z.number().int().default(0),
});

export const ProjectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase alphanumeric characters and hyphens"),
  subtitle: z.string().optional().nullable(),
  description: z.string().min(1, "Short description is required"),
  longDescription: z.string().optional().nullable(),
  category: z.string().default("Full-Stack"),
  status: z.string().default("Completed"),
  liveUrl: z.string().optional().nullable(),
  githubUrl: z.string().optional().nullable(),
  featured: z.boolean().default(false),
  order: z.number().int().default(0),
  tags: z.array(z.string()).default([]),
  images: z.array(ProjectImageSchema).optional(),
});

export const SkillCategorySchema = z.object({
  name: z.string().min(1, "Category name is required"),
  icon: z.string().optional().nullable(),
  order: z.number().int().default(0),
});

export const SkillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  categoryId: z.string().min(1, "Category ID is required"),
  proficiency: z.number().int().min(1).max(100).optional().nullable(),
  icon: z.string().optional().nullable(),
  featured: z.boolean().default(false),
  order: z.number().int().default(0),
});

export const CertificationSchema = z.object({
  title: z.string().min(1, "Title is required"),
  issuer: z.string().min(1, "Issuer is required"),
  issueDate: z.string().min(1, "Issue date is required"),
  credentialId: z.string().optional().nullable(),
  verifyUrl: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  pdfUrl: z.string().optional().nullable(),
  skills: z.array(z.string()).default([]),
  order: z.number().int().default(0),
});

export const AchievementSchema = z.object({
  title: z.string().min(1, "Title is required"),
  organization: z.string().min(1, "Organization is required"),
  date: z.string().min(1, "Date is required"),
  rank: z.string().optional().nullable(),
  description: z.string().min(1, "Description is required"),
  badge: z.string().optional().nullable(),
  order: z.number().int().default(0),
});

export const EducationSchema = z.object({
  degree: z.string().min(1, "Degree is required"),
  institution: z.string().min(1, "Institution is required"),
  location: z.string().min(1, "Location is required"),
  period: z.string().min(1, "Period is required"),
  score: z.string().optional().nullable(),
  coursework: z.array(z.string()).default([]),
  highlights: z.array(z.string()).default([]),
  order: z.number().int().default(0),
});

export const ExperienceSchema = z.object({
  position: z.string().min(1, "Position is required"),
  company: z.string().min(1, "Company is required"),
  location: z.string().min(1, "Location is required"),
  period: z.string().min(1, "Period is required"),
  current: z.boolean().default(false),
  description: z.string().min(1, "Description is required"),
  achievements: z.array(z.string()).default([]),
  order: z.number().int().default(0),
});

export const ResumeSchema = z.object({
  filename: z.string().min(1, "Filename is required"),
  url: z.string().min(1, "Resume URL is required"),
  fileSize: z.number().int().optional().nullable(),
  mimeType: z.string().default("application/pdf"),
  active: z.boolean().default(false),
});

export const BlogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase alphanumeric characters and hyphens"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  coverImage: z.string().optional().nullable(),
  tags: z.array(z.string()).default([]),
  published: z.boolean().default(false),
  readTime: z.string().optional().nullable(),
});

export const ContactMessageSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().max(200).optional().nullable(),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

export const SiteSettingsSchema = z.object({
  siteTitle: z.string().min(1, "Site title is required"),
  siteDescription: z.string().min(1, "Site description is required"),
  metaKeywords: z.array(z.string()).default([]),
  theme: z.string().default("dark"),
  enableBlog: z.boolean().default(true),
  enableAiChat: z.boolean().default(true),
  maintenanceMode: z.boolean().default(false),
  analyticsId: z.string().optional().nullable(),
});

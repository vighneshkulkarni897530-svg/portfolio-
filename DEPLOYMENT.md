# VIGHNESH KULKARNI — FULL-STACK PORTFOLIO & ADMIN CMS
## Complete Architecture, Database, Security & Deployment Guide

This repository contains a full-stack, production-grade personal portfolio and content management system (CMS) engineered for **Vighnesh Kulkarni**.

Built with **Next.js 15 (App Router)**, **TypeScript**, **PostgreSQL**, **Prisma ORM**, **Tailwind CSS**, and **HMAC-SHA256 JWT Authentication**.

---

## 1. System Architecture

```
[ Public Visitors ]                                [ Administrator ]
         │                                                  │
         ▼                                                  ▼
┌─────────────────────────────────┐       ┌─────────────────────────────────┐
│     Public Portfolio Web        │       │      Protected Admin CMS        │
│  - Hero with auto-flip portrait │       │  - Route: /admin (Auth Guard)   │
│  - Dynamic Projects (/projects) │       │  - CRUD for Projects & Media    │
│  - Dynamic Blog (/blog)         │       │  - Skills, Certs, & Education   │
│  - Contact form with rate limit │       │  - Resume Upload & Management   │
└────────────────┬────────────────┘       └────────────────┬────────────────┘
                 │                                         │
                 │              ┌──────────────────────────┘
                 ▼              ▼
       ┌────────────────────────────────────────┐
       │     Next.js API & Server Actions       │
       │   - Middleware JWT Cookie Validation   │
       │   - Zod Schema Sanitization            │
       │   - Multi-part File Upload Pipeline    │
       └──────────────────┬─────────────────────┘
                          │
                          ▼
       ┌────────────────────────────────────────┐
       │       Database & Storage Layer         │
       │   - PostgreSQL Database via Prisma     │
       │   - Fail-safe Hybrid Fallback Cache    │
       │   - Persistent Uploads (/public/uploads│
       └────────────────────────────────────────┘
```

---

## 2. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React |
| **Backend & APIs**| Next.js Route Handlers, Edge Middleware, Zod Validation, Bcrypt.js |
| **Database** | PostgreSQL (Neon / Supabase / Railway / Vercel Postgres / AWS RDS), Prisma ORM |
| **Authentication**| HTTP-only Session Cookie, HMAC-SHA256 JWT (`jose`), Salted Bcrypt (12 rounds) |
| **Storage** | Local disk storage (`/public/uploads/`) with Cloudinary / S3 plug-and-play adapter |

---

## 3. Quick Start & Local Setup

### Prerequisites
- Node.js 18.18+ or 20+
- npm or pnpm
- PostgreSQL (local instance or cloud database such as Neon/Supabase)

### Step 1: Clone and Install Dependencies
```bash
git clone https://github.com/vighneshkulkarni897530-svg/portfolio.git
cd portfolio
npm install
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Fill in your database URL and admin credentials:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/vighnesh_portfolio?schema=public"
ADMIN_EMAIL="admin@vighneshkulkarni.dev"
ADMIN_PASSWORD="Admin@Vighnesh2026!"
ADMIN_JWT_SECRET="generate_a_secure_32_byte_hex_secret"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### Step 3: Run Database Migrations & Seed Baseline Data
```bash
# Push Prisma schema to your PostgreSQL database
npm run db:push

# Seed default administrator account, projects, skills, education, and certs
npm run db:seed
```

### Step 4: Start Development Server
```bash
npm run dev
```
- Public Portfolio: `http://localhost:3000`
- Admin CMS Dashboard: `http://localhost:3000/admin`
- Default Admin Login: `admin@vighneshkulkarni.dev` / `Admin@Vighnesh2026!`

---

## 4. Database Architecture (Prisma Schema)

The database schema (`prisma/schema.prisma`) includes 14 normalized models:

1. **`AdminUser`**: Stores administrator credentials, password hash, and role.
2. **`Profile`**: Personal biography, rotating titles, location, and social links.
3. **`Project`**: Showcase items with slug, category, status, live URLs, and order.
4. **`ProjectImage`**: One-to-many relation for project screenshots and thumbnails.
5. **`SkillCategory`**: Groups skills into Programming, Frontend, Backend, etc.
6. **`Skill`**: Individual competencies with proficiency percentage and featured status.
7. **`Certification`**: Verified certificates with file/image attachments and credential IDs.
8. **`Achievement`**: Hackathons (SIH), contest ranks, and competitive milestones.
9. **`Education`**: B.Tech, HSC, coursework, and academic highlights.
10. **`Experience`**: Engineering roles, internships, and achievements.
11. **`Resume`**: Versioned PDF resume records with single active flag.
12. **`BlogPost`**: Markdown articles, reading time, tags, and published status.
13. **`ContactMessage`**: Client inquiries with read/unread and replied flags.
14. **`SiteSettings`**: Global metadata, SEO tags, and feature toggles.

---

## 5. Deployment Guide

### Option A: Deploying on Vercel with Neon / Supabase PostgreSQL (Recommended)

1. **Create PostgreSQL Database**:
   - Go to [Neon.tech](https://neon.tech) or [Supabase.com](https://supabase.com).
   - Create a free project and copy the connection string:
     `postgresql://<user>:<password>@<host>/<dbname>?sslmode=require`

2. **Push to GitHub**:
   ```bash
   git add -A
   git commit -m "feat: complete dynamic portfolio with admin CMS"
   git push origin main
   ```

3. **Import to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/new).
   - Select your GitHub repository.
   - Under **Environment Variables**, add:
     - `DATABASE_URL`: Your pooled PostgreSQL connection string.
     - `ADMIN_EMAIL`: Your desired admin email.
     - `ADMIN_PASSWORD`: A strong password for the admin dashboard.
     - `ADMIN_JWT_SECRET`: A 32+ character random string.
     - `NEXT_PUBLIC_SITE_URL`: Your production domain (e.g. `https://vighneshkulkarni.dev`).
   - Click **Deploy**.

4. **Seed Production Database**:
   Once deployed, run the seed script against production using your terminal:
   ```bash
   DATABASE_URL="your_production_postgres_url" npm run db:seed
   ```

---

## 6. Backup, Restore & Disaster Recovery

### Creating a Database Backup
```bash
pg_dump "your_postgres_connection_string" -F c -b -v -f portfolio_backup_$(date +%Y%m%d).dump
```

### Restoring from Backup
```bash
pg_restore -d "your_postgres_connection_string" -v portfolio_backup_20261120.dump
```

---

## 7. Transfer of Ownership

To transfer this application to another developer or client:
1. **Database Transfer**:
   - In Neon or Supabase, navigate to **Project Settings > Members / Organization Transfer**.
   - Transfer ownership directly without touching the application code.
2. **Repository Transfer**:
   - On GitHub, go to **Settings > General > Danger Zone > Transfer Ownership**.
   - Enter the new owner's GitHub username.
3. **Vercel Transfer**:
   - In Vercel, go to **Settings > General > Transfer Project**.
4. **Admin Credentials Reset**:
   - Update `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Vercel environment variables or execute:
     ```bash
     ADMIN_EMAIL="newowner@example.com" ADMIN_PASSWORD="NewSecretPassword!" npm run db:seed
     ```

---

## 8. Verification Checklist

- [x] Secure password hashing with bcryptjs (12 rounds)
- [x] Edge-compatible JWT session cookie authentication (`jose`)
- [x] Middleware route protection for `/admin/*` and `/api/admin/*`
- [x] Full CRUD operations for Projects, Skills, Certificates, Resume, Blog, and Messages
- [x] Real-time file upload handling (PNG, JPG, WebP, SVG, PDF up to 15MB)
- [x] Dynamic `/projects/[slug]` detail case study pages
- [x] Dynamic `/blog` and `/blog/[slug]` technical articles
- [x] Database fallback cache mechanism (zero downtime even if DB is offline)
- [x] Rate-limited and validated contact form with PostgreSQL message persistence

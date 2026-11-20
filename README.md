# Vighnesh Kulkarni — Premium Developer Portfolio

> **"Building Intelligent Solutions Through Code, AI & Innovation."**

A production-ready, high-performance personal developer portfolio website designed for **Vighnesh Kulkarni** (Computer Engineering Student, AI & Full-Stack Developer, Cybersecurity Enthusiast). Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Portfolio Highlights & Architecture

- **Clean, Modular Data Architecture**: All personal identity, projects, skills, education, certifications, and achievements are decoupled into `src/data/` configuration files. You can edit your portfolio content without touching UI code.
- **Full-Stack & AI Focus**: Showcases key functional projects including **PromptShield** (LLM Security Firewall), **RentHub** (P2P Rental Marketplace), **Wepsun Engineering Solutions** (Lift AMC Management), **FinNews AI** (Groq-powered Financial Simplifier), and **3D Digital Twin / ULPIN** (Geospatial WebGL Visualization).
- **Interactive AI Portfolio Assistant**: An embedded chatbot that allows recruiters to ask natural language questions about your skills, projects, and contact info in real time.
- **Dynamic Project Details Modal**: Deep-dive breakdowns for each project featuring problem statements, solution architectures, key features, and live links.
- **Live GitHub Integration**: Direct sync with GitHub's REST API showing public repositories, stars, forks, and primary languages, with robust rate-limit and offline fallbacks.
- **Verified Education & Credentials Timeline**: Detailed timeline of coursework at Dr. D. Y. Patil College of Engineering and Innovation, alongside verified credentials such as Pearson Python certification.
- **Dedicated Resume Preview & PDF Download**: Interactive in-page resume preview alongside direct PDF download of `public/resume.pdf`.
- **Protected Contact Workflow**: Secure `/api/contact` route with server-side validation, rate limiting, and hidden honeypot spam protection.
- **Dark & Light Mode**: Default deep charcoal/near-black theme with electric blue and violet accents, toggleable to a clean light mode with persistent storage.
- **Production SEO & Web Vitals**: Built-in Open Graph metadata, dynamic sitemap (`/sitemap.xml`), and robots configuration (`/robots.txt`).

---

## 🚀 Tech Stack

| Domain | Technologies |
|---|---|
| **Framework** | [Next.js 15 (App Router)](https://nextjs.org/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) with custom design system |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Runtime / Tooling** | Node.js, PostCSS, Autoprefixer |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 📁 Project Directory Structure

```text
PORTFOLIO/
├── public/
│   ├── images/
│   │   ├── profile.jpg                 # Profile avatar placeholder
│   │   └── certificates/              # Certificate badges
│   │       ├── pearson-python.png
│   │       ├── genai-foundations.png
│   │       ├── fullstack-dev.png
│   │       └── cybersecurity-fundamentals.png
│   ├── resume.pdf                     # Downloadable PDF resume
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts       # Secure contact form API route
│   │   ├── globals.css                # Tailwind base, dark/light vars & glow effects
│   │   ├── layout.tsx                 # Root layout, fonts, SEO metadata
│   │   ├── not-found.tsx              # Custom 404 page
│   │   ├── page.tsx                   # Master portfolio page
│   │   ├── robots.ts                  # Robots.txt generator
│   │   └── sitemap.ts                 # XML Sitemap generator
│   ├── components/
│   │   ├── About.tsx                  # About Me & 4 core pillars
│   │   ├── Achievements.tsx           # Hackathons (SIH), contests, innovations
│   │   ├── AiAssistant.tsx            # Floating interactive portfolio AI chatbot
│   │   ├── Certifications.tsx         # Certification gallery & verification modal
│   │   ├── Contact.tsx                # Validated contact form with honeypot
│   │   ├── Education.tsx              # Modern academic timeline
│   │   ├── Footer.tsx                 # Footer with quick links & back-to-top
│   │   ├── GitHub.tsx                 # GitHub API repo sync & fallback cards
│   │   ├── Hero.tsx                   # Premium hero, headline & CTAs
│   │   ├── Navbar.tsx                 # Animated sticky navigation & theme toggle
│   │   ├── ProjectModal.tsx           # In-depth project architecture modal
│   │   ├── Projects.tsx               # Filterable featured projects grid
│   │   ├── Resume.tsx                 # Interactive resume preview & download
│   │   ├── Skills.tsx                 # Categorized technical toolkit & search
│   │   └── ThemeProvider.tsx          # Dark/Light theme context provider
│   ├── data/
│   │   ├── achievements.ts            # Achievements & SIH hackathon data
│   │   ├── certifications.ts          # Certifications & credential URLs
│   │   ├── education.ts               # Degree, college & coursework data
│   │   ├── profile.ts                 # Central profile identity & social links
│   │   ├── projects.ts                # Detailed project records & architecture
│   │   └── skills.ts                  # Categorized skills & editable levels
│   └── lib/
│       └── utils.ts                   # Class name merger & helpers
├── scripts/
│   ├── generate-images.js             # SVG fallback badge generator
│   └── generate-resume.js             # Formatted PDF resume generator
├── .env.example                       # Environment variables template
├── next.config.ts                     # Next.js production configuration
├── package.json
├── tailwind.config.ts                 # Theme color extensions & fonts
└── tsconfig.json                      # Strict TypeScript configuration
```

---

## 🛠️ Getting Started (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) v18.18 or higher (v20+ recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### 1. Clone the repository

```bash
git clone https://github.com/vighneshkulkarni/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables (optional)

```bash
cp .env.example .env.local
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

---

## ✏️ How to Customize Your Information

All portfolio information is centralized in `src/data/`:

| File | Purpose |
|---|---|
| `src/data/profile.ts` | Name, title, headline, bios, social URLs, email, graduation year |
| `src/data/projects.ts` | Add/edit projects, screenshots, GitHub/demo links, metrics, tech badges |
| `src/data/skills.ts` | Edit skill categories, add new skills, adjust proficiency levels (1-100%) |
| `src/data/education.ts` | Update degree details, college name, coursework, and dates |
| `src/data/certifications.ts` | Add credentials, issuer names, verification links, and certificate badges |
| `src/data/achievements.ts` | Add hackathon achievements, competitions, and technical milestones |
| `public/resume.pdf` | Replace with your latest printed resume PDF file |

---

## 🧪 Production Build & Testing

To test the production build locally:

```bash
# Compile and create production bundle
npm run build

# Start the production server
npm run start
```

---

## 🚢 Deploying to Vercel

1. Push your code to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Vighnesh Kulkarni Developer Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Navigate to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Select your GitHub repository and click **Deploy**.
4. Vercel will automatically detect Next.js and deploy your portfolio with zero configuration needed.

---

## 🔒 Security Best Practices

- Input sanitization and email validation on `/api/contact`
- Anti-bot honeypot protection prevents automated spam
- In-memory request rate limiting prevents abuse
- Content Security and standard security headers
- Sensitive API keys remain server-side in `.env.local`

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).


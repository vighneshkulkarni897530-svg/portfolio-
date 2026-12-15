import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Achievements } from "@/components/Achievements";
import { GitHub } from "@/components/GitHub";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AiAssistant } from "@/components/AiAssistant";
import { ScrollProgressBar, CursorSpotlight, CyberParticleCanvas } from "@/components/DynamicEffects";
import {
  getProfile,
  getProjects,
  getSkills,
  getEducation,
  getCertifications,
  getAchievements,
  getActiveResume,
} from "@/services/portfolioService";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [
    profile,
    projects,
    skills,
    education,
    certifications,
    achievements,
    activeResume,
  ] = await Promise.all([
    getProfile(),
    getProjects(),
    getSkills(),
    getEducation(),
    getCertifications(),
    getAchievements(),
    getActiveResume(),
  ]);

  const mergedProfile = {
    ...profile,
    resumeUrl: activeResume?.url || (profile as any)?.resumeUrl || "/resume.pdf",
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Dynamic Multicolor Scroll Progress, Particle Constellation & Interactive Cursor Aura */}
      <ScrollProgressBar />
      <CyberParticleCanvas />
      <CursorSpotlight />

      {/* Top Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero profile={mergedProfile} />

      {/* About Section */}
      <About
        profile={mergedProfile}
        projectCount={Array.isArray(projects) ? projects.length : undefined}
        certCount={Array.isArray(certifications) ? certifications.length : undefined}
      />

      {/* Skills Section */}
      <Skills categories={skills} />

      {/* Projects Section */}
      <Projects projects={projects} />

      {/* Education Section */}
      <Education education={education} />

      {/* Certifications Section */}
      <Certifications certifications={certifications} />

      {/* Achievements Section */}
      <Achievements achievements={achievements} />

      {/* GitHub Integration Section */}
      <GitHub githubUrl={(mergedProfile as any)?.githubUrl || (mergedProfile as any)?.github} />

      {/* Resume Section */}
      <Resume profile={mergedProfile} resume={activeResume} />

      {/* Contact Section */}
      <Contact profile={mergedProfile} />

      {/* Footer */}
      <Footer />

      {/* AI Assistant Chatbot */}
      <AiAssistant />
    </main>
  );
}

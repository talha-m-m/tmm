import { useState, useEffect } from "react";
import { Hero } from "./components/Hero";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { SkillsSection } from "./components/SkillsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { EducationSection } from "./components/EducationSection";
import { ProjectDetailsPage } from "./components/ProjectDetailsPage";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { TorqueBackground } from "./components/TorqueBackground";
import { projectsData } from "./data/projectsData";

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  // Parse URL hash for clean client-side routing on GitHub Pages or static host
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#\/?project\/([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        const found = projectsData.find((p) => p.id === match[1] || p.previousId === match[1]);
        if (found) {
          if (match[1] !== found.id) {
            window.history.replaceState(window.history.state, "", `#/project/${found.id}`);
          }
          setActiveProjectId(found.id);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }
      setActiveProjectId(null);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSelectProject = (projectId: string) => {
    setActiveProjectId(projectId);
    window.location.hash = `/project/${projectId}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToHome = () => {
    setActiveProjectId(null);
    window.location.hash = "#projects";
    setTimeout(() => {
      const el = document.getElementById("projects");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <div className="min-h-screen relative bg-[#03080e] text-white">
      {/* Ocean Living Mesh Background with Cyan Glow and Grain */}
      <TorqueBackground />

      {/* Navigation Bar */}
      <Navbar
        onNavigateHome={handleBackToHome}
        isProjectView={Boolean(activeProjectId)}
      />

      <main className="relative z-10">
        {activeProjectId ? (
          <ProjectDetailsPage
            projectId={activeProjectId}
            onBack={handleBackToHome}
            onSelectProject={handleSelectProject}
          />
        ) : (
          <>
            <Hero />
            <ExpertiseSection />
            <ProjectsSection onSelectProject={handleSelectProject} />
            <SkillsSection />
            <ExperienceSection />
            <EducationSection />
          </>
        )}
        <Footer />
      </main>
    </div>
  );
}

import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { BackToTop } from './components/BackToTop';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Navbar } from './components/Navbar';
import { ProjectDetails } from './components/ProjectDetails';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { PROJECTS, type ProjectItem } from './data/projects';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'journey',
  'education',
  'achievements',
  'certifications',
  'contact',
];

function getProjectFromLocation(): ProjectItem | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  return PROJECTS.find((p) => p.id === match[1]) ?? null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    getProjectFromLocation,
  );

  useEffect(() => {
    const onPopState = () => {
      setSelectedProject(getProjectFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    if (window.location.pathname !== `/projects/${project.id}`) {
      window.history.pushState({ projectId: project.id }, '', `/projects/${project.id}`);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.pathname.startsWith('/projects/')) {
      window.history.pushState({}, '', '/');
    }
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (window.location.pathname.startsWith('/projects/')) {
      window.history.pushState({}, '', `/#${id}`);
      setSelectedProject(null);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[var(--accent-primary)] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={handleNavigate}
        />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects onSelectProject={handleSelectProject} />
          <Journey />
          <Education />
          <Achievements />
          <Certifications />
          <Contact />
        </main>

        <Footer />
        <BackToTop />

        <ProjectDetails project={selectedProject} onClose={handleCloseProject} />
      </div>
    </MotionConfig>
  );
}

export default App;

import { useEffect, useState } from 'react';
import type { ProjectItem } from './data/portfolioData';
import { RedDimensionCanvas } from './components/RedDimensionCanvas';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsConstellation } from './sections/SkillsConstellation';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceEducationSection } from './sections/ExperienceEducationSection';
import { JourneyBeyondSection } from './sections/JourneyBeyondSection';
import { ContactFooterSection } from './sections/ContactFooterSection';
import { prefersReducedMotion } from './utils/motion';
import { soundEngine } from './utils/soundEngine';

export function App() {
  const [introActive, setIntroActive] = useState<boolean>(() => {
    if (prefersReducedMotion()) return false;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('skipIntro') === '1') return false;
    }
    return true;
  });
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Sync body class during intro
  useEffect(() => {
    if (introActive) {
      document.body.classList.add('intro-active');
    } else {
      document.body.classList.remove('intro-active');
    }
    return () => document.body.classList.remove('intro-active');
  }, [introActive]);

  // Scroll reveal via IntersectionObserver (resilient across fast scrolls & low-FPS browsers)
  useEffect(() => {
    if (introActive || prefersReducedMotion()) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-up'));
    elements.forEach((el) => el.classList.add('reveal-ready'));

    const revealIfInView = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
      }
    };

    elements.forEach(revealIfInView);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -4% 0px' }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [introActive]);

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroActive(true);
  };

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      {/* Persistent Three.js Red Dimension Background */}
      <RedDimensionCanvas introActive={introActive} />

      {/* Subtle procedural film grain */}
      <div className="film-grain" aria-hidden="true" />

      {/* Desktop custom cursor */}
      <CustomCursor />

      {/* Optional Cinematic Opening Sequence */}
      {introActive && (
        <CinematicIntro
          onComplete={() => setIntroActive(false)}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}

      {/* Persistent Navigation */}
      <Navbar soundEnabled={soundEnabled} onToggleSound={handleToggleSound} />

      <main id="main-content">
        <HeroSection ready={!introActive} />
        <div className="divider-line" />
        <AboutSection />
        <div className="divider-line" />
        <SkillsConstellation />
        <div className="divider-line" />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <div className="divider-line" />
        <ExperienceEducationSection />
        <div className="divider-line" />
        <JourneyBeyondSection />
        <div className="divider-line" />
        <ContactFooterSection onReplayIntro={handleReplayIntro} />
      </main>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

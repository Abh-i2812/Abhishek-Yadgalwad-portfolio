import { useCallback, useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { PullCordTheme } from './components/PullCordTheme';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillDoorsSection } from './components/SkillDoorsSection';
import { StorySection } from './components/StorySection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { AbilityCardModal } from './components/AbilityCardModal';
import { ContactModal } from './components/ContactModal';
import { ScrollProgressButton } from './components/ScrollProgressButton';

const SECTION_IDS = ['home', 'skills', 'story', 'projects', 'about', 'contact'] as const;

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('ay-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [preloaded, setPreloaded] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('ay-theme', theme);
  }, [theme]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaded(true);
  }, []);

  const handleSelectProjectFromDoor = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleClearExternalSelection = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Preloader onStartExit={handlePreloaderComplete} />
      <PullCordTheme theme={theme} onToggle={handleToggleTheme} ready={preloaded} />
      <Navbar
        activeSection={activeSection}
        onOpenContactModal={() => setContactOpen(true)}
        ready={preloaded}
      />

      <main>
        <HeroSection
          ready={preloaded}
          onOpenAbilityCard={() => setAbilityOpen(true)}
        />
        <SkillDoorsSection onSelectProjectFromDoor={handleSelectProjectFromDoor} />
        <StorySection />
        <ProjectsSection
          externalSelectedProjectId={selectedProjectId}
          onClearExternalSelection={handleClearExternalSelection}
        />
        <AboutSection onOpenAbilityCard={() => setAbilityOpen(true)} />
      </main>

      <ContactFooterSection onOpenContactModal={() => setContactOpen(true)} />

      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <ScrollProgressButton />
    </div>
  );
}

export default App;

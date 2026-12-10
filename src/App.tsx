import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillDoors } from './components/SkillDoors';
import { DisciplinePage } from './components/DisciplinePage';
import { StoryTimeline } from './components/StoryTimeline';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { AbilityCardModal } from './components/AbilityCard3D';
import { ContactSection } from './components/ContactFlow';
import { Footer } from './components/Footer';
import { SKILL_DOORS, type Project } from './data/portfolioData';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [activeDisciplineId, setActiveDisciplineId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('light');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDark]);

  const enterDiscipline = (doorId: string) => {
    setActiveDisciplineId(doorId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (sectionId: string) => {
    setActiveDisciplineId(null);
    setTimeout(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const activeDoor = activeDisciplineId
    ? SKILL_DOORS.find((d) => d.id === activeDisciplineId) ?? null
    : null;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activeDisciplineId={activeDisciplineId}
        onNavigateHomeSection={navigateHomeSection}
      />

      {activeDoor ? (
        <main>
          <DisciplinePage
            door={activeDoor}
            onBackToDoors={() => navigateHomeSection('work')}
            onSelectDiscipline={enterDiscipline}
            onSelectProject={setSelectedProject}
          />
          <ContactSection
            modalOpen={contactModalOpen}
            onOpenModal={() => setContactModalOpen(true)}
            onCloseModal={() => setContactModalOpen(false)}
          />
        </main>
      ) : (
        <main>
          <Hero
            onOpenAbilityCard={() => setAbilityModalOpen(true)}
            onOpenContactModal={() => setContactModalOpen(true)}
          />
          <SkillDoors onEnterDoor={enterDiscipline} />
          <StoryTimeline />
          <EducationSection />
          <CertificationsSection />
          <AchievementsSection />
          <ContactSection
            modalOpen={contactModalOpen}
            onOpenModal={() => setContactModalOpen(true)}
            onCloseModal={() => setContactModalOpen(false)}
          />
        </main>
      )}

      <Footer
        onSelectDiscipline={enterDiscipline}
        onNavigateHomeSection={navigateHomeSection}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AbilityCardModal
        open={abilityModalOpen}
        onClose={() => setAbilityModalOpen(false)}
      />
    </div>
  );
};

export default App;

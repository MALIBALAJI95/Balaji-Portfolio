import React, { useState, useEffect } from 'react';
import { ViewerProfile, Project } from './types';
import { FEATURED_PROJECTS } from './data/portfolio';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { Navbar } from './components/navigation/Navbar';
import { HeroBillboard } from './components/hero/HeroBillboard';
import { ProfileSelector } from './components/profiles/ProfileSelector';
import { ProjectCarousel } from './components/projects/ProjectCarousel';
import { ProjectDetailModal } from './components/projects/ProjectDetailModal';
import { JourneySeries } from './components/journey/JourneySeries';
import { TechnicalArsenal } from './components/skills/TechnicalArsenal';
import { ExperienceTimeline } from './components/experience/ExperienceTimeline';
import { AchievementsSection } from './components/achievements/AchievementsSection';
import { ResumeModal } from './components/resume/ResumeModal';
import { ContactConsole } from './components/contact/ContactConsole';
import { Footer } from './components/common/Footer';

export function App() {
  const [introFinished, setIntroFinished] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return !!sessionStorage.getItem('balaji_intro_completed');
    }
    return false;
  });

  const [activeProfile, setActiveProfile] = useState<ViewerProfile>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('balaji_viewer_profile') as ViewerProfile;
      if (saved && ['recruiter', 'developer', 'explorer'].includes(saved)) {
        return saved;
      }
    }
    return 'developer';
  });

  const [profilePickerModalOpen, setProfilePickerModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleSelectProfile = (profile: ViewerProfile) => {
    setActiveProfile(profile);
    localStorage.setItem('balaji_viewer_profile', profile);
  };

  const handleExploreProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-netflix-black text-white relative selection:bg-netflix-red selection:text-white">
      {/* 1. Cinematic Opening Sequence (Skippable & Session Cached) */}
      {!introFinished && (
        <CinematicIntro onComplete={() => setIntroFinished(true)} />
      )}

      {/* 2. Sticky Glassmorphism Streaming Navigation */}
      <Navbar
        activeProfile={activeProfile}
        onOpenProfilePicker={() => setProfilePickerModalOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Main Page Streaming Flow */}
      <main>
        {/* 3. Hero Billboard */}
        <HeroBillboard
          activeProfile={activeProfile}
          onExploreProjects={handleExploreProjects}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenProfilePicker={() => setProfilePickerModalOpen(true)}
        />

        {/* 4. Netflix Horizontal Project Carousels */}
        <ProjectCarousel
          projects={FEATURED_PROJECTS}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 5. My Journey — Seasons & Episodes */}
        <JourneySeries />

        {/* 6. Technical Arsenal (Visual categories, no fake percentages) */}
        <TechnicalArsenal />

        {/* 7. Industry & Academic Experience */}
        <ExperienceTimeline />

        {/* 8. Verified Achievements & Leadership */}
        <AchievementsSection />

        {/* 9. Closing Contact Console */}
        <ContactConsole />
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Interactive Overlays / Modals */}
      {/* A. Project Technical Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* B. Curriculum Vitae / Resume Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* C. Profile Switcher Modal ("Who's exploring?") */}
      <ProfileSelector
        isOpen={profilePickerModalOpen}
        activeProfile={activeProfile}
        onSelectProfile={handleSelectProfile}
        onClose={() => setProfilePickerModalOpen(false)}
        isModal={true}
      />
    </div>
  );
}

export default App;

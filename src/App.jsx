import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AmbientBackdrop from './components/AmbientBackdrop';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import BioSection from './components/BioSection';
import ProjectsSection from './components/ProjectsSection';
import EducationAchievementsSection from './components/EducationAchievementsSection';
import GitHubContributionsSection from './components/GitHubContributionsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import FooterSection from './components/FooterSection';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-white">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#FF1493] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>

        <LoadingScreen onComplete={() => setLoaded(true)} />
        <AmbientBackdrop />
        <Navbar />

        <main
          id="main-content"
          className={`relative z-10 transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-100'
          }`}
        >
          <HeroSection />
          <AboutSection />
          <BioSection />
          <ProjectsSection />
          <EducationAchievementsSection />
          <GitHubContributionsSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <FooterSection />
      </div>
    </MotionConfig>
  );
}

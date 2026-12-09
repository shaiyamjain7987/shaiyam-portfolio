import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { marqueeItems } from './data/resumeData';
import {
  AmbientBackdrop,
  GrainOverlay,
  MarqueeBand,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueBridge from './components/ValueBridge';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AchievementsEducation from './components/AchievementsEducation';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <CustomCursor />
        <ScrollProgressBar />
        <GrainOverlay />
        <AmbientBackdrop />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <MarqueeBand items={marqueeItems} />
          <ValueBridge />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <AchievementsEducation />
          <ContactFooter />
        </main>
      </div>
    </MotionConfig>
  );
}

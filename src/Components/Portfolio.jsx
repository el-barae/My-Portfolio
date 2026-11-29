import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navigation, { navigationItems } from './Navigation';
import AboutSection from './About';
import ContactSection from './Contact';
import ExperienceSection from './Experiences';
import HeroSection from './Hero';
import ProjectsSection from './Projects';
import SkillsSection from './Skills';
import useTheme from './useTheme';
import '../App.css';
import './animations.css';

const sectionIds = ['home', ...navigationItems.map(({ id }) => id)];

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    let frame = null;

    const update = () => {
      frame = null;
      const readingLine = Math.min(180, window.innerHeight / 3);
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atBottom ? sections[sections.length - 1] : [...sections].reverse()
        .find((section) => section.getBoundingClientRect().top <= readingLine);
      setActiveSection(current?.id ?? 'home');
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return activeSection;
}

export default function Portfolio() {
  const activeSection = useActiveSection();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('has-entered');
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      {activeSection !== 'home' && (
        <a className="back-to-top icon-button" href="#home" aria-label="Back to top" title="Back to top">
          <ArrowUp size={21} aria-hidden="true" />
        </a>
      )}
      <footer className="site-footer">
        <div className="page-frame footer-content">
          <p>© {new Date().getFullYear()} El Barae Akachar</p>
          <p className="footer-availability"><span aria-hidden="true" /> Available for work</p>
          <a className="text-link" href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}

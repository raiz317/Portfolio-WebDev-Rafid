import { useEffect, useMemo } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Experience from './sections/Experience.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';
import { portfolio } from './data/portfolio.js';
import { usePortfolio } from './context/PortfolioContext.jsx';
import { useActiveSection } from './hooks/useActiveSection.js';

export default function App() {
  const { language } = usePortfolio();
  const sectionIds = useMemo(() => portfolio.header.menuItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    document.title = language === 'id'
      ? 'Rafid Faiz Putra — Web Developer'
      : 'Rafid Faiz Putra — Web Developer';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', language === 'id'
        ? 'Rafid Faiz Putra — Mahasiswa Sistem Informasi yang berfokus pada pengembangan fullstack dan backend.'
        : 'Rafid Faiz Putra — Information Systems student focused on fullstack and backend development.');
    }
  }, [language]);

  return (
    <div className="app-shell">
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

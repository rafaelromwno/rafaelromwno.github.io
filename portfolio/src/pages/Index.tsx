import React, { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ProjectsSection from '@/components/ProjectsSection';
import Projects from '@/components/Projects';
import AboutMe from '@/components/AboutMe';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import SkipToContent from '@/components/SkipToContent';
import PageLoader from '@/components/PageLoader';
import ScrollProgress from '@/components/ScrollProgress';

const Index: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  // navegabilidade através do teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) {
        const sections: Record<string, string> = {
          '1': 'home',
          '2': 'projects',
          '3': 'research',
          '4': 'about',
        };
        
        if (sections[e.key]) {
          e.preventDefault();
          const element = document.getElementById(sections[e.key]);
          element?.scrollIntoView({ behavior: 'smooth' });
          element?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {isLoading && <PageLoader onComplete={() => setIsLoading(false)} />}
      <ScrollProgress />
      <div className="min-h-screen bg-background px-6">
        <SkipToContent />
      <header role="banner">
        <Navigation />
      </header>
      
      <main id="main-content" role="main" tabIndex={-1}>
        <Hero />
        <ProjectsSection />
        <Projects />
        <AboutMe />
      </main>
      
        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
};

export default Index;
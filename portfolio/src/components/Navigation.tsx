import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useLanguage, TransitionWrapper } from '@/contexts/LanguageContext';
import MobileSidebar from './MobileSidebar';

const Navigation: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="w-full max-w-3xl mx-auto flex items-center justify-between py-6 text-sm font-sans">
      <button 
        onClick={() => scrollToSection('home')}
        className="font-serif text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
      >
        Rafael Romano Silva
      </button>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6 text-muted-foreground">
        <button 
          onClick={() => scrollToSection('projects')}
          className="hover:text-foreground transition-colors"
        >
          <TransitionWrapper>{t('nav.projects')}</TransitionWrapper>
        </button>
        <button 
          onClick={() => scrollToSection('research')}
          className="hover:text-foreground transition-colors"
        >
          <TransitionWrapper>{t('nav.research')}</TransitionWrapper>
        </button>
        <button 
          onClick={() => scrollToSection('about')}
          className="hover:text-foreground transition-colors"
        >
          <TransitionWrapper>{t('nav.about')}</TransitionWrapper>
        </button>
        
        {/* Language Toggle */}
        <button
          onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
          className="px-2 py-1 text-xs font-medium border border-border rounded hover:bg-secondary transition-colors"
          aria-label="Toggle language"
        >
          {language === 'pt' ? 'EN' : 'PT'}
        </button>
        
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="relative p-2 hover:text-foreground transition-colors"
          aria-label="Toggle theme"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute top-2 left-2 h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </button>
      </div>

      {/* Mobile Navigation */}
      <MobileSidebar />
    </nav>
  );
};

export default Navigation;
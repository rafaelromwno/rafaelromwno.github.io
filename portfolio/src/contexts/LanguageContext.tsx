import React, { createContext, useContext, useState, ReactNode } from 'react';
import { translations } from '@/data/content';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isTransitioning: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const changeLanguage = (lang: Language) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setLanguage(lang);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 150);
  };

  const t = (key: string): string => {
    const translation = translations[key as keyof typeof translations];
    if (!translation) return key;
    return translation[language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t, isTransitioning }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const TransitionWrapper: React.FC<{ children: ReactNode; className?: string }> = ({ children, className = '' }) => {
  const { isTransitioning } = useLanguage();
  return (
    <span className={`inline-block transition-all duration-150 ${isTransitioning ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'} ${className}`}>
      {children}
    </span>
  );
};

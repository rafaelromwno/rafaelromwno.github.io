import React from 'react';
import { useLanguage, TransitionWrapper } from '@/contexts/LanguageContext';
import { useInView } from '@/hooks/use-in-view';
import { socialLinks } from '@/data/content';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const { ref, isInView } = useInView<HTMLElement>();

  return (
    <section 
      ref={ref}
      id="home" 
      tabIndex={-1} 
      aria-labelledby="hero-title" 
      className={`w-full max-w-3xl mx-auto py-24 md:py-32 outline-none transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="space-y-6">
        <h1 id="hero-title" className="text-4xl md:text-5xl font-serif font-medium text-foreground leading-tight">
          <TransitionWrapper>{t('hero.title')}</TransitionWrapper>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl font-serif">
          <TransitionWrapper>{t('hero.description')}</TransitionWrapper>
        </p>
        
        <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

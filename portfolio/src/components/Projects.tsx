import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage, TransitionWrapper } from '@/contexts/LanguageContext';
import { useInView } from '@/hooks/use-in-view';
import { publications } from '@/data/content';

const Projects: React.FC = () => {
  const { t, language } = useLanguage();
  const { ref, isInView } = useInView<HTMLElement>();

  return (
    <section 
      ref={ref}
      id="research" 
      tabIndex={-1} 
      aria-labelledby="research-title" 
      className={`w-full max-w-3xl mx-auto py-16 border-t border-border outline-none transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <h2 id="research-title" className="text-2xl font-serif font-medium text-foreground mb-8">
        <TransitionWrapper>{t('research.title')}</TransitionWrapper>
      </h2>
      
      <div className="space-y-8">
        {publications.map((pub, index) => (
          <article key={index} className="group">
            <a 
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block space-y-2"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-lg text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                  <TransitionWrapper>{pub.title[language]}</TransitionWrapper>
                </h3>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
              </div>
              
              <p className="text-sm text-muted-foreground">
                {pub.authors}
              </p>
              
              <p className="text-sm text-muted-foreground/70">
                {pub.venue}, {pub.year}
              </p>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;

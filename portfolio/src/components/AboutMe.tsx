import React from 'react';
import { useLanguage, TransitionWrapper } from '@/contexts/LanguageContext';
import { useInView } from '@/hooks/use-in-view';
import { experiences, education } from '@/data/content';

const AboutMe: React.FC = () => {
  const { t, language } = useLanguage();
  const { ref, isInView } = useInView<HTMLElement>();

  return (
    <section 
      ref={ref}
      id="about" 
      tabIndex={-1} 
      aria-labelledby="about-title" 
      className={`w-full max-w-3xl mx-auto py-16 border-t border-border outline-none transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <h2 id="about-title" className="text-2xl font-serif font-medium text-foreground mb-8">
        <TransitionWrapper>{t('about.title')}</TransitionWrapper>
      </h2>
      
      <div className="space-y-12">
        {/* Bio */}
        <div className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            <TransitionWrapper>{t('about.bio')}</TransitionWrapper>
          </p>
        </div>

        {/* Experience */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
            <TransitionWrapper>{t('about.experience')}</TransitionWrapper>
          </h3>
          <div className="space-y-4">
            {experiences.map((exp, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-foreground">
                    <TransitionWrapper>{exp.role[language]}</TransitionWrapper>
                  </p>
                  <p className="text-sm text-muted-foreground">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground shrink-0"><TransitionWrapper>{exp.period[language]}</TransitionWrapper></span>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground uppercase tracking-wider">
            <TransitionWrapper>{t('about.education')}</TransitionWrapper>
          </h3>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-foreground">
                    <TransitionWrapper>{edu.degree[language]}</TransitionWrapper>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <TransitionWrapper>{edu.institution[language]}</TransitionWrapper>
                  </p>
                </div>
                <span className="text-sm text-muted-foreground shrink-0">{edu.period[language]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

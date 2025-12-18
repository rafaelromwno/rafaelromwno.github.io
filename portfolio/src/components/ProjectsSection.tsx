import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useLanguage, TransitionWrapper } from '@/contexts/LanguageContext';
import { useInView } from '@/hooks/use-in-view';
import { projects } from '@/data/content';

const ProjectsSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { ref, isInView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
      className={`w-full max-w-3xl mx-auto py-16 border-t border-border outline-none transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
    >
      <h2 id="projects-title" className="text-2xl font-serif font-medium text-foreground mb-8">
        <TransitionWrapper>{t('projects.title')}</TransitionWrapper>
      </h2>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <article key={index} className="group space-y-3">

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block space-y-2"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-lg text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
                  <p><TransitionWrapper>{project.title[language]}</TransitionWrapper></p>
                </h3>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="GitHub repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Live demo"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>


              <p className="text-muted-foreground text-sm leading-relaxed">
                <TransitionWrapper>{project.description[language]}</TransitionWrapper>
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs text-muted-foreground/70 bg-secondary px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
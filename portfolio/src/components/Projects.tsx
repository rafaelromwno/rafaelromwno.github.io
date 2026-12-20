import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '@/content/data'
import { useLanguage } from '@/i18n/context'
import { ChipList } from './Chip'
import { Section } from './Section'

export function Projects() {
  const { t, tr } = useLanguage()

  return (
    <Section id="projects" title={t('section.projects')}>
      <ul className="space-y-8">
        {projects.map((project) => (
          <li key={project.title.en} className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-serif text-lg">{tr(project.title)}</h3>
              <div className="-mt-3 -mr-3 flex shrink-0 items-center text-muted-foreground">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('a11y.repo')}
                    className="grid h-11 w-11 place-items-center transition-colors hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('a11y.demo')}
                    className="grid h-11 w-11 place-items-center transition-colors hover:text-foreground"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{tr(project.description)}</p>
            <ChipList items={project.tags} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

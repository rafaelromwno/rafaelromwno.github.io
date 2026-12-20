import { experiences } from '@/content/data'
import { useLanguage } from '@/i18n/context'
import { ChipList } from './Chip'
import { Section } from './Section'

export function Experience() {
  const { t, tr } = useLanguage()

  return (
    <Section id="experience" title={t('section.experience')}>
      <ol className="space-y-10">
        {experiences.map((exp) => (
          <li key={`${exp.organization}-${exp.period.en}`} className="space-y-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <div>
                <h3 className="text-lg font-medium">{tr(exp.role)}</h3>
                <p className="text-sm text-muted-foreground">{exp.organization}</p>
              </div>
              <span className="shrink-0 text-sm text-muted-foreground">{tr(exp.period)}</span>
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-border">
              {exp.highlights.map((h) => (
                <li key={h.en}>{tr(h)}</li>
              ))}
            </ul>
            <ChipList items={exp.tags} />
          </li>
        ))}
      </ol>
    </Section>
  )
}

import { education, languageSkills, skills } from '@/content/data'
import { useLanguage } from '@/i18n/context'
import { ChipList } from './Chip'
import { Section } from './Section'

const subheading = 'mb-4 text-sm font-medium tracking-wider text-foreground uppercase'

export function About() {
  const { t, tr } = useLanguage()

  return (
    <Section id="about" title={t('section.about')}>
      <div className="space-y-12">
        <p className="leading-relaxed text-muted-foreground">{t('about.bio')}</p>

        <div>
          <h3 className={subheading}>{t('section.skills')}</h3>
          <dl className="space-y-4">
            {skills.map((group) => (
              <div key={group.group.en} className="space-y-2">
                <dt className="text-sm text-muted-foreground">{tr(group.group)}</dt>
                <dd>
                  <ChipList items={group.items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className={subheading}>{t('section.education')}</h3>
          <ul className="space-y-4">
            {education.map((item) => (
              <li
                key={item.title.en}
                className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div>
                  <p>{tr(item.title)}</p>
                  <p className="text-sm text-muted-foreground">{item.institution}</p>
                  {item.note && <p className="text-sm text-muted-foreground">{tr(item.note)}</p>}
                </div>
                <span className="shrink-0 text-sm text-muted-foreground">{tr(item.period)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={subheading}>{t('section.languages')}</h3>
          <ul className="space-y-2 text-sm">
            {languageSkills.map((item) => (
              <li key={item.name.en}>
                <span>{tr(item.name)}</span>
                <span className="text-muted-foreground">: {tr(item.level)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

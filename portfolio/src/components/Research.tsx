import { ArrowUpRight } from 'lucide-react'
import { research } from '@/content/data'
import { useLanguage } from '@/i18n/context'
import { Section } from './Section'

export function Research() {
  const { t, tr } = useLanguage()

  return (
    <Section id="research" title={t('section.research')}>
      <ul className="space-y-6">
        {research.map((item) => {
          const body = (
            <>
              <span className="flex items-start justify-between gap-4">
                <span className="font-serif text-lg leading-snug transition-colors group-hover:text-muted-foreground">
                  {tr(item.title)}
                </span>
                {item.link && (
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                )}
              </span>
              <span className="block text-sm text-muted-foreground">{tr(item.venue)}</span>
            </>
          )
          return (
            <li key={item.title.en} className="group">
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="block space-y-1">
                  {body}
                </a>
              ) : (
                <div className="space-y-1">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

import { ArrowUpRight, Download } from 'lucide-react'
import { motion } from 'motion/react'
import { profile } from '@/content/data'
import { useLanguage } from '@/i18n/context'
import { Avatar } from './Avatar'
import { SketchMotion } from './SketchMotion'

export function Hero() {
  const { t, tr, language } = useLanguage()

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-3xl py-20 outline-none md:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="space-y-6"
      >
        <div className="flex flex-col-reverse items-start gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="space-y-6">
            <p className="text-sm text-muted-foreground">
              {profile.name} <span className="text-accent">@{profile.handle}</span>
            </p>
            <h1 id="hero-title" className="text-4xl leading-tight font-medium md:text-5xl">
              {t('hero.role')}
            </h1>
            <p className="max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t('hero.subtitle')}
            </p>
          </div>
          <SketchMotion>
            <Avatar label={t('a11y.avatar')} className="w-32 md:w-56" />
          </SketchMotion>
        </div>
        <p className="text-sm text-muted-foreground">{t('hero.now')}</p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-2 text-sm">
          <a
            href={profile.cv[language]}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-foreground px-4 py-2 font-medium text-background transition-opacity hover:opacity-85"
          >
            <Download className="h-4 w-4" aria-hidden />
            {t('hero.cv')}
          </a>
          {profile.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 min-w-11 items-center text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </motion.div>

      <motion.dl
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className="mt-14 grid gap-6 border-t pt-8 sm:grid-cols-3"
      >
        {profile.metrics.map((metric) => (
          <div key={metric.value} className="space-y-1">
            <dt className="font-serif text-3xl font-medium text-accent">{metric.value}</dt>
            <dd className="text-sm leading-snug text-muted-foreground">{tr(metric.label)}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}

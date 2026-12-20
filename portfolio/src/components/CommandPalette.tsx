import { Command } from 'cmdk'
import { useTheme } from 'next-themes'
import { Download, FileText, Languages, Link2, Mail, Moon, Search } from 'lucide-react'
import { profile } from '@/content/data'
import { goToSection, sections, type SectionId } from '@/hooks/use-section-shortcuts'
import { useLanguage } from '@/i18n/context'
import type { TranslationKey } from '@/i18n/dictionary'

const sectionLabels: Record<SectionId, TranslationKey> = {
  home: 'palette.home',
  experience: 'nav.experience',
  research: 'nav.research',
  projects: 'nav.projects',
  about: 'nav.about',
}

const itemClass =
  'flex min-h-11 cursor-pointer items-center gap-3 rounded-sm px-3 py-2 text-sm text-foreground aria-selected:bg-secondary'
const headingClass = '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { t, language, toggleLanguage } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()

  const run = (action: () => void) => () => {
    onOpenChange(false)
    setTimeout(action, 50)
  }

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label={t('palette.hint')}
      overlayClassName="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
      contentClassName="fixed top-[8%] left-1/2 md:top-[18%] z-50 w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-md border bg-background shadow-xl"
    >
      <div className="flex items-center gap-2 border-b px-3">
        <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
        <Command.Input
          placeholder={t('palette.placeholder')}
          className="h-12 w-full bg-transparent text-base outline-none md:text-sm placeholder:text-muted-foreground"
        />
      </div>
      <Command.List className="max-h-[min(20rem,50dvh)] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
          {t('palette.empty')}
        </Command.Empty>

        <Command.Group heading={t('palette.navigate')} className={headingClass}>
          {sections.map((s) => (
            <Command.Item key={s.id} value={t(sectionLabels[s.id])} onSelect={run(() => goToSection(s.id))} className={itemClass}>
              <FileText className="h-4 w-4 text-muted-foreground" aria-hidden />
              <span className="flex-1">{t(sectionLabels[s.id])}</span>
              <kbd className="hidden text-xs text-muted-foreground md:inline">Alt {s.key}</kbd>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={t('palette.actions')} className={headingClass}>
          <Command.Item value={t('palette.toggleLanguage')} onSelect={run(toggleLanguage)} className={itemClass}>
            <Languages className="h-4 w-4 text-muted-foreground" aria-hidden />
            {t('palette.toggleLanguage')}
          </Command.Item>
          <Command.Item
            value={t('palette.toggleTheme')}
            onSelect={run(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'))}
            className={itemClass}
          >
            <Moon className="h-4 w-4 text-muted-foreground" aria-hidden />
            {t('palette.toggleTheme')}
          </Command.Item>
          <Command.Item
            value={t('palette.downloadCv')}
            onSelect={run(() => window.open(profile.cv[language], '_blank'))}
            className={itemClass}
          >
            <Download className="h-4 w-4 text-muted-foreground" aria-hidden />
            {t('palette.downloadCv')}
          </Command.Item>
          <Command.Item
            value={t('palette.email')}
            onSelect={run(() => {
              window.location.href = `mailto:${profile.email}`
            })}
            className={itemClass}
          >
            <Mail className="h-4 w-4 text-muted-foreground" aria-hidden />
            {t('palette.email')}
          </Command.Item>
        </Command.Group>

        <Command.Group heading={t('palette.links')} className={headingClass}>
          {profile.links.map((link) => (
            <Command.Item
              key={link.label}
              value={link.label}
              onSelect={run(() => window.open(link.url, '_blank', 'noopener,noreferrer'))}
              className={itemClass}
            >
              <Link2 className="h-4 w-4 text-muted-foreground" aria-hidden />
              {link.label}
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  )
}

import { Command, Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { profile } from '@/content/data'
import { goToSection, type SectionId } from '@/hooks/use-section-shortcuts'
import { useLanguage } from '@/i18n/context'
import type { TranslationKey } from '@/i18n/dictionary'
import { Wordmark } from './Wordmark'

const links: { id: SectionId; label: TranslationKey }[] = [
  { id: 'experience', label: 'nav.experience' },
  { id: 'research', label: 'nav.research' },
  { id: 'projects', label: 'nav.projects' },
  { id: 'about', label: 'nav.about' },
]

export function Navigation({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { t, language, toggleLanguage } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <nav className="mx-auto flex w-full max-w-3xl items-center justify-between py-6 text-sm">
      <button
        onClick={() => goToSection('home')}
        aria-label={profile.name}
        className="-my-2 py-2 transition-opacity hover:opacity-70"
      >
        <Wordmark />
      </button>

      <div className="hidden items-center gap-6 text-muted-foreground md:flex">
        {links.map((link) => (
          <button key={link.id} onClick={() => goToSection(link.id)} className="transition-colors hover:text-foreground">
            {t(link.label)}
          </button>
        ))}

        <button
          onClick={onOpenPalette}
          aria-label={t('palette.hint')}
          className="flex items-center gap-1.5 rounded-sm border px-2 py-1 text-xs transition-colors hover:bg-secondary"
        >
          <Command className="h-3 w-3" aria-hidden />K
        </button>
        <button
          onClick={toggleLanguage}
          aria-label={t('a11y.toggleLanguage')}
          className="rounded-sm border px-2 py-1 text-xs font-medium transition-colors hover:bg-secondary"
        >
          {language === 'pt' ? 'EN' : 'PT'}
        </button>
        <button
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          aria-label={t('a11y.toggleTheme')}
          className="p-1 transition-colors hover:text-foreground"
        >
          <Sun className="hidden h-4 w-4 dark:block" aria-hidden />
          <Moon className="h-4 w-4 dark:hidden" aria-hidden />
        </button>
      </div>

      <div className="flex items-center gap-3 text-muted-foreground md:hidden">
        <button
          onClick={toggleLanguage}
          aria-label={t('a11y.toggleLanguage')}
          className="grid h-11 min-w-11 place-items-center rounded-sm text-xs font-medium"
        >
          <span className="rounded-sm border px-2 py-1">{language === 'pt' ? 'EN' : 'PT'}</span>
        </button>
        <button onClick={onOpenPalette} aria-label={t('a11y.openMenu')} className="grid h-11 w-11 place-items-center">
          <Menu className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </nav>
  )
}

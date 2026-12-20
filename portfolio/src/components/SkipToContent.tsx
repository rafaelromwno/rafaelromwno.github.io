import { useLanguage } from '@/i18n/context'

export function SkipToContent() {
  const { t } = useLanguage()
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
    >
      {t('a11y.skip')}
    </a>
  )
}

import { useLanguage } from '@/i18n/context'
import { Wordmark } from './Wordmark'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="mx-auto w-full max-w-3xl border-t py-10">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span className="flex items-center gap-4">
          <Wordmark />
          <span>{t('footer.copyright')}</span>
        </span>
        <span>{t('footer.location')}</span>
      </div>
    </footer>
  )
}

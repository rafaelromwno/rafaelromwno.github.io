import { useEffect } from 'react'
import { useLanguage } from '@/i18n/context'

function setMeta(selector: string, content: string) {
  document.head.querySelector(selector)?.setAttribute('content', content)
}

export function Seo() {
  const { t } = useLanguage()
  const title = t('seo.title')
  const description = t('seo.description')

  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
  }, [title, description])

  return null
}

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { languages, type Language, type Localized } from '@/content/schema'
import { dictionary, type TranslationKey } from './dictionary'
import { LanguageContext } from './context'

const STORAGE_KEY = 'language'

function detectLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored && (languages as readonly string[]).includes(stored)) return stored as Language
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(detectLanguage)

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem(STORAGE_KEY, language)
  }, [language])

  const toggleLanguage = useCallback(() => setLanguage((l) => (l === 'pt' ? 'en' : 'pt')), [])

  const value = useMemo(
    () => ({
      language,
      toggleLanguage,
      t: (key: TranslationKey) => dictionary[language][key],
      tr: (v: Localized) => v[language],
    }),
    [language, toggleLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

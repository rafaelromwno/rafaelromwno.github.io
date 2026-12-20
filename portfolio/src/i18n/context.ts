import { createContext, useContext } from 'react'
import type { Language, Localized } from '@/content/schema'
import type { TranslationKey } from './dictionary'

export interface LanguageContextValue {
  language: Language
  toggleLanguage: () => void
  t: (key: TranslationKey) => string
  tr: (value: Localized) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}

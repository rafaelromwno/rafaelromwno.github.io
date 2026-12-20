import { useEffect } from 'react'

export const sections = [
  { id: 'home', key: '1' },
  { id: 'experience', key: '2' },
  { id: 'research', key: '3' },
  { id: 'projects', key: '4' },
  { id: 'about', key: '5' },
] as const

export type SectionId = (typeof sections)[number]['id']

export function goToSection(id: SectionId) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth' })
  el?.focus({ preventScroll: true })
}

export function useSectionShortcuts() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey) return
      const target = sections.find((s) => `Digit${s.key}` === e.code)
      if (!target) return
      e.preventDefault()
      goToSection(target.id)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}

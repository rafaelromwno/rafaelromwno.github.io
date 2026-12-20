import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { ThemeProvider } from 'next-themes'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { useSectionShortcuts } from '@/hooks/use-section-shortcuts'
import { About } from '@/components/About'
import { CommandPalette } from '@/components/CommandPalette'
import { Experience } from '@/components/Experience'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Navigation } from '@/components/Navigation'
import { Projects } from '@/components/Projects'
import { Research } from '@/components/Research'
import { ScrollProgress } from '@/components/ScrollProgress'
import { ScrollToTop } from '@/components/ScrollToTop'
import { Seo } from '@/components/Seo'
import { SkipToContent } from '@/components/SkipToContent'

function Page() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  useSectionShortcuts()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-background px-6">
      <Seo />
      <ScrollProgress />
      <SkipToContent />
      <header>
        <Navigation onOpenPalette={() => setPaletteOpen(true)} />
      </header>
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Experience />
        <Research />
        <Projects />
        <About />
      </main>
      <Footer />
      <ScrollToTop />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <Page />
        </LanguageProvider>
      </MotionConfig>
    </ThemeProvider>
  )
}

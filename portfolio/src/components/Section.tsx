import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className="mx-auto w-full max-w-3xl border-t py-14 outline-none"
    >
      <Reveal>
        <h2 id={`${id}-title`} className="mb-8 text-2xl font-medium">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  )
}

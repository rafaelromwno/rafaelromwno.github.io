import type { ReactNode } from 'react'

const BOIL_SEEDS = [1, 2, 3]

/** Draws its content in on load, then keeps the lines trembling like hand-drawn animation. */
export function SketchMotion({ children }: { children: ReactNode }) {
  return (
    <div className="sketch-draw shrink-0">
      <svg aria-hidden width="0" height="0" className="absolute">
        {BOIL_SEEDS.map((seed) => (
          <filter key={seed} id={`boil-${seed}`}>
            <feTurbulence baseFrequency="0.03" seed={seed} />
            <feDisplacementMap in="SourceGraphic" scale="4" />
          </filter>
        ))}
      </svg>
      <div className="sketch-boil">{children}</div>
    </div>
  )
}

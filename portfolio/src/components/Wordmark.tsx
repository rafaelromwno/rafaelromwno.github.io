import { profile } from '@/content/data'

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 font-serif text-base font-medium tracking-tight text-foreground">
      <span
        aria-hidden
        className="grid h-5 w-5 place-items-center rounded-sm bg-accent text-xs leading-none font-semibold text-background"
      >
        r
      </span>
      {profile.handle}
    </span>
  )
}

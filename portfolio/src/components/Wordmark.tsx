import { profile } from '@/content/data'
import { Avatar } from './Avatar'

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 font-serif text-base font-medium tracking-tight text-foreground">
      <Avatar className="h-7" />
      {profile.handle}
    </span>
  )
}

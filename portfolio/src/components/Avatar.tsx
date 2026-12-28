import { cn } from '@/lib/utils'

interface AvatarProps {
  className?: string
  label?: string
}

/** The caricature is painted through a CSS mask so the ink follows the theme color. */
export function Avatar({ className, label }: AvatarProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        'inline-block aspect-[601/478] bg-foreground [mask-image:url(/avatar.png)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]',
        className,
      )}
    />
  )
}

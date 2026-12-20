export function Chip({ children }: { children: string }) {
  return <span className="rounded-sm bg-secondary px-2 py-1 text-xs text-muted-foreground">{children}</span>
}

export function ChipList({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2" aria-label="tags">
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  )
}

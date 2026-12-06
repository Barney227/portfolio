/** Non-interactive list of small text tags (tech, skills). Renders nothing when empty. */
export function Tags({ items, label, className = 'mt-4' }: { items?: string[]; label: string; className?: string }) {
  if (!items?.length) return null
  return (
    <ul aria-label={label} className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`}>
      {items.map((t, i) => (
        <li key={`${t}-${i}`} className="rounded-full bg-chip px-3 py-1 font-mono text-[13px] text-ink">
          {t}
        </li>
      ))}
    </ul>
  )
}

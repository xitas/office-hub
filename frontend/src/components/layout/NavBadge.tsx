import { cn } from '@/lib/utils'

/** A count pill (99+ at most). `label` is read by screen readers instead of the bare number. */
export function CountBadge({ count, label, className }: { count: number; label: string; className?: string }) {
  if (count <= 0) return null
  return (
    <span
      className={cn(
        'min-w-5 shrink-0 rounded-full bg-primary px-1.5 text-center text-[11px] leading-5 text-primary-foreground font-latin',
        className,
      )}
      aria-label={label}
      role="img"
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

/** A small dot for icon-only places (collapsed sidebar, the phone's More button). */
export function AttentionDot({ label, className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn('absolute -end-1 -top-1 size-2 rounded-full bg-primary ring-2 ring-sidebar', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  )
}

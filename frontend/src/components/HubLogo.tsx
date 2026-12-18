import hubLogo from '@/assets/brand/hub.svg'
import { cn } from 'cn'

/**
 * The Office Hub symbol (same file as the favicon and app icons: src/assets/brand/hub.svg).
 * Decorative: the app or organisation name is always shown or announced next to it.
 * Fixed brand colours, so it looks the same in light and dark mode, like the app icon.
 */
export function HubLogo({ className }: { className?: string }) {
  return <img src={hubLogo} alt="" aria-hidden="true" draggable={false} className={cn('size-8 shrink-0 select-none', className)} />
}

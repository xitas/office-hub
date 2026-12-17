import { LogOut, Menu } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useAuth, useMe } from '@/lib/auth'
import { navMenu, visibleNavItems, type NavItem } from '@/lib/modules'
import { badgeLabel, useNavBadges } from '@/lib/navBadges'
import { cn } from '@/lib/utils'
import { useChatUnread } from '@/lib/chat'
import { AttentionDot, CountBadge } from './NavBadge'
import { useUnreadCount } from './NotificationBell'

const MAX_PRIMARY = 4

/** Mobile navigation: four primary destinations plus a "More" sheet with everything else, in the sidebar's groups. */
export function BottomNav() {
  const { t } = useTranslation()
  const me = useMe()
  const { logout } = useAuth()
  const [moreOpen, setMoreOpen] = useState(false)
  const unread = useUnreadCount()
  const chatUnread = useChatUnread()
  const count = useNavBadges()

  const items = visibleNavItems(me.permissions)
  const primary = items.filter((i) => i.mobilePrimary).slice(0, MAX_PRIMARY)
  const more = navMenu(items.filter((i) => !primary.includes(i)))
  const moreAttention = [...more.sections.flatMap((s) => s.items), ...more.top, ...more.bottom].some((i) => count(i) > 0)

  const tile = (item: NavItem) => (
    <li key={item.key}>
      <NavLink
        to={item.path}
        onClick={() => setMoreOpen(false)}
        className={({ isActive }) =>
          cn(
            'relative flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center text-xs',
            isActive && 'border-primary text-primary',
          )
        }
      >
        <item.icon className="size-5" aria-hidden />
        <span className="line-clamp-2">{t(item.label)}</span>
        <CountBadge count={count(item)} label={badgeLabel(t, item, count(item))} className="absolute end-1.5 top-1.5" />
      </NavLink>
    </li>
  )

  const tabClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground',
      isActive && 'text-primary',
    )

  return (
    <>
      <nav className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t bg-chrome/95 backdrop-blur md:hidden">
        <div className="flex h-16">
          {primary.map((item) => (
            <NavLink key={item.key} to={item.path} end={item.path === '/'} className={tabClass}>
              <span className="relative">
                <item.icon className="size-5" />
                {item.key === 'chat' && chatUnread > 0 && (
                  <span className="absolute -end-2 -top-1.5 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] leading-4 text-primary-foreground font-latin">
                    {chatUnread > 99 ? '99+' : chatUnread}
                  </span>
                )}
                {item.key === 'notifications' && unread > 0 && (
                  <span className="absolute -end-2 -top-1.5 min-w-4 rounded-full bg-destructive px-1 text-center text-[10px] leading-4 text-white font-latin">
                    {unread > 99 ? '99+' : unread}
                  </span>
                )}
              </span>
              <span className="truncate">{t(item.label)}</span>
            </NavLink>
          ))}
          <button
            type="button"
            className="flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground"
            onClick={() => setMoreOpen(true)}
          >
            <span className="relative">
              <Menu className="size-5" />
              {moreAttention && <AttentionDot label={t('nav.moreAttention')} className="ring-chrome" />}
            </span>
            <span>{t('nav.more')}</span>
          </button>
        </div>
      </nav>

      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent side="bottom" className="pb-safe max-h-[80dvh] rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>{t('nav.more')}</SheetTitle>
          </SheetHeader>
          <div className="min-h-0 space-y-4 overflow-y-auto px-4 pb-4" data-testid="more-menu">
            {more.top.length > 0 && <ul className="grid grid-cols-3 gap-2">{more.top.map(tile)}</ul>}
            {more.sections.map(({ group, items: groupItems }) => (
              <section key={group.key} aria-labelledby={`more-${group.key}`} data-testid={`more-group-${group.key}`}>
                <h3 id={`more-${group.key}`} className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  <group.icon className="size-4" aria-hidden />
                  {t(group.label)}
                </h3>
                <ul className="grid grid-cols-3 gap-2">{groupItems.map(tile)}</ul>
              </section>
            ))}
          <ul className="grid grid-cols-3 gap-2 border-t pt-4">
            {more.bottom.map(tile)}
            <li>
              <button
                type="button"
                onClick={() => void logout()}
                className="flex w-full flex-col items-center gap-1.5 rounded-xl border p-3 text-xs text-destructive"
              >
                <LogOut className="size-5" />
                {t('common.signOut')}
              </button>
            </li>
          </ul>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

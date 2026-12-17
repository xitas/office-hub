import { Building, ChevronDown, ChevronsLeft } from 'lucide-react'
import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useMe } from '@/lib/auth'
import { useOrgSettings } from '@/lib/format'
import { groupOfPath, navMenu, visibleNavItems, type NavGroupKey, type NavItem, type NavSection } from '@/lib/modules'
import { badgeLabel, useNavBadges } from '@/lib/navBadges'
import { cn } from '@/lib/utils'
import { AttentionDot, CountBadge } from './NavBadge'

const STORAGE_KEY = 'crm.sidebar.collapsed'

function readCollapsed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

type OpenGroups = Partial<Record<NavGroupKey, boolean>>

/** Which groups are open, remembered per person in this browser. The group holding the current page opens
 * by itself when you arrive there (closing it afterwards sticks until you go to another group). */
function useOpenGroups(userId: number, activeGroup: NavGroupKey | null) {
  const key = `crm.nav.groups.${userId}`
  const [open, setOpen] = useState<OpenGroups>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? '{}') as OpenGroups
    } catch {
      return {}
    }
  })
  const [seen, setSeen] = useState<NavGroupKey | null>(null)
  if (activeGroup !== seen) {
    setSeen(activeGroup)
    if (activeGroup && !open[activeGroup]) setOpen({ ...open, [activeGroup]: true })
  }
  const toggle = (group: NavGroupKey) => {
    const next = { ...open, [group]: !open[group] }
    setOpen(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* private mode: remembered for this visit only */
    }
  }
  return { isOpen: (group: NavGroupKey) => !!open[group], toggle }
}

export function Sidebar() {
  const { t } = useTranslation()
  const me = useMe()
  const { pathname } = useLocation()
  const { data: org } = useOrgSettings()
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const items = visibleNavItems(me.permissions)
  const menu = navMenu(items)
  const activeGroup = groupOfPath(pathname, items)
  const groups = useOpenGroups(me.id, activeGroup)
  const count = useNavBadges()

  const toggle = () => {
    setCollapsed((c) => {
      try {
        localStorage.setItem(STORAGE_KEY, c ? '0' : '1')
      } catch {
        /* ignore */
      }
      return !c
    })
  }

  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-dvh shrink-0 flex-col border-e bg-sidebar text-sidebar-foreground transition-[width] duration-200 md:flex',
        collapsed ? 'w-16' : 'w-60',
      )}
    >
      <div className={cn('flex h-14 items-center gap-2 border-b px-4', collapsed && 'justify-center px-0')}>
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Building className="size-4" />
        </div>
        {!collapsed && <span className="truncate font-semibold">{org?.org_name || t('app.name')}</span>}
      </div>

      <nav aria-label={t('nav.menu')} className="flex-1 space-y-1 overflow-y-auto p-2" data-testid="sidebar-nav">
        <ItemList items={menu.top} collapsed={collapsed} count={count} />
        {menu.sections.map((section) =>
          collapsed ? (
            <GroupFlyout key={section.group.key} section={section} active={activeGroup === section.group.key} count={count} />
          ) : (
            <Group
              key={section.group.key}
              section={section}
              open={groups.isOpen(section.group.key)}
              active={activeGroup === section.group.key}
              onToggle={() => groups.toggle(section.group.key)}
              count={count}
            />
          ),
        )}
        {menu.bottom.length > 0 && (
          <div className="border-t pt-1">
            <ItemList items={menu.bottom} collapsed={collapsed} count={count} />
          </div>
        )}
      </nav>

      <div className="border-t p-2">
        <Button
          variant="ghost"
          size="sm"
          className={cn('w-full justify-start gap-2 text-muted-foreground', collapsed && 'justify-center')}
          onClick={toggle}
          aria-label={collapsed ? t('nav.expand') : t('nav.collapse')}
        >
          <ChevronsLeft className={cn('size-4 transition-transform rtl:rotate-180', collapsed && 'rotate-180 rtl:rotate-0')} />
          {!collapsed && t('nav.collapse')}
        </Button>
      </div>
    </aside>
  )
}

type Count = (item: NavItem) => number

const rowClass = 'flex h-9 w-full items-center gap-3 rounded-md px-3 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'

/** An expanded group: a header button that opens and closes its list. Closed, the header shows the sum of its
 * items' badges, so nothing waiting is hidden. */
function Group({ section, open, active, onToggle, count }: {
  section: NavSection
  open: boolean
  active: boolean
  onToggle: () => void
  count: Count
}) {
  const { t } = useTranslation()
  const listId = useId()
  const { group, items } = section
  const total = items.reduce((sum, item) => sum + count(item), 0)
  return (
    <div data-testid={`nav-group-${group.key}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={onToggle}
        className={cn(rowClass, 'text-muted-foreground', active && !open && 'font-medium text-sidebar-primary')}
      >
        <group.icon className="size-4 shrink-0" aria-hidden />
        <span className="flex-1 truncate text-start text-xs font-medium tracking-wide uppercase">{t(group.label)}</span>
        {!open && <CountBadge count={total} label={t('nav.groupAttention', { count: total })} />}
        <ChevronDown className={cn('size-4 shrink-0 transition-transform', !open && '-rotate-90 rtl:rotate-90')} aria-hidden />
      </button>
      <ul id={listId} hidden={!open} className="mt-0.5 space-y-0.5 ps-3">
        {items.map((item) => (
          <li key={item.key}>
            <ItemLink item={item} count={count(item)} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Icons-only sidebar: each group is one icon that opens its items beside it (on hover, click or Enter). */
function GroupFlyout({ section, active, count }: { section: NavSection; active: boolean; count: Count }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const { group, items } = section
  const total = items.reduce((sum, item) => sum + count(item), 0)
  const label = t(group.label)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        openOnHover
        delay={150}
        data-testid={`nav-group-${group.key}`}
        aria-label={total > 0 ? `${label}, ${t('nav.groupAttention', { count: total })}` : label}
        className={cn(
          rowClass,
          'justify-center px-0',
          active && 'bg-sidebar-accent text-sidebar-primary',
          open && 'bg-sidebar-accent',
        )}
      >
        <span className="relative">
          <group.icon className="size-4 shrink-0" aria-hidden />
          {total > 0 && <AttentionDot />}
        </span>
      </PopoverTrigger>
      <PopoverContent side="inline-end" align="start" className="w-56 gap-1 p-1.5">
        <p className="px-2 pt-1 pb-0.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
        <ul className="space-y-0.5">
          {items.map((item) => (
            <li key={item.key}>
              <ItemLink item={item} count={count(item)} onNavigate={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

function ItemLink({ item, count, onNavigate, iconOnly = false }: {
  item: NavItem
  count: number
  onNavigate?: () => void
  iconOnly?: boolean
}) {
  const { t } = useTranslation()
  return (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      onClick={onNavigate}
      aria-label={iconOnly ? t(item.label) : undefined}
      className={({ isActive }) =>
        cn(rowClass, isActive && 'bg-sidebar-accent font-medium text-sidebar-primary', iconOnly && 'justify-center px-0')
      }
    >
      <span className="relative">
        <item.icon className="size-4 shrink-0" aria-hidden />
        {iconOnly && count > 0 && <AttentionDot label={badgeLabel(t, item, count)} />}
      </span>
      {!iconOnly && <span className="flex-1 truncate">{t(item.label)}</span>}
      {!iconOnly && <CountBadge count={count} label={badgeLabel(t, item, count)} />}
    </NavLink>
  )
}

/** Ungrouped items (Dashboard; Notifications and Settings), with a tooltip when only the icons show. */
function ItemList({ items, collapsed, count }: { items: NavItem[]; collapsed: boolean; count: Count }) {
  const { t } = useTranslation()
  return (
    <ul className="space-y-0.5">
      {items.map((item) => (
        <li key={item.key}>
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger render={<div />}>
                <ItemLink item={item} count={count(item)} iconOnly />
              </TooltipTrigger>
              <TooltipContent side="inline-end">{t(item.label)}</TooltipContent>
            </Tooltip>
          ) : (
            <ItemLink item={item} count={count(item)} />
          )}
        </li>
      ))}
    </ul>
  )
}

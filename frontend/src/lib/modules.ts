import {
  Activity,
  BarChart3,
  Bell,
  Briefcase,
  Building,
  Building2,
  DoorOpen,
  CalendarClock,
  CalendarDays,
  CheckSquare,
  FileText,
  ClipboardList,
  Handshake,
  LayoutDashboard,
  Megaphone,
  Hand,
  Map,
  MapPin,
  Navigation,
  Palmtree,
  Store,
  Target,
  Package,
  ReceiptText,
  UserCheck,
  MessagesSquare,
  ScrollText,
  Settings,
  SquareKanban,
  ShieldCheck,
  Users,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

/** The menu's groups, in menu order. A new module names one of these in its `group`. */
export const NAV_GROUPS = [
  { key: 'clients', icon: Handshake, label: 'nav.groups.clients' },
  { key: 'work', icon: Briefcase, label: 'nav.groups.work' },
  { key: 'team', icon: Users, label: 'nav.groups.team' },
  { key: 'office', icon: Building2, label: 'nav.groups.office' },
  { key: 'field', icon: Navigation, label: 'nav.groups.field' },
  { key: 'insights', icon: BarChart3, label: 'nav.groups.insights' },
  { key: 'admin', icon: ShieldCheck, label: 'nav.groups.admin' },
] as const satisfies readonly { key: string; icon: LucideIcon; label: string }[]

export type NavGroupKey = (typeof NAV_GROUPS)[number]['key']
export type NavGroup = (typeof NAV_GROUPS)[number]

/** What a badge on the item counts: unread chat, or requests of that kind waiting for my decision
 * (the kinds of `/dashboard/attention/`). */
export type NavBadge = 'chat' | 'leave' | 'booking' | 'expense' | 'purchase' | 'visit'

export interface NavItem {
  key: string
  path: string
  icon: LucideIcon
  /** i18n key */
  label: string
  /** "module.action" from the backend permission matrix */
  permission?: string
  /** Hidden until the module's phase ships. Flip to true as each phase lands. */
  enabled: boolean
  /** Shown in the mobile bottom bar (max 4, in this list's order; the rest go under "More"). */
  mobilePrimary?: boolean
  /** The menu group; 'top' and 'bottom' are ungrouped (Dashboard first; personal pages last). */
  group: NavGroupKey | 'top' | 'bottom'
  badge?: NavBadge
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', path: '/', icon: LayoutDashboard, label: 'nav.dashboard', permission: 'dashboard.view', enabled: true, mobilePrimary: true, group: 'top' },
  // Clients
  { key: 'contacts', path: '/contacts', icon: UsersRound, label: 'nav.contacts', permission: 'contacts.view', enabled: true, mobilePrimary: true, group: 'clients' },
  { key: 'companies', path: '/companies', icon: Building, label: 'nav.companies', permission: 'contacts.view', enabled: true, group: 'clients' },
  { key: 'pipeline', path: '/pipeline', icon: SquareKanban, label: 'nav.pipeline', permission: 'contacts.view', enabled: true, group: 'clients' },
  { key: 'log', path: '/log', icon: ScrollText, label: 'nav.log', permission: 'contacts.view', enabled: true, group: 'clients' },
  { key: 'templates', path: '/templates', icon: FileText, label: 'nav.templates', permission: 'templates.view', enabled: true, group: 'clients' },
  // Work
  { key: 'tasks', path: '/tasks', icon: CheckSquare, label: 'nav.tasks', permission: 'tasks.view', enabled: true, mobilePrimary: true, group: 'work' },
  { key: 'calendar', path: '/calendar', icon: CalendarDays, label: 'nav.calendar', permission: 'calendar.view', enabled: true, group: 'work' },
  { key: 'planning', path: '/planning', icon: Target, label: 'nav.planning', permission: 'planning.view', enabled: true, group: 'work' },
  // Team
  { key: 'chat', path: '/chat', icon: MessagesSquare, label: 'nav.chat', permission: 'chat.view', enabled: true, mobilePrimary: true, group: 'team', badge: 'chat' },
  { key: 'announcements', path: '/announcements', icon: Megaphone, label: 'nav.announcements', permission: 'announcements.view', enabled: true, group: 'team' },
  { key: 'team', path: '/team', icon: Users, label: 'nav.team', permission: 'users.view', enabled: true, mobilePrimary: true, group: 'team' },
  { key: 'attendance', path: '/attendance', icon: UserCheck, label: 'nav.attendance', permission: 'attendance.view', enabled: true, group: 'team' },
  { key: 'leave', path: '/leave', icon: Palmtree, label: 'nav.leave', permission: 'leave.view', enabled: true, group: 'team', badge: 'leave' },
  // Office
  { key: 'bookings', path: '/bookings', icon: CalendarClock, label: 'nav.bookings', permission: 'bookings.view', enabled: true, group: 'office', badge: 'booking' },
  { key: 'resources', path: '/resources', icon: DoorOpen, label: 'nav.resources', permission: 'resources.view', enabled: true, group: 'office' },
  { key: 'supplies', path: '/supplies', icon: Package, label: 'nav.supplies', permission: 'inventory.view', enabled: true, group: 'office', badge: 'purchase' },
  { key: 'expenses', path: '/expenses', icon: ReceiptText, label: 'nav.expenses', permission: 'expenses.view', enabled: true, group: 'office', badge: 'expense' },
  // Field
  { key: 'visits', path: '/visits', icon: MapPin, label: 'nav.visits', permission: 'visits.view', enabled: true, group: 'field', badge: 'visit' },
  { key: 'map', path: '/map', icon: Map, label: 'nav.map', permission: 'visits.view_map', enabled: true, group: 'field' },
  { key: 'errands', path: '/errands', icon: Hand, label: 'nav.errands', permission: 'errands.view', enabled: true, group: 'field' },
  { key: 'vendors', path: '/vendors', icon: Store, label: 'nav.vendors', permission: 'vendors.view', enabled: true, group: 'field' },
  // Insights
  { key: 'reports', path: '/reports', icon: BarChart3, label: 'nav.reports', permission: 'reports.view', enabled: true, group: 'insights' },
  // Admin (every page needs an admin-only permission, so only admins see the group)
  { key: 'users', path: '/admin/users', icon: Users, label: 'nav.users', permission: 'users.create', enabled: true, group: 'admin' },
  { key: 'departments', path: '/admin/departments', icon: Building2, label: 'nav.departments', permission: 'departments.create', enabled: true, group: 'admin' },
  { key: 'organization', path: '/admin/organization', icon: ShieldCheck, label: 'nav.organization', permission: 'settings.edit', enabled: true, group: 'admin' },
  { key: 'system', path: '/admin/system', icon: Activity, label: 'nav.system', permission: 'settings.edit', enabled: true, group: 'admin' },
  { key: 'audit', path: '/admin/audit-log', icon: ClipboardList, label: 'nav.auditLog', permission: 'audit.view', enabled: true, group: 'admin' },
  // Personal pages, after the groups (also in the header: the bell and the user menu)
  { key: 'notifications', path: '/notifications', icon: Bell, label: 'nav.notifications', enabled: true, mobilePrimary: true, group: 'bottom' },
  { key: 'settings', path: '/settings', icon: Settings, label: 'nav.settings', enabled: true, group: 'bottom' },
]

export function visibleNavItems(permissions: string[]) {
  return NAV_ITEMS.filter((item) => item.enabled && (!item.permission || permissions.includes(item.permission)))
}

export interface NavSection {
  group: NavGroup
  items: NavItem[]
}

/** The menu for these permissions: ungrouped items first and last, and the groups in between, leaving out
 * items the person may not open and groups with nothing left in them. */
export function navMenu(items: NavItem[]) {
  return {
    top: items.filter((i) => i.group === 'top'),
    sections: NAV_GROUPS.map((group) => ({ group, items: items.filter((i) => i.group === group.key) })).filter(
      (s) => s.items.length > 0,
    ) as NavSection[],
    bottom: items.filter((i) => i.group === 'bottom'),
  }
}

/** The group holding the page at this path (the longest matching item path), if any. */
export function groupOfPath(pathname: string, items: NavItem[] = NAV_ITEMS): NavGroupKey | null {
  let best: NavItem | null = null
  for (const item of items) {
    if (item.path === '/') continue
    if ((pathname === item.path || pathname.startsWith(`${item.path}/`)) && (!best || item.path.length > best.path.length)) best = item
  }
  return best && best.group !== 'top' && best.group !== 'bottom' ? best.group : null
}

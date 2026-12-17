/**
 * The menu each role sees: groups, their items, and the phone's bottom bar.  npm test
 *
 * Role permissions are the ones the menu checks, as the backend matrix (backend/apps/core/permissions.py) gives
 * them; the visual review checks the same groups against real sign-ins.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { groupOfPath, navMenu, NAV_GROUPS, NAV_ITEMS, visibleNavItems } from '../src/lib/modules.ts'

const EVERYONE = [
  'dashboard.view', 'contacts.view', 'templates.view', 'tasks.view', 'calendar.view', 'planning.view', 'chat.view',
  'announcements.view', 'users.view', 'attendance.view', 'leave.view', 'bookings.view', 'resources.view', 'inventory.view',
  'expenses.view', 'visits.view', 'errands.view', 'vendors.view',
]
const MANAGEMENT = [...EVERYONE, 'reports.view', 'visits.view_map']
const ROLES = {
  staff: EVERYONE,
  manager: MANAGEMENT,
  admin: [...MANAGEMENT, 'users.create', 'departments.create', 'settings.edit', 'audit.view'],
}

const COMMON = {
  clients: ['contacts', 'companies', 'pipeline', 'log', 'templates'],
  work: ['tasks', 'calendar', 'planning'],
  team: ['chat', 'announcements', 'team', 'attendance', 'leave'],
  office: ['bookings', 'resources', 'supplies', 'expenses'],
}
const EXPECTED = {
  staff: { ...COMMON, field: ['visits', 'errands', 'vendors'] },
  manager: { ...COMMON, field: ['visits', 'map', 'errands', 'vendors'], insights: ['reports'] },
  admin: {
    ...COMMON,
    field: ['visits', 'map', 'errands', 'vendors'],
    insights: ['reports'],
    admin: ['users', 'departments', 'organization', 'system', 'audit'],
  },
}

for (const [role, permissions] of Object.entries(ROLES)) {
  test(`${role} sees the right groups and items`, () => {
    const menu = navMenu(visibleNavItems(permissions))
    assert.deepEqual(menu.top.map((i) => i.key), ['dashboard'])
    assert.deepEqual(
      Object.fromEntries(menu.sections.map((s) => [s.group.key, s.items.map((i) => i.key)])),
      EXPECTED[role as keyof typeof EXPECTED],
    )
    assert.deepEqual(menu.bottom.map((i) => i.key), ['notifications', 'settings'])
  })

  test(`${role}: the phone's bottom bar is unchanged`, () => {
    const primary = visibleNavItems(permissions).filter((i) => i.mobilePrimary).slice(0, 4)
    assert.deepEqual(primary.map((i) => i.key), ['dashboard', 'contacts', 'tasks', 'chat'])
  })
}

test('groups with nothing visible are hidden', () => {
  assert.deepEqual(navMenu(visibleNavItems(['dashboard.view', 'reports.view'])).sections.map((s) => s.group.key), ['insights'])
  assert.deepEqual(navMenu(visibleNavItems([])).sections, [])
})

test('every item names a known group, and every group has items', () => {
  const groups = new Set<string>([...NAV_GROUPS.map((g) => g.key), 'top', 'bottom'])
  for (const item of NAV_ITEMS) assert.ok(groups.has(item.group), `${item.key}: unknown group ${item.group}`)
  for (const group of NAV_GROUPS) assert.ok(NAV_ITEMS.some((i) => i.group === group.key), `${group.key} is empty`)
})

test('the group of the current page (it opens by itself)', () => {
  assert.equal(groupOfPath('/contacts'), 'clients')
  assert.equal(groupOfPath('/contacts/12'), 'clients')
  assert.equal(groupOfPath('/bookings/mine'), 'office')
  assert.equal(groupOfPath('/admin/audit-log'), 'admin')
  assert.equal(groupOfPath('/'), null)
  assert.equal(groupOfPath('/settings/profile'), null)
  assert.equal(groupOfPath('/tasksx'), null)
})

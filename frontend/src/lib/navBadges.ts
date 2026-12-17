import { useQuery } from '@tanstack/react-query'
import type { TFunction } from 'i18next'
import { api } from './api'
import { useChatUnread } from './chat'
import type { NavBadge, NavItem } from './modules'

/** Under ['dashboard'], so every live notification (new requests notify whoever decides them) refreshes it;
 * App's MutationCache also refreshes it after any change made here (approving, cancelling…). */
export const ATTENTION_KEY = ['dashboard', 'attention'] as const

/** The spoken text for an item's badge ("3 unread messages", "2 waiting for your decision"). */
export function badgeLabel(t: TFunction, item: NavItem, count: number) {
  return item.badge === 'chat' ? t('chat.unreadCount', { count }) : t('nav.waitingCount', { count })
}

interface Attention {
  approvals: Partial<Record<Exclude<NavBadge, 'chat'>, number>>
}

/** The count for each menu badge: unread chat messages, or requests of that kind waiting for my decision. */
export function useNavBadges() {
  const chat = useChatUnread()
  const { data } = useQuery({
    queryKey: ATTENTION_KEY,
    queryFn: async () => (await api.get<Attention>('/dashboard/attention/')).data,
    staleTime: 30_000,
    refetchInterval: 120_000, // covers anything decided elsewhere without a notification here
  })
  return (item: NavItem) => {
    if (!item.badge) return 0
    if (item.badge === 'chat') return chat
    return data?.approvals[item.badge] ?? 0
  }
}

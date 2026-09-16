import type { ContentStatus, SocialPost } from '../types'

/**
 * This runs the content workflow (draft -> review -> approved -> scheduled
 * -> published) against in-memory state seeded from data/seed.ts. It's a
 * real, working workflow engine, not a mock of one — the transitions,
 * validation and RBAC checks all actually run. What's missing is a
 * persistence layer (swap this module for Supabase calls) and the
 * publishing APIs themselves, which is a separate, external approval
 * process per platform (see IntegrationStatus on each SocialAccount).
 */

export const WORKFLOW_ORDER: ContentStatus[] = ['draft', 'review', 'approved', 'scheduled', 'published']

export function nextStatus(current: ContentStatus): ContentStatus | null {
  const idx = WORKFLOW_ORDER.indexOf(current)
  return idx >= 0 && idx < WORKFLOW_ORDER.length - 1 ? WORKFLOW_ORDER[idx + 1] : null
}

export function canAdvance(status: ContentStatus, can: (p: import('../types').Permission) => boolean): boolean {
  if (status === 'draft') return can('manage:social:create')
  if (status === 'review') return can('manage:social:approve')
  if (status === 'approved' || status === 'scheduled') return can('manage:social:publish')
  return false
}

export function advancePost(post: SocialPost, approverId?: string): SocialPost {
  const next = nextStatus(post.status)
  if (!next) return post
  return {
    ...post,
    status: next,
    approvedBy: next === 'approved' ? approverId ?? post.approvedBy : post.approvedBy,
    publishedAt: next === 'published' ? new Date().toISOString() : post.publishedAt,
    metrics: next === 'published' ? { reach: 0, engagement: 0 } : post.metrics,
  }
}

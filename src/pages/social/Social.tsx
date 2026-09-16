import { useState } from 'react'
import { Plus, ExternalLink } from 'lucide-react'
import clsx from 'clsx'
import { Badge } from '../../components/Badge'
import { StatCard } from '../../components/StatCard'
import { useAuth } from '../../contexts/AuthContext'
import { socialAccounts, socialPosts as seedPosts, users } from '../../data/seed'
import { advancePost, canAdvance, nextStatus } from '../../services/socialService'
import type { ContentStatus, IntegrationStatus, SocialPost } from '../../types'

const TABS = ['Overview', 'Platforms', 'Content', 'Analytics'] as const

const platformIcon: Record<string, string> = { facebook: 'f', instagram: 'ig', tiktok: 'tt', whatsapp: 'wa' }

const integrationTone: Record<IntegrationStatus, 'ok' | 'warn' | 'bad' | 'neutral'> = {
  connected: 'ok',
  pending: 'warn',
  not_connected: 'bad',
  api_required: 'warn',
  manual_publishing: 'neutral',
}

const integrationLabel: Record<IntegrationStatus, string> = {
  connected: 'Connected',
  pending: 'Pending',
  not_connected: 'Not connected',
  api_required: 'API required',
  manual_publishing: 'Manual publishing',
}

const statusTone: Record<ContentStatus, 'neutral' | 'info' | 'warn' | 'ok'> = {
  draft: 'neutral',
  review: 'warn',
  approved: 'info',
  scheduled: 'info',
  published: 'ok',
}

export function Social() {
  const { user, can } = useAuth()
  const [tab, setTab] = useState<typeof TABS[number]>('Overview')
  const [posts, setPosts] = useState<SocialPost[]>(seedPosts)

  function handleAdvance(post: SocialPost) {
    setPosts((prev) => prev.map((p) => (p.id === post.id ? advancePost(p, user?.id) : p)))
  }

  function handleNewDraft() {
    const draft: SocialPost = {
      id: `sp-${Date.now()}`,
      caption: 'New draft — click to edit the caption',
      platforms: ['facebook'],
      status: 'draft',
      createdBy: user?.id ?? 'unknown',
      approvedBy: null,
      publishedAt: null,
      scheduledFor: null,
      campaignTag: null,
      metrics: null,
    }
    setPosts((prev) => [draft, ...prev])
  }

  const published = posts.filter((p) => p.status === 'published')
  const totalReach = published.reduce((s, p) => s + (p.metrics?.reach ?? 0), 0)
  const totalEngagement = published.reduce((s, p) => s + (p.metrics?.engagement ?? 0), 0)

  return (
    <div className="space-y-6">
      <div className="flex gap-1 border-b border-[var(--border)]">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              'px-3.5 py-2 text-sm font-medium border-b-2 -mb-px',
              tab === t ? 'border-[var(--cyan)] text-[var(--text)]' : 'border-transparent text-[var(--text-dim)] hover:text-[var(--text)]'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard label="Followers, all channels" value={socialAccounts.reduce((s, a) => s + a.followers, 0).toLocaleString()} />
            <StatCard label="Posts in workflow" value={posts.filter((p) => p.status !== 'published').length} />
            <StatCard label="Published, all time (demo)" value={published.length} />
            <StatCard label="Total reach (demo)" value={totalReach.toLocaleString()} />
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
            <h3 className="mb-3 text-sm font-semibold">Official contact details</h3>
            <div className="grid gap-2 text-sm md:grid-cols-2">
              <div className="flex justify-between border-b border-[var(--border-soft)] py-1.5"><span className="text-[var(--text-dim)]">Phone</span><span className="font-mono-ui">058 713 0551</span></div>
              <div className="flex justify-between border-b border-[var(--border-soft)] py-1.5"><span className="text-[var(--text-dim)]">Email</span><span className="font-mono-ui">tfsqqsales@tfs.co.za</span></div>
            </div>
          </div>
        </div>
      )}

      {tab === 'Platforms' && (
        <div className="grid gap-4 md:grid-cols-2">
          {socialAccounts.map((a) => (
            <div key={a.platform} className="flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--panel-alt)] text-sm font-semibold">
                {platformIcon[a.platform]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{a.label}</span>
                  <a href={a.url} target="_blank" rel="noreferrer" className="text-[var(--text-faint)] hover:text-[var(--cyan)]">
                    <ExternalLink size={12} />
                  </a>
                </div>
                <div className="text-xs text-[var(--text-dim)] font-mono-ui">{a.followers.toLocaleString()} followers</div>
              </div>
              <Badge tone={integrationTone[a.integrationStatus]}>{integrationLabel[a.integrationStatus]}</Badge>
            </div>
          ))}
          <p className="md:col-span-2 text-xs text-[var(--text-dim)]">
            "API required" means the platform's own app-review process needs to be completed before this app can publish directly.
            Until then, content is prepared and approved here and published manually by whoever holds that platform's login.
          </p>
        </div>
      )}

      {tab === 'Content' && (
        <div className="space-y-4">
          {can('manage:social:create') && (
            <button
              onClick={handleNewDraft}
              className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cyan)] px-3.5 py-2 text-sm font-semibold text-[#04141C]"
            >
              <Plus size={14} /> New draft
            </button>
          )}
          <div className="space-y-3">
            {posts.map((post) => {
              const next = nextStatus(post.status)
              const allowed = canAdvance(post.status, can)
              const creator = users.find((u) => u.id === post.createdBy)
              return (
                <div key={post.id} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm">{post.caption}</p>
                      <div className="mt-2 flex items-center gap-2 flex-wrap">
                        <Badge tone={statusTone[post.status]}>{post.status}</Badge>
                        {post.platforms.map((p) => (
                          <span key={p} className="text-xs text-[var(--text-dim)]">{platformIcon[p]}</span>
                        ))}
                        {creator && <span className="text-xs text-[var(--text-faint)]">by {creator.name}</span>}
                      </div>
                    </div>
                    {next && (
                      <button
                        onClick={() => handleAdvance(post)}
                        disabled={!allowed}
                        title={!allowed ? "You don't have permission to move this to the next stage" : undefined}
                        className="shrink-0 rounded-[var(--radius-sm)] border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:border-[var(--cyan)] disabled:opacity-40 disabled:hover:border-[var(--border)]"
                      >
                        {post.status === 'draft' && 'Submit for review'}
                        {post.status === 'review' && 'Approve'}
                        {post.status === 'approved' && 'Schedule'}
                        {post.status === 'scheduled' && 'Publish'}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {tab === 'Analytics' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <StatCard label="Published posts (demo)" value={published.length} />
            <StatCard label="Total reach (demo)" value={totalReach.toLocaleString()} />
            <StatCard label="Total engagement (demo)" value={totalEngagement.toLocaleString()} />
          </div>
          {published.length === 0 ? (
            <p className="text-sm text-[var(--text-dim)]">Nothing published yet in this session.</p>
          ) : (
            <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
                    <th className="px-3 py-2">Post</th>
                    <th className="px-3 py-2">Reach</th>
                    <th className="px-3 py-2">Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {published.map((p) => (
                    <tr key={p.id} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                      <td className="px-3 py-2.5 max-w-sm truncate">{p.caption}</td>
                      <td className="px-3 py-2.5 font-mono-ui">{p.metrics?.reach.toLocaleString()}</td>
                      <td className="px-3 py-2.5 font-mono-ui">{p.metrics?.engagement.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

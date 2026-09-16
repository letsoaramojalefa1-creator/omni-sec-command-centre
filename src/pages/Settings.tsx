import { useState } from 'react'
import { Badge } from '../components/Badge'
import { getGoPhishSettings, saveGoPhishSettings, testGoPhishConnection } from '../services/gophishService'
import { isMockAuth } from '../services/authService'
import { socialAccounts } from '../data/seed'

export function Settings() {
  const [gophish, setGophish] = useState(getGoPhishSettings())
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null)
  const [testing, setTesting] = useState(false)

  async function handleTest() {
    saveGoPhishSettings(gophish)
    setTesting(true)
    setTestResult(await testGoPhishConnection())
    setTesting(false)
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Authentication backend</h3>
          <Badge tone={isMockAuth ? 'warn' : 'ok'}>{isMockAuth ? 'Demo / mock' : 'Supabase'}</Badge>
        </div>
        <p className="text-sm text-[var(--text-dim)]">
          Currently running on demo accounts stored in this app's seed data. To switch to real accounts, create a
          Supabase project, run <code className="font-mono-ui text-xs">supabase/schema.sql</code> against it, then set{' '}
          <code className="font-mono-ui text-xs">VITE_SUPABASE_URL</code>, <code className="font-mono-ui text-xs">VITE_SUPABASE_ANON_KEY</code> and{' '}
          <code className="font-mono-ui text-xs">VITE_AUTH_PROVIDER=supabase</code> in your <code className="font-mono-ui text-xs">.env</code> file. See the README for the full walkthrough.
        </p>
      </section>

      <section className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
        <h3 className="mb-1 text-sm font-semibold">GoPhish integration</h3>
        <p className="mb-4 text-xs text-[var(--text-dim)]">
          Connects to a self-hosted GoPhish instance. Nothing here is committed to the repository — values are
          stored only in this browser. For production use, route this through a server-side proxy instead of
          calling GoPhish directly from the browser, so the API token is never exposed client-side.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-[var(--text-dim)]">GoPhish API URL</label>
            <input
              value={gophish.apiUrl}
              onChange={(e) => setGophish((g) => ({ ...g, apiUrl: e.target.value }))}
              placeholder="https://your-gophish-instance:3333"
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-1.5 text-sm font-mono-ui"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-dim)]">API token</label>
            <input
              type="password"
              value={gophish.apiToken}
              onChange={(e) => setGophish((g) => ({ ...g, apiToken: e.target.value }))}
              placeholder="Paste your GoPhish API key"
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-1.5 text-sm font-mono-ui"
            />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button onClick={handleTest} disabled={testing} className="rounded-[var(--radius-sm)] border border-[var(--border)] px-3.5 py-1.5 text-sm hover:border-[var(--cyan)] disabled:opacity-60">
            {testing ? 'Testing...' : 'Save & test connection'}
          </button>
          {testResult && (
            <span className={`text-xs ${testResult.ok ? 'text-[var(--green)]' : 'text-[var(--red)]'}`}>{testResult.message}</span>
          )}
        </div>
      </section>

      <section className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
        <h3 className="mb-3 text-sm font-semibold">Social platform integrations</h3>
        <div className="space-y-2">
          {socialAccounts.map((a) => (
            <div key={a.platform} className="flex items-center justify-between border-b border-[var(--border-soft)] py-2 last:border-none">
              <span className="text-sm">{a.label}</span>
              <Badge tone={a.integrationStatus === 'connected' ? 'ok' : a.integrationStatus === 'not_connected' ? 'bad' : 'warn'}>
                {a.integrationStatus.replace('_', ' ')}
              </Badge>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-[var(--text-dim)]">
          Facebook and Instagram publishing requires Meta app review before this app can post on the business's
          behalf; TikTok's Content Posting API has a similar approval process. Until approved, use the Content tab
          to prepare and approve posts, then publish manually with the platform's own login.
        </p>
      </section>
    </div>
  )
}

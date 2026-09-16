/**
 * GoPhish integration.
 *
 * GoPhish is self-hosted, so there's no public endpoint to call until you
 * stand up your own instance and generate an API key from its admin panel.
 * Settings are read from localStorage (set on the Settings page) rather
 * than baked into the build, so nothing here is a committed secret.
 *
 * Important security note: calling GoPhish's API directly from the browser
 * means the API key would be visible in the network tab to anyone with
 * access to that browser session. For a real deployment, put a small
 * server-side proxy (a Supabase Edge Function works well) between this
 * app and GoPhish, and keep the API key there instead. This client is
 * written so swapping the base URL to that proxy is a one-line change.
 */

const SETTINGS_KEY = 'omnisec.gophish.settings'

export interface GoPhishSettings {
  apiUrl: string
  apiToken: string
}

export function getGoPhishSettings(): GoPhishSettings {
  const raw = localStorage.getItem(SETTINGS_KEY)
  return raw ? JSON.parse(raw) : { apiUrl: '', apiToken: '' }
}

export function saveGoPhishSettings(settings: GoPhishSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

export async function testGoPhishConnection(): Promise<{ ok: boolean; message: string }> {
  const { apiUrl, apiToken } = getGoPhishSettings()
  if (!apiUrl || !apiToken) {
    return { ok: false, message: 'No GoPhish API URL or token configured yet.' }
  }
  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/campaigns/summary`, {
      headers: { Authorization: `Bearer ${apiToken}` },
    })
    if (!res.ok) {
      return { ok: false, message: `GoPhish responded with HTTP ${res.status}.` }
    }
    return { ok: true, message: 'Connected successfully.' }
  } catch {
    return {
      ok: false,
      message: 'Could not reach that GoPhish URL from this browser. Check the address, that the instance is running, and CORS settings.',
    }
  }
}

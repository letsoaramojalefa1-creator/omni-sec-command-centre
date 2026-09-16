# OmniSec Command Center

A unified internal platform for TFSGROUPFS covering cybersecurity, security
awareness, phishing simulation, employee and cashier performance, department
reporting, and social media management, all behind a single role-based
sign-in.

This is a real, running application — not a static mock-up. It builds
cleanly, type-checks cleanly, and every module you can click through
actually works against a seeded demo dataset. Two categories of feature
need something only you can provide before they go fully live: a real
backend (Supabase) and a couple of external integrations (GoPhish, social
platform APIs). Both are explained below, with exactly what to do.

## What's real vs. what's demo data

Being upfront about this matters more than it sounds like it should:

- **Real and fully working right now:** the whole interface, RBAC
  (enforced at the routing layer, not just hidden menu items), the social
  media content workflow (draft → review → approve → schedule → publish),
  user management (create, edit, disable, assign roles), the content
  calendar, PDF report generation, the theme toggle, and the GoPhish
  connection tester (it makes a real network request).
- **Demo data until you connect a backend:** everyone's performance
  figures, attendance, phishing campaign results, alerts, audit logs,
  system health and backup status. All of it is clearly seeded in
  `src/data/seed.ts` and is there so the app looks and feels complete while
  you decide how to wire in the real thing.
- **Needs an account only you can create:** a Supabase project (for real
  authentication and a real database), a GoPhish instance (for real
  phishing simulations), and approval from Meta and TikTok (for direct
  social publishing). Nothing about these is faked — the app is built so
  connecting each one is a configuration change, not a rewrite.

## Technology stack

- React 19 + TypeScript, built with Vite
- Tailwind CSS v4
- React Router for routing and route-level RBAC guards
- Recharts for charts, Lucide for icons
- jsPDF + jspdf-autotable for real client-side PDF report export
- Supabase (`@supabase/supabase-js`) as the intended production backend —
  installed and wired up, inactive until configured

## Project structure

```
src/
  components/   Shared UI: Sidebar, Topbar, DataTable, Badge, guards, states
  contexts/     AuthContext, ThemeContext
  data/         seed.ts — the demo dataset every page reads from
  layouts/      AppLayout — sidebar + topbar shell wrapping every page
  pages/        One file per module (Command Center, Security, Social, etc.)
  services/     rbac.ts, authService.ts, gophishService.ts, socialService.ts,
                reportService.ts — the logic layer between pages and data
  types/        Shared TypeScript types for the whole domain model
supabase/
  schema.sql    Tables + Row Level Security policies, ready to run
.env.example    Every environment variable the app reads, documented
```

The pages never talk to `seed.ts` or an external API directly except
through a service — that's deliberate, so swapping demo data for Supabase
later means editing `services/`, not every page.

## Running it locally

```bash
npm install
npm run dev
```

Open the printed local URL. On the login screen, demo mode is on by
default, so you can click any of the listed demo accounts to sign in as
that role immediately, no password needed.

```bash
npm run build     # production build (runs the TypeScript check first)
npm run lint      # oxlint
npm run preview   # serve the production build locally
```

## Authentication and roles

Eight roles are implemented, each with a fixed set of permissions defined
in one place, `src/services/rbac.ts`:

| Role | Sees |
|---|---|
| Admin | Everything, company-wide |
| Security Admin | Security, awareness, phishing, alerts, audit logs, system health, backups |
| Manager | Their own department's employees, cashiers, reports and calendar |
| Marketing Lead | Social media: create, approve, publish, settings |
| Content Creator | Social media: create and edit drafts only |
| Publisher | Social media: publish approved/scheduled content only |
| Cashier | Their own performance, timestamps, calendar, training |
| User | Their own performance, calendar, awareness training |

Every permission check happens twice on purpose: once in the sidebar (so
people aren't shown links to places they can't go) and once again in a
route guard around the page itself (`RequirePermission`), so typing a URL
directly doesn't bypass anything. Neither check trusts the other.

**Demo mode** (`VITE_AUTH_PROVIDER=mock`, the default) accepts any
password for any seeded account, purely so you can explore every role
without setting anything up. It is not secure and isn't meant to be —
switch to Supabase before anyone outside your own testing uses this.

### Switching to real authentication (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run `supabase/schema.sql`. It creates every table
   the app expects and a starting set of Row Level Security policies that
   mirror `rbac.ts`.
3. In Supabase Auth, create your first user (or sign up through the app
   once Supabase is wired in), then insert a matching row into `profiles`
   with `role = 'ADMIN'` — there's a commented example at the bottom of
   `schema.sql`.
4. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` from your project's Settings → API page.
5. Set `VITE_AUTH_PROVIDER=supabase`.
6. Restart the dev server.

The anon key is safe to expose in client code by design — Supabase's Row
Level Security is what actually protects the data behind it. Read through
the policies in `schema.sql` before trusting them with real data; they're
a solid starting point, not a substitute for your own review.

## Phishing simulation (GoPhish)

GoPhish is self-hosted, so there's no shared endpoint to point this at —
you'll need your own instance. Once it's running:

1. Generate an API key from the GoPhish admin panel.
2. In the app, go to **Settings → GoPhish integration**, paste in the API
   URL and key, and click **Save & test connection**. It makes a real
   request to confirm it can reach your instance.

**Security note:** as built, that API key is stored in your browser's
`localStorage` and the request goes straight from the browser to GoPhish.
That's fine for local testing, but it means the token is visible in the
browser's network tab to anyone with access to that session. Before real
use, put a small server-side proxy (a Supabase Edge Function is a natural
fit here) between this app and GoPhish, and move the token there instead.
`src/services/gophishService.ts` is written so redirecting its one fetch
call at a proxy URL instead of GoPhish directly is a small, contained
change.

## Social media integration

The Social Media module is fully functional as a workflow tool right now:
drafting, review, approval and scheduling all work and are permission-gated
by role. What it cannot do yet is publish directly to Facebook, Instagram
or TikTok, because that requires each platform's own app-review process:

- **Facebook & Instagram:** via Meta's Graph API, which requires a
  registered Meta app and Business Verification before it can post on a
  Page's behalf.
- **TikTok:** via the Content Posting API, which has a similar developer
  approval process.

Every account on the Platforms tab shows its real integration status
honestly (`Connected`, `Pending`, `API required`, or `Manual publishing`
for the WhatsApp Channel, which is broadcast-only). Until those approvals
come through, the intended flow is: prepare and approve content here, then
whoever holds that platform's login publishes it manually. That is a
genuine limitation of the platforms, not of this app.

The organisation's channels are wired in as real data, not placeholders:
Facebook, Instagram, TikTok and the WhatsApp Channel, plus the official
phone number and email shown on the Social Media Overview tab.

## Deployment

The app builds to static files (`npm run build` outputs to `dist/`), so
it can be hosted anywhere that serves static sites.

**GitHub Pages:** push this repository to GitHub, then either use a
`gh-pages` deploy action or serve `dist/` from a `gh-pages` branch. Because
this uses React Router with real paths (not hash routing), GitHub Pages
needs a `404.html` that redirects back to `index.html`, or switch
`BrowserRouter` to `HashRouter` in `src/App.tsx` if you'd rather avoid that
step.

**Vercel or Netlify:** both auto-detect a Vite project. Set the same
environment variables from `.env.example` in the project's dashboard
rather than committing a `.env` file.

Whichever host you choose, set environment variables through that
platform's own settings UI, never by committing `.env`.

## Known limitations

- Demo data (performance, attendance, phishing history, alerts, audit
  logs, system health, backups) is not connected to any real system yet —
  see the note at the top of this file.
- Authentication is mock-only until Supabase is configured; do not deploy
  this publicly before switching it over.
- GoPhish and social platform calls go directly from the browser; a
  server-side proxy is recommended before production use, as noted above.
- The main JS bundle is a single chunk and is a little large
  (~1.2 MB uncompressed, ~356 KB gzipped) because the app hasn't been
  code-split yet — see Recommended next steps.
- No automated tests are included yet.

## Recommended next steps

1. Stand up the Supabase project and switch authentication over — this
   unlocks real, persisted data for everything else.
2. Add a server-side proxy (Supabase Edge Functions are the natural
   choice, since Supabase is already in the stack) for GoPhish and, later,
   social platform API calls.
3. Apply for Meta and TikTok API access if direct publishing matters
   enough to justify the review process; otherwise the manual-publish
   workflow already built is a reasonable permanent state.
4. Code-split routes with `React.lazy` — the app is structured with one
   page per route already, so this is mostly mechanical.
5. Add tests, starting with `services/rbac.ts` since it's the security
   boundary the rest of the app depends on.

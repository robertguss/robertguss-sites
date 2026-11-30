# Cloudflare Workers Static Assets & Wrangler Deployment

All seven sites in `robertguss/robertguss-sites` deploy directly to **Cloudflare Workers Static Assets** via `wrangler deploy`, which uploads each site's `./dist` directory (including `public/_headers`), provisions custom domains on `robertguss.com`, manages Cloudflare DNS records, and issues edge TLS certificates automatically.

## Live Workers & Domains

Cloudflare Account: `3be56c3c31972ae39fd3478cdd4eb34f` (`robertguss@gmail.com`)

| App | Worker Name | Config | Live Domain(s) |
| :--- | :--- | :--- | :--- |
| `@robertguss/hub` | `robertguss-hub` | [apps/hub/wrangler.jsonc](../apps/hub/wrangler.jsonc) | `https://robertguss.com`, `https://www.robertguss.com` |
| `@robertguss/keel` | `robertguss-keel` | [apps/keel/wrangler.jsonc](../apps/keel/wrangler.jsonc) | `https://keel.robertguss.com` |
| `@robertguss/dana` | `robertguss-dana` | [apps/dana/wrangler.jsonc](../apps/dana/wrangler.jsonc) | `https://dana.robertguss.com` |
| `@robertguss/mo` | `robertguss-mo` | [apps/mo/wrangler.jsonc](../apps/mo/wrangler.jsonc) | `https://mo.robertguss.com` |
| `@robertguss/trusted-ts` | `robertguss-trusted-ts` | [apps/trusted-ts/wrangler.jsonc](../apps/trusted-ts/wrangler.jsonc) | `https://trusted-ts.robertguss.com` |
| `@robertguss/recon` | `robertguss-recon` | [apps/recon/wrangler.jsonc](../apps/recon/wrangler.jsonc) | `https://recon.robertguss.com` |
| `@robertguss/codeknife` | `robertguss-codeknife` | [apps/codeknife/wrangler.jsonc](../apps/codeknife/wrangler.jsonc) | `https://codeknife.robertguss.com` |

## Deploying Manually from the CLI

```sh
# Build and deploy all 7 sites
pnpm deploy

# Or build and deploy one site
pnpm deploy:hub
pnpm deploy:keel
pnpm deploy:dana
pnpm deploy:mo
pnpm deploy:trusted-ts
pnpm deploy:recon
pnpm deploy:codeknife
```

Note: When running in an automated script/CI, ensure stdout is non-TTY (e.g. `CI=1 pnpm deploy | cat`) if Wrangler needs to override an existing DNS record without prompting.

## Enabling Auto-Deploy on Push to `main` (GitHub Actions)

[.github/workflows/deploy.yml](../.github/workflows/deploy.yml) already runs `pnpm check` and `pnpm build` on every push to `main`. To have it also deploy automatically on push:

1. Create a Cloudflare API Token at `https://dash.cloudflare.com/profile/api-tokens` with:
   - `Account → Workers Scripts: Edit`
   - `Account → Account Settings: Read`
   - `Zone (robertguss.com) → Workers Routes: Edit`, `DNS: Edit`, `Zone: Read`, `SSL and Certificates: Edit`
2. Add it as a GitHub repository secret named `CLOUDFLARE_API_TOKEN` in `robertguss/robertguss-sites`.

## Refreshing GitHub Stats

Run `pnpm stats` locally to refresh `packages/shared/src/data/github-stats.json` (total public repos, stars, latest release tags), then commit and run `pnpm deploy` (or push to `main`).

## Privacy-Friendly Web Analytics (`robertguss.com` + Subdomains)

### Option 1 — 1-Click Edge Automatic Setup (Recommended)
1. Open the Cloudflare Dashboard → **Analytics & Logs → Web Analytics** (`https://dash.cloudflare.com`).
2. Add site **`robertguss.com`** with **Automatic setup** enabled (injects Cloudflare's privacy-first, cookieless beacon across `robertguss.com`, `keel.robertguss.com`, `dana.robertguss.com`, `mo.robertguss.com`, `trusted-ts.robertguss.com`, `recon.robertguss.com`, and `codeknife.robertguss.com` at the edge with zero app secrets required).

### Option 2 — Build-Time Per-App Beacon Env Vars
[packages/shared/src/data/analytics.ts](../packages/shared/src/data/analytics.ts) automatically injects `static.cloudflareinsights.com/beacon.min.js` at build time whenever an env var is set (otherwise nothing is rendered):

| App | Per-App Env Var | Shared Fallback Env Var |
| :--- | :--- | :--- |
| `@robertguss/hub` | `PUBLIC_CF_BEACON_HUB` | `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |
| `@robertguss/keel` | `PUBLIC_CF_BEACON_KEEL` | `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |
| `@robertguss/dana` | `PUBLIC_CF_BEACON_DANA` | `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |
| `@robertguss/mo` | `PUBLIC_CF_BEACON_MO` | `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |
| `@robertguss/trusted-ts` | `PUBLIC_CF_BEACON_TRUSTED_TS` | `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |
| `@robertguss/recon` | `PUBLIC_CF_BEACON_RECON` | `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |
| `@robertguss/codeknife` | `PUBLIC_CF_BEACON_CODEKNIFE` | `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |

To enable via env vars, run `PUBLIC_CF_BEACON_HUB=... pnpm deploy` (or set the variables in CI).

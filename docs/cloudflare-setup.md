# Cloudflare Pages Monorepo Deployment Guide

All five sites live inside this single repository (`robertguss/robertguss-sites`) and deploy independently on **Cloudflare Pages** with zero extra build scripts or external hosts.

Because `robertguss.com` already uses Cloudflare DNS (`adaline.ns.cloudflare.com` / `leif.ns.cloudflare.com`), attaching custom domains in Cloudflare Pages creates/updates the CNAME records automatically.

## 1. Per-Site Cloudflare Pages Settings

In the Cloudflare Dashboard (**Workers & Pages → Create → Pages → Connect to Git → `robertguss/robertguss-sites`**), create **5 Pages projects** pointing to the same repository:

| Site / Domain | Pages Project Name | Build Command (from repo root) | Build Output Directory |
| :--- | :--- | :--- | :--- |
| `https://robertguss.com` | `robertguss-hub` | `pnpm install --frozen-lockfile && pnpm --filter @robertguss/hub build` | `apps/hub/dist` |
| `https://keel.robertguss.com` | `robertguss-keel` | `pnpm install --frozen-lockfile && pnpm --filter @robertguss/keel build` | `apps/keel/dist` |
| `https://dana.robertguss.com` | `robertguss-dana` | `pnpm install --frozen-lockfile && pnpm --filter @robertguss/dana build` | `apps/dana/dist` |
| `https://mo.robertguss.com` | `robertguss-mo` | `pnpm install --frozen-lockfile && pnpm --filter @robertguss/mo build` | `apps/mo/dist` |
| `https://trusted-ts.robertguss.com` | `robertguss-trusted-ts` | `pnpm install --frozen-lockfile && pnpm --filter @robertguss/trusted-ts build` | `apps/trusted-ts/dist` |

### Environment Variables (Set on Each Pages Project)
- **Root directory:** Leave empty (`/`, repo root) so pnpm resolves `@robertguss/shared` (`workspace:*`).
- **`NODE_VERSION`:** `24` (or `22` — both match Astro 7 + Starlight cleanly; local build was verified on Node `26.13.1`).
- **`PNPM_VERSION`:** `10` or `12` (optional; Cloudflare Pages supports Corepack / `pnpm` automatically when `pnpm-lock.yaml` is at root).

## 2. Cutover for `robertguss.com` (Replacing Ghost)

1. Deploy `robertguss-hub` first and inspect its `*.pages.dev` preview URL (`/`, `/sponsors`, `/blog`, `/rss.xml`, `/llms.txt`).
2. Under **robertguss-hub → Custom domains → Set up a custom domain**, add `robertguss.com` (and optionally `www.robertguss.com` with a bulk redirect to `https://robertguss.com`).
3. Cloudflare DNS currently points `robertguss.com` `A` record to `161.210.93.70` (Ghost). When adding `robertguss.com` to Pages, allow Cloudflare to replace that DNS record with the Pages CNAME—and **wait until Ghost export/backup isn't needed** before shutting down your Ghost server.
4. Add custom domains (`keel.robertguss.com`, `dana.robertguss.com`, `mo.robertguss.com`, `trusted-ts.robertguss.com`) to each corresponding Pages project.

## 3. Refreshing GitHub Stats Automatically (Optional)

Run `pnpm stats` locally or on a scheduled GitHub Action to refresh `packages/shared/src/data/github-stats.json` (total repos, stars, latest release tags) and commit to `main`; Cloudflare Pages rebuilds automatically.

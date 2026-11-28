# robertguss-sites

Shared pnpm + Astro + Starlight monorepo powering Robert Guss's open-source portfolio, sponsors hub, and flagship documentation sites on Cloudflare Workers Static Assets.

## Sites

| Package | Domain | Stack |
| --- | --- | --- |
| `@robertguss/hub` ([apps/hub](apps/hub)) | `https://robertguss.com` | Astro (Portfolio, `/sponsors`, `/blog`, `/rss.xml`, `/llms.txt`) |
| `@robertguss/keel` ([apps/keel](apps/keel)) | `https://keel.robertguss.com` | Astro + Starlight (18-tool Keel Data Stack) |
| `@robertguss/dana` ([apps/dana](apps/dana)) | `https://dana.robertguss.com` | Astro + Starlight (Dana data language) |
| `@robertguss/mo` ([apps/mo](apps/mo)) | `https://mo.robertguss.com` | Astro + Starlight (Mo & Arvo/MoDB/Motet/Mosh/Vellum/Mobrowse) |
| `@robertguss/trusted-ts` ([apps/trusted-ts](apps/trusted-ts)) | `https://trusted-ts.robertguss.com` | Astro + Starlight (Trusted TS engine & `tts-box`) |

All 5 sites consume a single shared source of truth in [packages/shared](packages/shared) (`sponsors.ts`, `projects.ts`, `keel-tools.ts`, `github-stats.json`, design tokens, and shared Astro components).

## Commands

```sh
pnpm install      # install workspace deps
pnpm stats        # refresh packages/shared/src/data/github-stats.json
pnpm check        # astro check across all 5 apps
pnpm build        # build all 5 sites into apps/*/dist
pnpm deploy       # build and deploy all 5 Workers + custom domains via Wrangler
```

## Operational Docs

- [Cloudflare Workers & Wrangler Deployment](docs/cloudflare-setup.md)
- [GitHub Profile, Sponsors Copy & Repo Hygiene](docs/github-sponsors-copy.md)
- [8-Week Launch & Monetization Playbook](docs/launch-playbook.md)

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
| `@robertguss/recon` ([apps/recon](apps/recon)) | `https://recon.robertguss.com` | Astro + Starlight (Recon API engineering studio) |
| `@robertguss/codeknife` ([apps/codeknife](apps/codeknife)) | `https://codeknife.robertguss.com` | Astro + Starlight (CodeKnife code-quality CLI) |

All 7 sites consume a single shared source of truth in [packages/shared](packages/shared) (`sponsors.ts`, `projects.ts`, `keel-tools.ts`, `github-stats.json`, design tokens, and shared Astro components).

## Commands

```sh
pnpm install      # install workspace deps
pnpm stats        # refresh packages/shared/src/data/github-stats.json
pnpm check        # astro check across all 7 apps
pnpm build        # build all 7 sites into apps/*/dist
pnpm deploy       # build and deploy all 7 Workers + custom domains via Wrangler
```

## Recon and CodeKnife Docs Source of Truth

Every page in [apps/recon](apps/recon) and [apps/codeknife](apps/codeknife) is written from that project's source code and the output of its compiled binary, never from its README or changelog. The Recon pages describe `v0.3.2` (commit `6e6a228`). The CodeKnife pages describe `v0.2.0` (commit `724e43f`). After a new release, rebuild the binary and regenerate the CLI reference, then review the feature pages against the code that changed. The script writes to the app named after the binary:

```sh
node scripts/generate-cli-reference.mjs /path/to/recon/target/release/recon
node scripts/generate-cli-reference.mjs /path/to/codeknife/target/release/codeknife
```

## Operational Docs

- [Cloudflare Workers & Wrangler Deployment](docs/cloudflare-setup.md)
- [GitHub Profile, Sponsors Copy & Repo Hygiene](docs/github-sponsors-copy.md)
- [8-Week Launch & Monetization Playbook](docs/launch-playbook.md)

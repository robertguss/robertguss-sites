# robertguss-sites

Shared pnpm + Astro + Starlight monorepo powering Robert Guss's open-source portfolio, sponsors hub, and flagship documentation sites on Cloudflare Workers Static Assets.

## Sites

| Package | Domain | Stack |
| --- | --- | --- |
| `@robertguss/hub` ([apps/hub](apps/hub)) | `https://robertguss.com` | Astro (Portfolio, `/sponsors`, `/blog`, `/rss.xml`, `/llms.txt`) |
| `@robertguss/rain` ([apps/rain](apps/rain)) | `https://rain.robertguss.com` | Astro + Starlight (Rain `v0.11.0` & Built with Rain: Mist, drain, raindb, rainkv) |
| `@robertguss/mo` ([apps/mo](apps/mo)) | `https://mo.robertguss.com` | Astro + Starlight (Mo `0.9.5` language & runtime) |
| `@robertguss/dana` ([apps/dana](apps/dana)) | `https://dana.robertguss.com` | Astro + Starlight (Dana v2 `0.12.2-beta` regulated data language) |
| `@robertguss/trusted-ts` ([apps/trusted-ts](apps/trusted-ts)) | `https://trusted-ts.robertguss.com` | Astro + Starlight (Trusted TS `v0.27.0` engine & `tts-box`) |
| `@robertguss/keel` ([apps/keel](apps/keel)) | `https://keel.robertguss.com` | Astro + Starlight (Unified single-binary Keel CLI — 18 engines) |
| `@robertguss/recon` ([apps/recon](apps/recon)) | `https://recon.robertguss.com` | Astro + Starlight (Recon `v0.3.2` API engineering studio) |
| `@robertguss/codeknife` ([apps/codeknife](apps/codeknife)) | `https://codeknife.robertguss.com` | Astro + Starlight (CodeKnife `v0.2.0` deterministic code-quality suite) |

All 8 sites consume a single shared source of truth in [packages/shared](packages/shared) (`sponsors.ts`, `projects.ts`, `keel-tools.ts`, `github-stats.json`, design tokens, and shared Astro components).

## Commands

```sh
pnpm install      # install workspace deps
pnpm stats        # refresh packages/shared/src/data/github-stats.json
pnpm og           # regenerate 1200x630 Open Graph PNGs across all 8 apps
pnpm check        # astro check across all 8 apps
pnpm build        # build all 8 sites into apps/*/dist
pnpm deploy       # build and deploy all 8 Workers + custom domains via Wrangler
```

## Recon Docs Source of Truth

Every page in [apps/recon](apps/recon) is written from the Recon source code and the output of the compiled `recon` binary, never from Recon's README or changelog. The pages describe `v0.3.2` (commit `6e6a228`). After a new Recon release, rebuild the binary and regenerate the CLI reference, then review the feature pages against the code that changed:

```sh
node scripts/generate-recon-cli-reference.mjs /path/to/recon/target/release/recon
```

## Operational Docs

- [Cloudflare Workers & Wrangler Deployment](docs/cloudflare-setup.md)
- [GitHub Profile, Sponsors Copy & Repo Hygiene](docs/github-sponsors-copy.md)
- [8-Week Launch & Monetization Playbook](docs/launch-playbook.md)

# GitHub Profile, Sponsors Copy & Hygiene Checklist

## 1. GitHub Profile (`bio` and `blog`)

The `gh` CLI token on this VM lacked the `user` scope required to run `PATCH /user` automatically. Run this one-liner interactively (or edit at **https://github.com/settings/profile**):

```sh
gh auth refresh -h github.com -s user && \
gh api -X PATCH /user \
  -f bio="Data & systems engineer building open-source Rust data tools and verifiable AI-native runtimes: Keel, Dana, Mo, and Trusted TS." \
  -f blog="https://robertguss.com"
```

## 2. Recommended Pinned Repositories (6 Slots)

Update pins on `https://github.com/robertguss`:
1. `keel-stack`
2. `dana`
3. `mo`
4. `trusted-ts`
5. `Astro-Theme-Creek` *(286★ social proof)*
6. `claude-code-toolkit` *(143★ social proof)*

## 3. GitHub Sponsors Page Copy (`github.com/sponsors/robertguss/dashboard`)

**Short Bio / Headline:**
> Building single-binary Rust data tools (Keel Data Stack), privacy-verified analytics (Dana), pure-safe-Rust living runtimes (Mo), and capability-boxed TypeScript (Trusted TS).

**Introduction Copy:**
> Hey, I'm Robert Guss. I build open-source developer and data infrastructure designed for both humans (DX) and AI agents (AX)—with zero investors and zero paywalled enterprise features:
>
> - **Keel Data Stack** (`keel.robertguss.com`) — 18 single-binary Rust CLIs replacing pgloader, SchemaSpy, sqlite-utils, ydata-profiling, and Python ETL sprawl.
> - **Dana** (`dana.robertguss.com`) — AI-first, database-native data language with Zero-Crate Rust speed, SQLite/PostgreSQL pushdown, and compile-time PII/FERPA proofs.
> - **Mo Ecosystem** (`mo.robertguss.com`) — Pure safe Rust programming language & runtime powering Arvo, MoDB, Motet, Mosh, Vellum, and Mobrowse.
> - **Trusted TS** (`trusted-ts.robertguss.com`) — Preemptible Z3-verified TypeScript actors and Linux Landlock/seccomp capability boxes.
>
> Sponsorships fund full-time maintenance, reproducible benchmarks, formal verification, cross-platform binary releases, and clear documentation. Corporate tiers also include Invoice/ACH options via [robertguss.com/sponsors](https://robertguss.com/sponsors).

**Suggested Tier Alignment:**
- **$5/mo — Supporter:** Sponsor badge + monthly engineering dispatch.
- **$25/mo — Insider:** Name on `robertguss.com/sponsors` (optional) + early release notes.
- **$100/mo — Pro Backer:** Priority Q&A on GitHub issues and architecture discussions.
- **$500/mo — Corporate Backer (10 slots):** Company logo & link on `robertguss.com/sponsors` and all 4 docs footers.
- **$1,500/mo — Corporate Partner (5 slots):** Prominent logo across `robertguss.com`, all 4 docs landing pages/footers, flagship READMEs + quarterly technical check-in.
- **$3,000/mo — Premier / Title Sponsor (2 slots):** Top logo across every site and flagship README + monthly architecture/roadmap sync + priority triage.

## 4. Repo Hygiene Status

### Completed
- [x] Tagged and published **`keel-stack` `v0.1.0`** (`https://github.com/robertguss/keel-stack/releases/tag/v0.1.0`).
- [x] Synced `~/code/mo/README.md` status line to **`v0.6.0`** and linked `https://mo.robertguss.com`.
- [x] Added `.github/FUNDING.yml` across `mo`, `homebrew-tap`, `mobrowse`, `keel-stack`, `dana`, `arvo`, `motet`, `mosh`, `Astro-Theme-Creek`, `claude-code-toolkit`, `bmad_automated`, and the clean `*keel` repos.

### Still Pending (Local Cleanups & Manual GitHub Actions)
- **Sync `.github/FUNDING.yml` on remaining local repos once active work / branches are settled** (`modb` `[behind 1]`, `vellum` on `fix/mobile-responsive-ui`, `loadkeel` with dirty edits, and `trusted-ts` with dirty/behind state):
  ```sh
  ./scripts/sync-funding.sh
  ```
- **GitHub Profile & Sponsors Dashboard (Manual):**
  - Run `gh auth refresh -h github.com -s user` + `PATCH /user` (Section 1 above) or update Bio & Website at `https://github.com/settings/profile`.
  - Set the 6 pinned repositories (Section 2 above).
  - Paste Section 3 copy & tiers into `https://github.com/sponsors/robertguss/dashboard`.
- **Older `mo` experiment repos:** Consider adding a top callout to `mo-lang` and `mo-v2` READMEs pointing visitors to `https://github.com/robertguss/mo` and `https://mo.robertguss.com`, and adding a `.gitattributes` linguist override on `robertguss/mo` so `.mo` files aren't misclassified as Motoko.

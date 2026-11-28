# 8-Week Staged Launch & Monetization Playbook

Do **not** launch all four ecosystems on the same day. Each project appeals to a slightly different developer community; staggering launches gives you four separate waves of stars, newsletter signups, and sponsor leads.

## Staged Launch Cadence

### Weeks 1–2: Ship `robertguss.com` + Keel Data Stack (`keel.robertguss.com`)
- **Why first:** Zero language lock-in. Data and Postgres engineers can run `pgkeel`, `mapkeel`, `maskkeel`, `sheetkeel`, or `statkeel` in 30 seconds on an existing database.
- **Visual hook to add before posting:** Capture 1–2 interactive HTML sample receipts from `statkeel profile`, `maskkeel`, or `mapkeel` SVG ER diagrams and link them directly from `keel.robertguss.com`.
- **Where to share:** Show HN (*"Show HN: 18 single-binary Rust CLIs replacing pgloader, SchemaSpy, and Python ETL scripts"*), `r/dataengineering`, `r/postgresql`, `r/rust`, X thread with terminal screenshots.

### Weeks 3–4: Launch Dana (`dana.robertguss.com`)
- **Why second:** Benchmark-driven viral hook.
- **Lead story:** Reproducible W1–W4 numbers vs. Pandas & Polars (`1.83×–3.35×` faster than Polars on Parquet joins, SQLite pushdown, and statistical reporting) + compile-time `[pii]`/`[ferpa]` guarantees + 16/16 blind AI learnability evals.
- **Where to share:** Show HN, `r/rust`, `r/dataengineering`, X thread featuring `ScholarshipReport` and the `dana explain` SQL pushdown + provenance output.

### Weeks 5–6: Launch Trusted TS (`trusted-ts.robertguss.com`)
- **Lead story:** *"A TypeScript engine for running code nobody has read"* — `4.78 KiB` marginal RAM per actor, `0.049 ms` latency beside infinite loops, `75,945×` faster ReDoS-proof PikeVM regex, Linux Landlock/seccomp npm boxes, and Verus + Lean 4 + Kani + Z3 proofs.
- **Where to share:** Show HN, `r/typescript`, `r/rust`, AI security / agent builder communities.

### Weeks 7–8: Launch Mo & Ecosystem (`mo.robertguss.com`)
- **Lead story:** *"Why I built Mo"* + showing **real production software built in Mo** (`Arvo`, `MoDB`, `Motet`, `Mosh`, `Vellum`, `Mobrowse`).
- **Note:** Before launching, sync `mo/README.md` to `v0.4.2` and add a `.gitattributes` linguist override (`*.mo linguist-language=Mo` or `linguist-detectable=false` if needed) so ecosystem repos aren't miscounted as Motoko.

## Monetization Ladder (Months 1 → 12)

1. **Months 1–3 (Audience & Signal):** Turn stars into GitHub Followers, newsletter subscribers, and early $5–$100/mo Individual GitHub Sponsors.
2. **Months 3–6 (First Real B2B Revenue):** Use the **Advisory & Support** section on `/sponsors` to close fixed-scope engagements around Keel (`pgkeel` migrations, `maskkeel` FERPA scrubbing, `dapkeel` Canvas Data 2 lakes) and `trusted-ts` containment—this is typically the fastest path to $2k–$5k+ contracts while corporate sponsor slots fill.
3. **Months 6–12 (Recurring Sponsors + Managed Convenience):** Once `keel`, `dana`, or `trusted-ts` reaches consistent monthly traffic, pitch $500/mo Backer and $1,500/mo Partner slots to Postgres hosting vendors, devtool startups, and AI infra companies (with automatic placement across all 5 sites via `sponsors.ts`). Longer term, **Vellum** or **Motet** can follow the Coolify Cloud model: 100% open-source self-hosted + paid managed hosting.

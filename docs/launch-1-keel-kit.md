# Launch #1 Distribution Kit — Keel Data Stack (`v0.1.0`)

Target assets:
- Docs & 18-tool catalog: `https://keel.robertguss.com`
- Live zero-CDN HTML demos: `https://keel.robertguss.com/demos/`
- GitHub Repository & Release: `https://github.com/robertguss/keel-stack/releases/tag/v0.1.0`
- Announcement Blog Post: `https://robertguss.com/blog/keel-data-stack-18-rust-clis/`
- Sponsors Page: `https://robertguss.com/sponsors`

---

## 1. Show HN

**Title:**
`Show HN: Keel Data Stack – 18 single-binary Rust CLIs for SQL, ETL, PII, and ML`

**URL:**
`https://keel.robertguss.com`

**Founder First Comment (post immediately after submitting):**
> Hey HN — I'm Robert, and I built Keel Data Stack (`v0.1.0`) to replace the pile of Common Lisp (`pgloader`), JVM + Graphviz (`SchemaSpy`), and Python ETL/ML environments (`sqlite-utils`, `ydata-profiling`, `openpyxl`, `datacontract-cli`, LightGBM scoring glue) I kept reaching for on production analytics projects.
>
> Instead of one giant binary, Keel is 18 focused Rust CLIs that all obey the same **DX + AX contract**:
> - `--format auto|human|agent|json` (colorized TTY tables for humans, token-budgeted structured output when piped or driven by coding agents)
> - Strict `stdout` (payloads only) / `stderr` separation and zero interactive `[y/N]` hangs
> - Deterministic exit codes (`0` clean, `1` audit/drift/quality failure, `2` config/I/O error) and structured `E_*` error envelopes with `fix_hint`
> - Every binary embeds its own `SKILL.md` (`<tool> skill`)
>
> Highlights across the 18 tools:
> - `mapkeel`: database introspection + implicit/cross-schema FK discovery + inline SVG ER diagrams (`https://keel.robertguss.com/demos/mapkeel-erd.html`)
> - `auditkeel`: proof-carrying read-only SQL CTE row waterfalls & join fan-out checks
> - `maskkeel`: deterministic HMAC-SHA256 FERPA/PII scrubbing with FK-coherent subsetting
> - `evalkeel` / `scorekeel` / `driftkeel` / `textkeel` / `feakeel`: zero-Python binary model cards, exact TreeSHAP, drift checks, local TF-IDF browser playgrounds, and temporal leakage linting for PostgreSQL `LATERAL` queries
>
> Live interactive demos generated directly from the binaries on synthetic data are embedded at `https://keel.robertguss.com/demos/`, and the `v0.1.0` release installs prebuilt wheels via `uv` or builds from source via Cargo: `https://github.com/robertguss/keel-stack/releases/tag/v0.1.0`.
>
> Curious how folks handle cross-tool contracts when both humans and coding agents live in the same data pipeline — happy to dig into internals or tradeoffs.

---

## 2. `r/dataengineering`

**Title:**
`I built 18 single-binary Rust CLIs to replace pgloader, SchemaSpy, ydata-profiling, and Python ETL/ML glue (Apache-2.0 / MIT)`

**Body:**
Sharing **Keel Data Stack v0.1.0** (`https://keel.robertguss.com`), an open-source suite of 18 single-binary Rust CLIs designed so pipelines behave predictably whether a human engineer or an AI agent runs them.

Instead of mixing Common Lisp, JVM, and half a dozen conflicting Python virtualenvs, each stage gets one focused binary under one CLI contract (`--format auto|human|agent|json`, strict `stdout`/`stderr`, deterministic exit codes `0`/`1`/`2`, zero prompts, embedded `<tool> skill`):

- **Ingest & Migrate:** `fetchkeel` (REST pagination -> JSONL), `dapkeel` (Canvas Data 2), `sheetkeel` (`.xlsx`/`.xls`/`.xlsb`/`.ods` export & unmerge), `loadkeel` (Postgres `COPY` + upsert), `pgkeel` (zero-Lisp `pgloader` replacement), `litekeel` (`sqlite-utils` replacement)
- **Quality, SQL & Privacy:** `datakeel` (ODCS v3.2.0 contracts), `sqlkeel` (static Postgres semantic/lock/lineage checks), `auditkeel` (proof-carrying SQL CTE waterfalls & join fan-out audits), `statkeel` (EDA profiles & drift), `mapkeel` (zero-Java ERD + implicit FK discovery), `maskkeel` (referentially intact HMAC-SHA256 PII/FERPA masking)
- **ML & Local NLP:** `feakeel` (temporal leakage linter for Postgres `LATERAL` features), `scorekeel` (LightGBM + exact TreeSHAP), `driftkeel` (PSI/KS/JS/ECE), `evalkeel` (calibration & subgroup fairness HTML model cards), `textkeel` (word `(1,2)`-gram TF-IDF classifier + browser playground), `runkeel` (zero-daemon DAG runner)

You can click through four real zero-CDN HTML artifacts generated directly from the binaries (on synthetic data) here:
- `https://keel.robertguss.com/demos/`

Install prebuilt wheels (`uv`, no Rust required) or via Cargo:
- `https://github.com/robertguss/keel-stack/releases/tag/v0.1.0`

Would love feedback on missing connectors or contract ergonomics.

---

## 3. `r/postgresql`

**Title:**
`Open-source Rust CLIs for PostgreSQL: pgkeel (zero-Lisp pgloader), auditkeel (CTE waterfall & join fan-out audits), mapkeel (ERD + implicit FKs), and feakeel`

**Body:**
If you work heavily in PostgreSQL pipelines, you may find the Postgres-focused subset of **Keel Data Stack v0.1.0** (`https://keel.robertguss.com`) useful. All binaries are dual MIT/Apache-2.0 and support `--format human|json|agent` with non-interactive exit codes (`0` clean, `1` check failed, `2` error):

- **`pgkeel`** — Single-binary Rust SQLite/MySQL/CSV/JSONL/Parquet -> PostgreSQL migrator (`plan`, `migrate`, `verify`) without needing Common Lisp
- **`loadkeel`** — High-throughput Postgres `COPY` + upsert loader with schema evolution plans
- **`sqlkeel`** — Static SQL semantic linting, lock-safety checks, dbt/Jinja handling, and column-level lineage
- **`auditkeel`** — Runs read-only PostgreSQL CTE row waterfalls, join fan-out/coverage checks, grain assertions, and live A/B query diffs with HTML receipts
- **`mapkeel`** — Zero-Java schema catalog, SVG/Mermaid ER diagrams, implicit cross-schema FK discovery, and unindexed FK warnings (live SQLite example: `https://keel.robertguss.com/demos/mapkeel-erd.html`)
- **`feakeel`** — Point-in-time feature compilation and static temporal leakage linting for PostgreSQL `LATERAL` queries

Full suite + playbook (*Zero-Python Postgres Data Lake*): `https://keel.robertguss.com/playbooks/postgres-data-lake/`
GitHub Release (`v0.1.0`): `https://github.com/robertguss/keel-stack/releases/tag/v0.1.0`

---

## 4. `r/rust`

**Title:**
`Keel Data Stack v0.1.0: 18 single-binary Rust data CLIs sharing one DX + AX contract (no JVM, no Python runtime)`

**Body:**
I just tagged **`v0.1.0`** of **Keel Data Stack** (`https://github.com/robertguss/keel-stack`) and launched the docs/demo site at `https://keel.robertguss.com`.

It is a suite of 18 independent single-binary Rust CLIs spanning ingestion (`fetchkeel`, `sheetkeel`, `pgkeel`, `loadkeel`, `litekeel`, `dapkeel`), auditing/profiling/redaction (`datakeel`, `sqlkeel`, `statkeel`, `mapkeel`, `maskkeel`, `auditkeel`), zero-Python ML (`feakeel`, `scorekeel`, `driftkeel`, `evalkeel`, `textkeel`), and orchestration (`runkeel`).

From a Rust CLI engineering standpoint, the unifying idea is making **Humans (DX)** and **AI Coding Agents (AX)** first-class citizens under one contract:
1. `--format auto|human|agent|json`: TTY gets tables/sparklines; pipes get deterministic JSON or token-budgeted summaries with zero ANSI escape sequences.
2. Strict `stdout` / `stderr` split and zero interactive prompts across all 18 binaries.
3. Structured `E_*` error envelopes with `fix_hint` and `retryable` flags, plus uniform `0` / `1` / `2` exit semantics.
4. `<tool> skill`: every binary embeds its own `SKILL.md` so agent harnesses always stay synced to the installed binary version.

You can try four zero-CDN interactive HTML outputs (`mapkeel`, `statkeel`, `evalkeel`, `textkeel`) at `https://keel.robertguss.com/demos/` and install prebuilt wheels or build subsets with `./scripts/install.sh --method cargo`.

---

## 5. X (`@_robguss`) Launch Thread

**Post 1 (Hook + Link):**
Launching Keel Data Stack v0.1.0 today: 18 single-binary Rust CLIs built to replace pgloader, SchemaSpy, ydata-profiling, openpyxl, and brittle Python ETL/ML glue.

One consistent UX for humans (`DX`) and coding agents (`AX`).

Docs & 18-tool catalog: https://keel.robertguss.com

**Post 2 (The DX + AX Contract):**
Every single CLI in Keel follows the exact same contract:
- `--format auto|human|agent|json` (rich TTY output OR clean JSON/agent summary)
- Strict `stdout` / `stderr` separation
- Zero interactive `[y/N]` hangs
- Clean `0` / `1` / `2` exit codes + `E_*` error hints
- Bundled `SKILL.md` inside every binary (`<tool> skill`)

**Post 3 (Data Quality, SQL Auditing & PII/FERPA):**
Stop shipping silent join explosions or leaky spreadsheets:
- `auditkeel`: proof-carrying Postgres CTE waterfalls & fan-out checks
- `sqlkeel`: static Postgres lock-safety & lineage checks
- `mapkeel`: zero-Java SVG/Mermaid ER diagrams + implicit FK discovery
- `maskkeel`: deterministic HMAC-SHA256 PII/FERPA scrubbing

**Post 4 (Zero-Python ML & Local NLP):**
No conda environments required to score, audit, or ship tabular & text models:
- `feakeel`: temporal leakage linter for Postgres `LATERAL` features
- `scorekeel`: pure-Rust LightGBM + exact TreeSHAP
- `evalkeel`: calibration, fairness & model cards
- `textkeel`: TF-IDF classifier + self-contained browser UI

**Post 5 (Live Zero-CDN Demos — no slides, real binaries):**
Don't take screenshots on faith — click four standalone HTML outputs generated directly by the compiled Rust CLIs on synthetic data:
https://keel.robertguss.com/demos/

Includes interactive `mapkeel` ERD, `statkeel` profile, `evalkeel` model card, and an in-browser `textkeel` classifier playground.

**Post 6 (Install & Release):**
Install all 18 tools via prebuilt wheels (`uv`, zero Rust compiler needed) or build subsets from source via Cargo:

Release `v0.1.0`: https://github.com/robertguss/keel-stack/releases/tag/v0.1.0
Deep dive post: https://robertguss.com/blog/keel-data-stack-18-rust-clis/
Support / Sponsors: https://robertguss.com/sponsors

---

## 6. Pre-Flight Checklist Before Posting

1. Verify `https://keel.robertguss.com/og.png` and `https://robertguss.com/og.png` render cleanly in a social card validator (or `curl -sI` confirms `200 image/png`).
2. Click all 4 live HTML demos on `https://keel.robertguss.com/demos/` (`mapkeel-erd.html`, `statkeel-profile.html`, `evalkeel-model-card.html`, `textkeel-playground.html`) to confirm full interactivity.
3. Confirm `https://github.com/robertguss/keel-stack/releases/tag/v0.1.0` loads publicly.
4. Confirm GitHub Sponsors badge links cleanly to `https://github.com/sponsors/robertguss` and `https://robertguss.com/sponsors`.
5. Post cadence suggestion: Publish **Show HN** + **X thread** first (`09:00 PT`), reply promptly to technical comments for 2 hours, then share targeted posts to `r/dataengineering`, `r/postgresql`, and `r/rust` spaced over 24–48 hours.

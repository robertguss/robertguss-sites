# Launch #2 Distribution Kit — Dana (`v0.7.3`)

Target assets:
- Docs & Language Reference: `https://dana.robertguss.com`
- Reproducible Benchmarks vs. Python, Pandas & Polars: `https://dana.robertguss.com/benchmarks/`
- SQL Pushdown & Provenance (`dana explain`): `https://dana.robertguss.com/guides/sql-pushdown/`
- Live Zero-CDN HTML5 Telemetry Report Demo: `https://dana.robertguss.com/demos/telemetry-report.html`
- Benchmark Essay: `https://robertguss.com/blog/dana-benchmarks-zero-crate-rust-vs-pandas-polars/`
- GitHub Repository: `https://github.com/robertguss/dana` (`v0.7.3` Latest)

---

## 1. Show HN

**Title:**
`Show HN: Dana – A Zero-Crate Rust data language faster than Polars with compile-time PII proofs`

**URL:**
`https://dana.robertguss.com`

**Founder First Comment:**
> Hey HN — I'm Robert, and I built **Dana** (`v0.7.3`) to answer a simple question: what if our data pipeline language caught PII/FERPA leaks and duplicate join explosions at compile time, pushed filters/projections directly into SQLite or PostgreSQL, and beat Pandas and Polars out of the box without pulling 300+ crates?
>
> Key architectural choices:
> - **Zero-Crate Rust (`dependencies = {}`):** Compiles with `cargo install` linking only minimal system shims (`zlib`, `zstd`, `sqlite3`, `openssl`), executing locally on a 2,048-row vectorized columnar VM with exact 128-bit `Decimal` arithmetic.
> - **Information-Flow Privacy Types:** Columns carry `[pii]` or `[ferpa]` tags that flow across expressions, `join_one` / `join_many_to_one`, and rolling windows—unauthorized exports fail at compile time until `suppress_small_groups(min: 5, distinct_by: .id)` clears sensitivity provenance (`dana explain` prints the full pushdown SQL + provenance trace: `https://dana.robertguss.com/guides/sql-pushdown/`).
> - **Reproducible Benchmarks (`v0.7.2`, 1 warmup + 5 timed child subprocesses):**
>   - `500k × 50k` Zstd Parquet Join + UDF: **152.8 ms** vs Polars `280.2 ms` (`1.83×` faster) & Pandas `522.0 ms` (`3.42×` faster)
>   - `250k` SQLite Pushdown + FERPA Suppression: **107.8 ms** vs Polars `360.6 ms` (`3.35×` faster) & Pandas `595.0 ms` (`5.52×` faster)
>   - `200k` Parquet + Stats + SVG/HTML5 Report: **125.1 ms** vs Polars `243.4 ms` (`1.95×` faster) & Pandas `519.6 ms` (`4.15×` faster)
> - **Designed for AI Learnability:** Scored `16/16 (100%)` strict pass with `0` privacy leaks in blind 4-model evals, and `v0.7.3` adds a redacted `dana kernel` + `dana run --json`.
>
> Live self-contained HTML5 report generated directly by `dana run` on synthetic telemetry: `https://dana.robertguss.com/demos/telemetry-report.html`.
>
> Curious what folks think about combining compile-time sensitivity provenance with vectorized local execution — happy to dive into the pushdown planner or Lean 4 soundness proofs.

---

## 2. `r/rust`

**Title:**
`Dana v0.7.3: Zero-Crate Rust data language (2,048-row columnar VM, SQLite/Postgres pushdown, Lean 4 proofs) beating Pandas 3.4×–5.5× and Polars 1.8×–3.3×`

**Body:**
I've been building **Dana** (`https://github.com/robertguss/dana`, docs at `https://dana.robertguss.com`), a statically typed, database-native data language implemented in **Zero-Crate Rust** (`dependencies = {}` in `Cargo.toml`, linking only minimal FFI shims for `zlib`, `zstd`, `sqlite3`, and `openssl`).

What makes the Rust architecture fun:
- **Zero-dependency compiler + VM:** Bison IELR(1) grammar (`0` conflicts), bytecode compiler, inline pure-UDF lowering, and a 2,048-row columnar batch engine (`Val::Columnar(Arc<VmTable>)`).
- **Parameterized SQL Pushdown:** `dana explain --dialect sqlite|postgres` splits `|>` pipelines into pushable SQL joins/filters and local VM aggregations, proving `[pii]`/`[ferpa]` tag clearance via audited `suppress_small_groups`. Real output trace here: `https://dana.robertguss.com/guides/sql-pushdown/`.
- **Formal & Benchmark Rigor:** Lean 4 type soundness & non-interference proofs over Dana Core IR, exact 128-bit `Decimal` arithmetic (`0-ulp`), and subprocess-isolated W1–W4 benchmarks (`v0.7.2`):
  - W2 (`500k×50k` Parquet join): `152.8 ms` / `99.2 MiB RSS` vs Polars `280.2 ms` (`1.83×` faster)
  - W3 (`250k` SQLite + FERPA): `107.8 ms` / `22.2 MiB RSS` vs Polars `360.6 ms` (`3.35×` faster)
  - W4 (`200k` Parquet + stats + HTML5): `125.1 ms` / `53.2 MiB RSS` vs Polars `243.4 ms` (`1.95×` faster)
- **What's new in `v0.7.3`:** Reactive redacted `dana kernel` (HTTP/JSON notebook kernel), `dana run --json`, and polish across tests/diagnostics.

Live `dana run` HTML5 report with 3 inline SVGs: `https://dana.robertguss.com/demos/telemetry-report.html`.
Install via Homebrew: `brew install robertguss/tap/dana`.

---

## 3. `r/dataengineering`

**Title:**
`Dana: SQLite/PostgreSQL pushdown + compile-time [pii]/[ferpa] privacy proofs in a single binary (faster than Pandas & Polars on Parquet joins & DB pipelines)`

**Body:**
Sharing **Dana** (`https://dana.robertguss.com`), a specialized language and single binary built for analytics & institutional/healthcare data teams that keep getting burned by two recurring bugs: silent cardinality explosions in joins and accidental PII leakage in CSV/HTML exports.

A few practical highlights:
1. **Explicit-cardinality joins:** Instead of SQL joins silently duplicating rows on unexpected many-to-many keys, Dana provides `join_one` and `join_many_to_one`, which stop loudly on key duplicates.
2. **Compile-time `[pii]` and `[ferpa]` taint propagation:** Sensitivity annotations stay attached through filters, `derive`, joins, and rolling windows. `dana explain` prints both the generated parameterized SQL pushdown and step-by-step `[SENSITIVITY PROVENANCE]` proving the output is safe for export after `suppress_small_groups(min: 5, distinct_by: .id)` (`https://dana.robertguss.com/guides/sql-pushdown/`).
3. **Zero-dependency HTML5 reports (`use Stats`):** `Report.new(...)` builds self-contained reports with OLS linear regression, Pearson/Spearman correlation, Welch t-tests, outlier flagging, and inline `<svg>` charts — live synthetic example: `https://dana.robertguss.com/demos/telemetry-report.html`.
4. **Speed:** `1.83×–3.35×` faster than Polars and `3.42×–5.52×` faster than Pandas across W2–W4 end-to-end benchmarks (`v0.7.2`), with `v0.7.3` adding `dana kernel` and `dana run --json`.

Would love thoughts from folks maintaining SQLite/Postgres reporting pipelines or HIPAA/FERPA suppression rules.

---

## 4. X (`@_robguss`) Launch Thread

**Post 1 (Hook + Link):**
Meet Dana (v0.7.3): a Zero-Crate Rust data language that pushes pipelines down into SQLite/PostgreSQL, enforces [pii]/[ferpa] privacy at compile time, and beats Polars 1.83x–3.35x on Parquet joins & DB analytics.

Docs & benchmarks: https://dana.robertguss.com

**Post 2 (Privacy Taint & Join Safety):**
Most data stacks trust discipline to prevent PII leaks and row multiplication.

Dana bakes both into the compiler:
- `[pii]` / `[ferpa]` tags propagate through joins & windows
- Unauthorized sinks fail before execution
- `join_one` stops loudly on duplicate keys
- `suppress_small_groups(min: 5, distinct_by: .id)` proves k-anonymity clearance

**Post 3 (`dana explain` — Real Pushdown + Provenance):**
`dana explain --dialect sqlite` shows you the exact boundary between SQL pushdown, the local 2,048-row columnar VM, and step-by-step `[SENSITIVITY PROVENANCE]` from `SourceDB` to `OUTPUT: PUBLIC`:
https://dana.robertguss.com/guides/sql-pushdown/

**Post 4 (Reproducible Benchmarks v0.7.2):**
Measured end-to-end subprocess medians vs Pandas 3.1.1 & Polars 2.2.0:
- 500k x 50k Parquet Join + UDF: 152.8 ms (1.83x faster than Polars, 3.42x Pandas)
- 250k SQLite + FERPA Privacy: 107.8 ms (3.35x faster than Polars, 5.52x Pandas)
- 200k Parquet + Stats + SVG/HTML5: 125.1 ms (1.95x faster than Polars)

**Post 5 (Built-in Stats & Zero-CDN HTML5 Reports):**
No Matplotlib or Jupyter dependencies needed. `use Stats` + `Report.new` generates self-contained HTML5 reports with inline `<svg>` charts & OLS trendlines.

Inspect a live report emitted directly by `dana run`:
https://dana.robertguss.com/demos/telemetry-report.html

**Post 6 (Install & Release):**
Now at `v0.7.3` with redacted `dana kernel` & `dana run --json`!

Install:
`brew install robertguss/tap/dana`

Full benchmarks essay: https://robertguss.com/blog/dana-benchmarks-zero-crate-rust-vs-pandas-polars/
Support / Sponsors: https://robertguss.com/sponsors

---

## 5. Pre-Flight Checklist
1. Confirm `https://dana.robertguss.com/og.png` (`200 image/png`) and social meta tags render cleanly.
2. Open `https://dana.robertguss.com/demos/telemetry-report.html` to verify all `3` inline SVG charts and summary tables load cleanly.
3. Verify `brew install robertguss/tap/dana` points cleanly to `v0.7.3`.
4. Confirm `ScholarshipReport` and `dana explain` outputs on `https://dana.robertguss.com/guides/sql-pushdown/` read crisply on mobile and desktop.

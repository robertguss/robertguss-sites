# Launch #3 Distribution Kit — Trusted TS (`v0.25.0`)

Target assets:
- Docs & Architecture: `https://trusted-ts.robertguss.com`
- Verification Scorecard & Benchmarks: `https://trusted-ts.robertguss.com/benchmarks/`
- Live CLI & NDJSON Escrow Walkthrough: `https://trusted-ts.robertguss.com/demos/escrow-walkthrough/`
- Deep Dive Essay: `https://robertguss.com/blog/trusted-ts-v025-running-untrusted-code/`
- GitHub Repository & Release: `https://github.com/robertguss/trusted-ts/releases/tag/v0.25.0`

---

## 1. Show HN

**Title:**
`Show HN: Trusted TS – 4.78 KiB Z3-verified TypeScript actors and Linux capability boxes`

**URL:**
`https://trusted-ts.robertguss.com`

**Founder First Comment:**
> Hey HN — I'm Robert, and I built **Trusted TS** (`v0.25.0`, Engine Contract `v20` / Box Contract `v24`) to solve a problem every team running plugins, webhooks, or AI-generated TypeScript runs into: in standard JS runtimes, any npm transitive dependency shares your heap, event loop, env vars, filesystem, and outbound network.
>
> Trusted TS splits your app across two Rust layers:
> 1. **`tts` — Preemptible Z3-Verified Actor VM:** Compiles a strict, prototype-free TypeScript subset to a 41-opcode bytecode VM inside buddy-allocated memory regions with instruction-fuel preemption (`0.049 ms` p50 turn latency even beside concurrent infinite loops & alloc bombs) and **`4.78 KiB` marginal VmRSS per actor** (`8.44 KiB` total at 1,000 actors on 1 OS thread). `RegExp` literals compile to bounded Thompson NFAs in a fuel-metered PikeVM (`0.157 ms` vs `11,911 ms` in Node V8 at `N=28`, eliminating ReDoS). Before runtime, `tts prove` verifies `invariant(state)`, loop invariants, and `__label` secret non-interference in Z3.
> 2. **`tts-box` — Durable HTTPS/mTLS/MCP Host & Linux Sandboxes:** Serves TLS 1.2/1.3, mutual TLS, WHATWG HTTP SSE streaming (`sse` & `streamBox`), Streamable HTTP MCP (`2025-03-26`), write-before-effect SQLite `wal_kv` & edge-isolated `hmac-sha256` crypto (`Caps.kv`/`Caps.crypto`), and Linux Landlock v6 / `seccomp-BPF` / cgroup v2 capability boxes around unmodified Hono/Express npm adapters (with `tts-box init --template=hono|express` and checked watch-reload `tts-box dev`).
>
> Verification gates (`v0.25.0`): `48/48` external conformance, `91.83%` workspace line coverage, `143` Verus kernel proofs, Lean 4 (`0 sorryAx`), `18/18` Kani harnesses, and `@tsmodel` `6/6`.
>
> Real turn-by-turn CLI & NDJSON walkthrough (`verified_escrow.ts`): `https://trusted-ts.robertguss.com/demos/escrow-walkthrough/`.
>
> Curious how people isolate AI-authored handlers or untrusted webhook plugins today — happy to go deep on the 41-opcode VM, Verus/Lean proofs, or Landlock/seccomp boundaries.

---

## 2. `r/typescript`

**Title:**
`Trusted TS v0.25.0: Run untrusted or AI-authored TypeScript at 4.78 KiB/actor with Z3 proofs, ReDoS-proof RegExp, Hono/Express sandboxes & SSE streaming`

**Body:**
If you deploy plugin ecosystems, multi-tenant webhook handlers, or AI-generated TypeScript, standard Node/Deno/Bun isolates don't give you `invariant(state)` formal verification, deterministic simulation across seeded faults, or 4.78 KiB per-actor memory density.

I built **Trusted TS** (`https://trusted-ts.robertguss.com`, `v0.25.0`):
- **Strict Gatekeeper Actor VM (`tts`):** Prototype-free TypeScript (`interface`, `type` aliases, `Map`/`Set`, CPS `async`/`await`, immutable rollback if `invariant(state)` fails). No ambient FS/network inside actors—state updates flow exclusively through typed capabilities (`Caps.http`, `Caps.kv`, `Caps.crypto`, timers).
- **ReDoS immunity out of the box:** Every `RegExp` compiles to a bounded `<= 256`-state PikeVM (`O(|pattern| * |input|)` — `0.157 ms` at `N=28` on `/^(a+)+$/` vs `11.9 s` in V8).
- **Real developer workflow (`v0.25.0`):**
  - `tts-box init my-app --template=hono|express` scaffolds 6 verified policy/manifest/adapter/route files
  - `tts-box dev` runs `tts check` on every edit (`683.1 ms` p50 actor reload / `402.1 ms` p50 Linux box `app/*.ts` fast-sync without re-running `npm ci`) while keeping your live SQLite WAL state
  - Supports WHATWG HTTP Server-Sent Events (`sse` / `streamBox` at `0.849 ms` / `0.969 ms` first-byte `p50`).

Walkthrough with real `tts check`, `tts sim --seeds=1..100`, and `tts run` NDJSON output:
`https://trusted-ts.robertguss.com/demos/escrow-walkthrough/`

---

## 3. `r/rust`

**Title:**
`Trusted TS v0.25.0: 4-crate Rust TypeScript actor VM & Landlock/seccomp host (Verus 143, Lean 4 0 sorryAx, Kani 18/18, 91.83% line coverage)`

**Body:**
Sharing **`trusted-ts` `v0.25.0`** (`https://github.com/robertguss/trusted-ts` / docs at `https://trusted-ts.robertguss.com`), a 4-crate Rust workspace (`tts-kernel` -> `tts-engine` -> `tts-prove` -> `tts`) designed to execute untrusted or AI-authored TypeScript safely inside capability boxes.

Rust & formal-methods highlights:
- **Strict structural budgets:** `49,002 / 50,500` core token-lines enforced by `cargo atlas`, strictly `41` VM opcodes (ceiling `45`), `91.83%` workspace line coverage, `48/48` external conformance.
- **Layered verification:** `143` Verus kernel proofs (`0` errors), Lean 4 proofs (`0 sorryAx`), `18/18` Kani harnesses, `@tsmodel` `6/6` protocol checks, and Z3 SMT discharge with SARIF 2.1.0 + SHA-256 certificates for user actor policies.
- **Systems host (`tts-box`):** TLS 1.2/1.3 & mTLS HTTP/1.1, Streamable HTTP MCP `2025-03-26`, synchronous=FULL SQLite `wal_kv` stores, `tts_kernel::crypto` edge HMAC verification (scrubbing env secrets from children), WHATWG SSE streaming (`55,750 events/s` via `streamBox`), and Linux Landlock v6 + seccomp-BPF + systemd cgroup v2 containment for unmodified npm packages.

Full scorecard & benchmarks (`v0.25.0`): `https://trusted-ts.robertguss.com/benchmarks/`.

---

## 4. AI Agent & AppSec Community Pitch (Short Form)

Stop giving AI-generated TypeScript handlers or third-party npm integrations ambient Node process privileges. `trusted-ts` puts deterministic, Z3-verified gatekeeper actors (`4.78 KiB` RAM each) in front of Landlock/seccomp-boxed npm adapters, checks `__label` secret non-interference at compile time (`audit: "[redacted]"`), rolls back invariant violations transactionally, and lets you replay any production failure offline from SQLite WAL (`https://trusted-ts.robertguss.com`).

---

## 5. X (`@_robguss`) Launch Thread

**Post 1 (Hook + Link):**
Trusted TS v0.25.0 is out: a TypeScript engine for running code nobody has read.

- 4.78 KiB marginal RAM per actor
- 0.049 ms p50 turn latency beside infinite spin loops
- Z3 invariant & taint proofs
- Linux Landlock + seccomp + cgroup v2 npm boxes

Docs: https://trusted-ts.robertguss.com

**Post 2 (Why Split `tts` + `tts-box`):**
Giving every npm dependency ambient filesystem, socket & env access is broken.

`trusted-ts` puts a 41-opcode Z3-verified actor VM (`tts`) in front of sandboxed Hono/Express boxes (`tts-box`), connected strictly via typed `Caps.http`, `Caps.kv`, and `Caps.crypto`.

**Post 3 (ReDoS Elimination & Verification Gates):**
Verification & fairness numbers on v0.25.0:
- 48/48 external conformance
- 91.83% workspace line coverage
- Verus 143 verified, Lean 4 (0 sorryAx), Kani 18/18
- Evil regex `/^(a+)+$/` at N=28: `0.157 ms` in PikeVM vs `11,911.43 ms` in Node V8 (`75,945x` faster)

**Post 4 (What's New in v0.25.0 — Hono/Express Templates, Dev Reload & SSE):**
v0.25.0 brings real app-dev ergonomics to Box Contract v24:
- `tts-box init --template=hono|express` (6 verified files)
- `tts-box dev` checked watch-reload (402.1 ms box fast-sync without re-running `npm ci`)
- WHATWG HTTP SSE (`sse` & `streamBox` at 54k–55k events/s)
- 28 Prometheus `/metrics` families

**Post 5 (Real CLI Walkthrough):**
See `verified_escrow.ts` run through `tts check --json`, 100-seed simulation (`2,500` turns, `0` violations), and turn-by-turn NDJSON execution with automatic `Secret` redaction:
https://trusted-ts.robertguss.com/demos/escrow-walkthrough/

**Post 6 (Release & Deep Dive):**
Deep-dive architecture essay: https://robertguss.com/blog/trusted-ts-v025-running-untrusted-code/
Benchmarks & scorecard: https://trusted-ts.robertguss.com/benchmarks/
v0.25.0 release: https://github.com/robertguss/trusted-ts/releases/tag/v0.25.0
Support / Sponsors: https://robertguss.com/sponsors

---

## 6. Pre-Flight Checklist
1. Verify `https://trusted-ts.robertguss.com/og.png` (`200 image/png`) and `v0.25.0` badge across index, architecture pages, and scorecard.
2. Verify `/demos/escrow-walkthrough/` renders crisply with the `z3` caveat note intact.
3. Verify `https://robertguss.com/blog/trusted-ts-v025-running-untrusted-code/` links cleanly to both `v0.25.0` and `/benchmarks/`.
4. Ensure `https://github.com/robertguss/trusted-ts/releases/tag/v0.25.0` is public and reachable.

# Launch #4 Distribution Kit — Mo Ecosystem (`v0.6.0`)

Target assets:
- Docs & Ecosystem Hub: `https://mo.robertguss.com`
- Why Mo: `https://mo.robertguss.com/getting-started/why-mo/`
- Object-Capabilities & Safety: `https://mo.robertguss.com/guides/capabilities-and-safety/`
- Pure-Mo Apps (`Arvo`, `MoDB`, `Motet`, `Mosh`, `Vellum`, `Mobrowse`): `https://mo.robertguss.com/ecosystem/overview/`
- Deep Dive Essay: `https://robertguss.com/blog/why-i-built-mo-v06/`
- GitHub Repository: `https://github.com/robertguss/mo` (`v0.6.0` Latest)

---

## 1. Show HN

**Title:**
`Show HN: Mo – A pure safe Rust language with Perceus reuse, capabilities, actors and Arvo`

**URL:**
`https://mo.robertguss.com`

**Founder First Comment:**
> Hey HN — I'm Robert, and I've been building **Mo** (`v0.6.0`), an open-source programming language and single-binary runtime written in `100%` pure safe Rust (`#![forbid(unsafe_code)]`, zero OpenSSL, zero system `libsqlite3`).
>
> Instead of designing a language in a vacuum, I stress-tested Mo by building real software in it:
> - **`Arvo`**: a batteries-included full-stack web framework (SQLite WAL, Inertia v2 + React 19 + TypeScript + Tailwind v4, AES-256-GCM sessions, CSRF, durable jobs)
> - **`MoDB`**: an embedded Copy-on-Write B+Tree database with per-page SHA-256 checksums & replay
> - **`Motet` & `Mosh`**: an AI executive/personal agent with isolated secret vaults and a coding agent harness
> - **`Vellum` & `Mobrowse`**: a collaborative AI-native workspace and a zero-Chromium browser engine written in Mo
>
> Why build another language?
> 1. **Written by agents, verified by humans:** Clean Ruby/Elixir-inspired `module`/`fn`/`struct`/`enum`/`end` blocks paired with inline executable `examples ... end` and runtime `promise ... end` contracts run by `mo test`.
> 2. **Safety without borrow-checker friction or GC pauses:** Algebraic types, exhaustive `case`, exact 128-bit `Decimal`, and Koka-style Perceus reference counting with opportunistic in-place memory reuse (`RESET`/`REUSE`/`SET_FIELD`).
> 3. **Zero ambient authority & pure-in-memory testing:** `main` declares capabilities explicitly, narrows them monotonically (`within`, `read_only`, `allow_hosts`), and swaps them for deterministic in-memory fakes—so even HTTP `api` + `actor` systems test in-process with zero sockets (`ApiTest.send`).
> 4. **New in `v0.5.0`–`v0.6.0`:** First-class `Display` native GUI capability with file dialogs, menu bar/shortcut events, custom fonts, and `mo install --app` desktop packaging.
>
> Essay ("Why I Built Mo"): `https://robertguss.com/blog/why-i-built-mo-v06/`.
> Would love feedback on object-capability narrowing ergonomics, Perceus vs tracing GC tradeoffs, and inline `promise`/`examples` blocks.

---

## 2. `r/rust`

**Title:**
`Mo v0.6.0: Pure safe Rust (#![forbid(unsafe_code)]) language & runtime powering a full-stack web framework, CoW B+Tree DB, and GUI apps`

**Body:**
Sharing **Mo** (`https://github.com/robertguss/mo`, docs at `https://mo.robertguss.com`), a programming language and single-binary VM implemented in **`#![forbid(unsafe_code)]` Rust** with zero OpenSSL and zero system C SQLite bindings.

Key design & implementation highlights:
- **Memory model:** Pure value semantics compiled with Koka-style Perceus reference counting and in-place reuse (`RESET`/`REUSE`/`SET_FIELD`), no garbage-collector pauses, and no manual lifetimes in `.mo` code.
- **Type & contract guarantees:** Algebraic `struct`/`enum`, exhaustive `case`, explicit `Option`/`Result`, exact 128-bit `Decimal`, Bison LR(1) grammar, and Lean 4 + TLA+ formal models for Mo Core & actor protocols.
- **Zero-socket actors & capabilities:** BEAM-style per-process heaps and supervision with capability narrowing (`within`, `read_only`, `allow_hosts`, `allow_programs`) plus deterministic in-memory test fakes.
- **`v0.6.0` highlights:** Added the `Display` GUI capability (native file dialogs, menu bar/shortcut events, custom font loading) and `mo install --app` standalone app bundling.
- **Proven by a real ecosystem in pure Mo:** `Arvo` (web framework), `MoDB` (SHA-256 CoW B+Tree database), `Motet`, `Mosh`, `Vellum`, and `Mobrowse`.

Install on macOS/Linux via Homebrew: `brew install robertguss/tap/mo`.

---

## 3. `r/ProgrammingLanguages`

**Title:**
`Mo v0.6.0: Value semantics + Perceus in-place reuse + monotonic object-capabilities + inline promise/examples blocks (proven across a web framework & CoW DB)`

**Body:**
I built **Mo** (`https://mo.robertguss.com`) around a specific bet: if AI agents generate more code and humans review it, language ergonomics matter even more—specifically removing ambient authority, invisible allocations/exceptions, and untestable I/O.

Four PL intersections in Mo:
1. **Perceus reuse on pure values (`Koka`-inspired)** paired with Rust-style `struct`/`enum`, exhaustive `case`, and zero `null`/exceptions (`Option`/`Result`).
2. **Monotonic object-capabilities:** Functions only perform I/O via explicit capability values passed from `main`, which can only be restricted (`read_only`, `within`, `allow_hosts`)—and every runtime capability swaps for a deterministic in-memory fake in `mo test`.
3. **Executable specs inside functions:** Non-vacuous `promise ... end` postconditions and `examples ... end` test vectors live cleanly inside the function body and run under `mo test`.
4. **Dogfooded across non-trivial systems:** A CoW B+Tree embedded DB (`MoDB`), a full-stack web framework (`Arvo`), MCP agent services (`Motet`/`Mosh`), a native GUI capability (`Display` in `v0.5.0`/`v0.6.0`), and a zero-Chromium browser (`Mobrowse`).

Curious how other PL authors here compare Perceus reference counting + in-place reuse vs region inference or borrow checking when ergonomics for both humans and LLMs are a primary goal.

---

## 4. X (`@_robguss`) Launch Thread

**Post 1 (Hook + Link):**
Meet Mo (v0.6.0): an open-source programming language and single-binary runtime written in 100% pure safe Rust (`#![forbid(unsafe_code)]`) for calm, living software.

Docs & ecosystem: https://mo.robertguss.com

**Post 2 (Why Mo — Ergonomics + Guarantees):**
Mo combines ideas that rarely live together in one toolchain:
- Elixir/BEAM: share-nothing actors, supervision, live inspection
- Rust: algebraic types, exhaustive `case`, exact 128-bit `Decimal`
- Koka: Perceus in-place memory reuse (no borrow checker, no GC pauses)

**Post 3 (Zero Ambient Authority):**
In Mo, code cannot touch disk, network, env vars, or UI silently.

Capabilities pass explicitly, narrow monotonically (`within`, `read_only`, `allow_hosts`), and swap cleanly for deterministic in-memory fakes—even full HTTP + actor tests run with zero sockets.

**Post 4 (Executable Specs + `Display` GUI in v0.6.0):**
Every function can carry inline `examples` and non-vacuous `promise` contracts checked by `mo test`.

And new in `v0.5.0`–`v0.6.0`: `Display` native GUI capability (file dialogs, menu bars/shortcuts, custom fonts) + `mo install --app` bundling!

**Post 5 (Proven by a Real Pure-Mo Ecosystem):**
Not a toy language—Mo powers:
- `Arvo`: full-stack web framework (SQLite WAL + Inertia v2/React 19)
- `MoDB`: crash-safe CoW B+Tree DB with SHA-256 page checksums
- `Motet` & `Mosh`: secret-vaulted AI agents
- `Vellum` & `Mobrowse`: AI workspace + browser

**Post 6 (Install & Essay):**
Try it:
`brew install robertguss/tap/mo`

Deep-dive essay: https://robertguss.com/blog/why-i-built-mo-v06/
Why Mo guide: https://mo.robertguss.com/getting-started/why-mo/
Support / Sponsors: https://robertguss.com/sponsors

---

## 5. Pre-Flight Checklist
1. Verify `https://mo.robertguss.com/og.png` (`200 image/png`) and `v0.6.0` badge on `https://mo.robertguss.com/`.
2. Verify `https://github.com/robertguss/mo` README displays **`Status: v0.6.0 (pre-release)`**, links cleanly to `https://mo.robertguss.com`, and includes `.github/FUNDING.yml`.
3. Note before sharing on GitHub trending lists: consider adding a `.gitattributes` linguist override (`*.mo linguist-language=Mo` or excluding from Motoko classification) so GitHub language bars don't classify `.mo` files as Motoko.
4. Confirm `https://robertguss.com/blog/why-i-built-mo-v06/` loads cleanly.
